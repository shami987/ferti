# Google Sign-In Setup Instructions

## 🔧 Configuration Steps

### **Step 1: Get Google OAuth Credentials**

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable **Google+ API**
4. Go to **Credentials** → **Create Credentials** → **OAuth 2.0 Client ID**

### **Step 2: Create OAuth Client IDs**

You need to create **3 OAuth Client IDs**:

#### **A. Web Client ID (Required)**
- Application type: **Web application**
- Name: `FertiTerra Web Client`
- Copy the **Client ID** (looks like: `123456789-abc.apps.googleusercontent.com`)

#### **B. Android Client ID**
- Application type: **Android**
- Name: `FertiTerra Android`
- Package name: `com.fertiterra` (from your app.json)
- SHA-1 certificate fingerprint:
  ```bash
  # Get SHA-1 for debug
  cd android
  ./gradlew signingReport
  # Copy the SHA1 from "Variant: debug"
  ```

#### **C. iOS Client ID**
- Application type: **iOS**
- Name: `FertiTerra iOS`
- Bundle ID: `com.fertiterra` (from your app.json)

### **Step 3: Update LoginScreen.tsx**

Replace `YOUR_WEB_CLIENT_ID` with your actual Web Client ID:

```typescript
GoogleSignin.configure({
  webClientId: '123456789-abc.apps.googleusercontent.com', // Your Web Client ID
  offlineAccess: true,
});
```

### **Step 4: Configure Android**

**android/app/build.gradle:**
```gradle
dependencies {
    // Add this line
    implementation 'com.google.android.gms:play-services-auth:20.7.0'
}
```

### **Step 5: Configure iOS**

**ios/Podfile:**
```ruby
pod 'GoogleSignIn', '~> 7.0'
```

Then run:
```bash
cd ios
pod install
cd ..
```

**ios/FertiTerra/Info.plist:**
Add your iOS Client ID:
```xml
<key>GIDClientID</key>
<string>YOUR_IOS_CLIENT_ID.apps.googleusercontent.com</string>
```

### **Step 6: Rebuild the App**

```bash
# For Android
npx expo run:android

# For iOS
npx expo run:ios
```

---

## 🎯 How It Works

1. User taps "Continue with Google"
2. Google Sign-In popup appears
3. User selects Google account
4. App receives user info (name, email, profile picture)
5. User is logged in and navigated to home screen

---

## 📝 User Info Received

```javascript
{
  user: {
    email: "user@gmail.com",
    familyName: "Doe",
    givenName: "John",
    id: "123456789",
    name: "John Doe",
    photo: "https://..."
  }
}
```

---

## 🔒 Security Notes

- Never commit your Client IDs to public repositories
- Use environment variables for production
- Implement backend verification of Google tokens
- Store user data securely

---

## 🐛 Troubleshooting

**Error: DEVELOPER_ERROR**
- Check that SHA-1 fingerprint is correct
- Verify package name matches

**Error: SIGN_IN_CANCELLED**
- User cancelled the sign-in flow
- This is normal behavior

**Error: PLAY_SERVICES_NOT_AVAILABLE**
- Update Google Play Services on device
- Test on a different device

---

## 📱 Testing

1. Run the app: `npm start`
2. Go to Login screen
3. Tap "Continue with Google"
4. Select a Google account
5. You should be logged in!

---

*FertiTerra - Secure Google Authentication*
