const GEMINI_API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY || '';
const GEMINI_API_BASE = 'https://generativelanguage.googleapis.com';

let cachedGeminiApiUrl: string | null = null;

const preferredModelOrder = [
  'models/gemini-2.5-flash',
  'models/gemini-2.0-flash',
  'models/gemini-2.0-flash-lite',
  'models/gemini-1.5-flash',
  'models/gemini-1.5-pro',
];

const pickBestModel = (models: Array<{ name: string; supportedGenerationMethods?: string[] }>): string | null => {
  const supported = models
    .filter((m) => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes('generateContent'))
    .map((m) => m.name);

  if (supported.length === 0) return null;

  for (const preferred of preferredModelOrder) {
    const exact = supported.find((name) => name === preferred);
    if (exact) return exact;
  }

  const flashModel = supported.find((name) => name.includes('flash'));
  return flashModel || supported[0];
};

const resolveGeminiApiUrl = async (): Promise<string> => {
  if (cachedGeminiApiUrl) return cachedGeminiApiUrl;

  const listModelsUrl = `${GEMINI_API_BASE}/v1beta/models?key=${GEMINI_API_KEY}`;
  const listResponse = await fetch(listModelsUrl);
  const listData = await listResponse.json();

  if (!listResponse.ok) {
    throw new Error(listData?.error?.message || 'Failed to list Gemini models');
  }

  const modelName = pickBestModel(listData?.models || []);
  if (!modelName) {
    throw new Error('No Gemini model with generateContent support was found for this API key.');
  }

  cachedGeminiApiUrl = `${GEMINI_API_BASE}/v1beta/${modelName}:generateContent`;
  return cachedGeminiApiUrl;
};

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export const sendMessageToGemini = async (message: string, conversationHistory: Message[] = []): Promise<string> => {
  try {
    cachedGeminiApiUrl = null;
    
    const systemPrompt = `You are FertiTerra AI, a fertility and reproductive health assistant. 

You ONLY answer questions about:
- Fertility and conception
- Menstrual cycles and ovulation
- Pregnancy planning and health
- Reproductive health
- Women's health related to fertility

For ANY other topics (politics, general knowledge, entertainment, etc.), politely say: "I'm specialized in fertility and reproductive health. Please ask me questions related to these topics."

Keep answers concise, supportive, and medically accurate.`;

    const prompt = conversationHistory.length > 0
      ? `${systemPrompt}\n\n` + conversationHistory.map(m => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`).join('\n') + `\nUser: ${message}`
      : `${systemPrompt}\n\nUser: ${message}`;

    const apiUrl = await resolveGeminiApiUrl();
    const response = await fetch(`${apiUrl}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.7, maxOutputTokens: 800 }
      })
    });

    const data = await response.json();

    if (!response.ok) {
      const apiError = data?.error?.message || 'API request failed';
      throw new Error(apiError);
    }
    
    return data.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, I could not generate a response.';
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw error;
  }
};
