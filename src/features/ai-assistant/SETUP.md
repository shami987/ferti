# AI Assistant Setup Guide

## Google Gemini API Integration

### 1. Get Your API Key
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy your API key

### 2. Add API Key to Your Project
Open `src/services/ai/geminiService.ts` and replace:
```typescript
const GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY_HERE';
```
with your actual API key.

### 3. Test the Assistant
1. Run your app
2. Navigate to AI Assistant screen
3. Try asking questions like:
   - "When is my fertile window?"
   - "What are signs of ovulation?"
   - "Tips for conception"

## Features Implemented
✅ Real-time chat with Google Gemini AI
✅ Conversation history tracking
✅ Loading states
✅ Error handling
✅ Quick suggestion buttons
✅ Keyboard-aware interface

## Files Created
- `src/services/ai/geminiService.ts` - Gemini API integration
- `src/features/ai-assistant/components/MessageBubble.tsx` - Chat message component
- Updated `src/features/ai-assistant/AIAssistantScreen.tsx` - Interactive chat UI

## API Limits (Free Tier)
- 60 requests per minute
- 1,500 requests per day
- Perfect for development and testing

## Security Note
For production, move the API key to environment variables or secure backend.
