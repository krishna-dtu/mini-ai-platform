import { useState, useCallback, useRef, useEffect } from 'react';
import { Message, StreamEvent, ToolInfo } from '@/types/chat';
import { streamChat } from '@/utils/api';
import { toast } from '@/hooks/use-toast';

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const currentMessageRef = useRef<Message | null>(null);
  const currentToolsRef = useRef<Map<string, ToolInfo>>(new Map());

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleStreamEvent = useCallback((event: StreamEvent) => {
    if (event.type === 'text') {
      if (!currentMessageRef.current) {
        currentMessageRef.current = {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: event.content,
          timestamp: event.timestamp,
          toolCalls: [],
        };
        setMessages(prev => [...prev, currentMessageRef.current!]);
      } else {
        currentMessageRef.current.content += event.content;
        setMessages(prev => 
          prev.map(msg => 
            msg.id === currentMessageRef.current?.id 
              ? { ...currentMessageRef.current } 
              : msg
          )
        );
      }
    } else if (event.type === 'tool_call' && event.tool) {
      currentToolsRef.current.set(event.tool.id, event.tool);
      
      if (currentMessageRef.current) {
        currentMessageRef.current.toolCalls = Array.from(currentToolsRef.current.values());
        setMessages(prev => 
          prev.map(msg => 
            msg.id === currentMessageRef.current?.id 
              ? { ...currentMessageRef.current } 
              : msg
          )
        );
      }
    } else if (event.type === 'tool_result' && event.tool) {
      const existingTool = currentToolsRef.current.get(event.tool.id);
      if (existingTool) {
        const updatedTool = { ...existingTool, ...event.tool };
        currentToolsRef.current.set(event.tool.id, updatedTool);
        
        if (currentMessageRef.current) {
          currentMessageRef.current.toolCalls = Array.from(currentToolsRef.current.values());
          setMessages(prev => 
            prev.map(msg => 
              msg.id === currentMessageRef.current?.id 
                ? { ...currentMessageRef.current } 
                : msg
            )
          );
        }
      }
    } else if (event.type === 'error') {
      toast({
        title: 'Error',
        description: event.content,
        variant: 'destructive',
      });
    }
  }, []);

  const sendMessage = useCallback(async (content: string) => {
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsStreaming(true);
    currentMessageRef.current = null;
    currentToolsRef.current.clear();

    await streamChat(
      content,
      handleStreamEvent,
      (error) => {
        toast({
          title: 'Connection Error',
          description: error,
          variant: 'destructive',
        });
        setIsStreaming(false);
      },
      () => {
        setIsStreaming(false);
        currentMessageRef.current = null;
      }
    );
  }, [handleStreamEvent]);

  return {
    messages,
    isStreaming,
    sendMessage,
    messagesEndRef,
  };
}
