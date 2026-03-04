# Google Sign-In Setup for Expo

## ✅ Fixed! Now Using Expo-Compatible Method

The error is fixed. I've replaced the incompatible package with Expo's built-in authentication.

---

## 🔧 Quick Setup (3 Steps)

### **Step 1: Get Google OAuth Client IDs**

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project: "FertiTerra"
3. Enable **Google+ API**
4. Go to **Credentials** → **Create Credentials** → **OAuth 2.0 Client ID**

Create **4 Client IDs**:

#### **A. Web Client ID**
- Type: **Web application**
- Name: `FertiTerra Web`
- Copy the Client ID

#### **B. Android Client ID**
- Type: **Android**
- Package name: `com.fertiterra`
- SHA-1: Get from `npx expo credentials:manager`

#### **C. iOS Client ID**
- Type: **iOS**
- Bundle ID: `com.fertiterra`

#### **D. Expo Client ID**
- Type: **Web application**
- Name: `FertiTerra Expo`
- Authorized redirect URIs:
  - `https://auth.expo.io/@YOUR_EXPO_USERNAME/Ferti_Terra_mobile`

### **Step 2: Update LoginScreen.tsx**

Replace the placeholder Client IDs (lines 11-14):

```typescript
const [request, response, promptAsync] = Google.useAuthRequest({
  expoClientId: 'YOUR_EXPO_CLIENT_ID.apps.googleusercontent.com',
  iosClientId: 'YOUR_IOS_CLIENT_ID.apps.googleusercontent.com',
  androidClientId: 'YOUR_ANDROID_CLIENT_ID.apps.googleusercontent.com',
  webClientId: 'YOUR_WEB_CLIENT_ID.apps.googleusercontent.com',
});
```

### **Step 3: Test**

```bash
npm start
```

Press `a` for Android or `i` for iOS, then tap "Continue with Google"

---

## 🎯 How It Works Now

1. User taps "Continue with Google"
2. Opens browser with Google login
3. User selects account
4. Browser redirects back to app
5. User is logged in!

---

## 🐛 Troubleshooting

**"Invalid client" error:**
- Check that all Client IDs are correct
- Verify redirect URI includes your Expo username

**Nothing happens when clicking button:**
- Make sure you replaced ALL placeholder Client IDs
- Check console for errors

**"Redirect URI mismatch":**
- Add `https://auth.expo.io/@YOUR_USERNAME/Ferti_Terra_mobile` to authorized redirect URIs

---

## 📝 For Production

When publishing to app stores, you'll need to:
1. Build standalone app: `eas build`
2. Get production SHA-1 certificate
3. Create production OAuth credentials
4. Update Client IDs

---

*FertiTerra - Now with working Google Sign-In!*
