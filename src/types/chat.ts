export type MessageType = 'text' | 'tool_call' | 'tool_result' | 'error' | 'done';
export type ToolStatus = 'pending' | 'running' | 'completed' | 'failed';

export interface ToolInfo {
  name: string;
  id: string;
  status: ToolStatus;
  result?: any;
  args?: Record<string, any>;
}

export interface StreamEvent {
  type: MessageType;
  content: string;
  tool?: ToolInfo;
  timestamp: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  toolCalls?: ToolInfo[];
}

export interface Tool {
  name: string;
  description: string;
  parameters: Record<string, any>;
}
