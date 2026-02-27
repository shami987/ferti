const OPENAI_API_KEY = 'YOUR_OPENAI_KEY_HERE';

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export const sendMessageToOpenAI = async (message: string, conversationHistory: Message[] = []): Promise<string> => {
  try {
    const messages = [
      { role: 'system', content: 'You are a helpful fertility and women\'s health assistant. Answer questions about menstrual cycles, fertility, pregnancy, and women\'s health.' },
      ...conversationHistory,
      { role: 'user', content: message }
    ];

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages,
        max_tokens: 500,
        temperature: 0.7
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data?.error?.message || 'API request failed');
    }

    return data.choices?.[0]?.message?.content || 'Sorry, I could not generate a response.';
  } catch (error) {
    console.error('OpenAI API Error:', error);
    throw error;
  }
};
