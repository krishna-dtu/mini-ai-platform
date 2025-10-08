import { StreamEvent } from '@/types/chat';

const API_BASE_URL = 'https://intern-test-frontend-mbcr.onrender.com';

export async function streamChat(
  message: string,
  onEvent: (event: StreamEvent) => void,
  onError: (error: string) => void,
  onComplete: () => void
) {
  try {
    const response = await fetch(`${API_BASE_URL}/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const reader = response.body?.getReader();
    const decoder = new TextDecoder();

    if (!reader) {
      throw new Error('No response body');
    }

    while (true) {
      const { done, value } = await reader.read();
      
      if (done) {
        onComplete();
        break;
      }

      const chunk = decoder.decode(value, { stream: true });
      const lines = chunk.split('\n').filter(line => line.trim());

      for (const line of lines) {
        try {
          const event: StreamEvent = JSON.parse(line);
          onEvent(event);
        } catch (e) {
          console.error('Failed to parse event:', line, e);
        }
      }
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    onError(errorMessage);
  }
}

export async function getAvailableTools() {
  try {
    const response = await fetch(`${API_BASE_URL}/tools`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Failed to fetch tools:', error);
    return [];
  }
}
