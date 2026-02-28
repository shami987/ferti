# How the AI Assistant Works (Gemini)

## Overview
The AI assistant now uses Google Gemini directly.

## Message Flow
1. User enters a message in `AIAssistantScreen.tsx`.
2. The screen calls `sendMessageToGemini(...)`.
3. `geminiService.ts` selects a supported model and sends a `generateContent` request.
4. Gemini response text is shown in the chat.

## Config
Set your API key in `.env`:

```env
EXPO_PUBLIC_GEMINI_API_KEY=YOUR_GEMINI_KEY
```

Then restart Expo:

```bash
npx expo start -c
```

## Notes
- There is no Hugging Face dependency in the AI chat path.
- If quota is exceeded, Gemini returns an API error and the app shows it in chat.
