# FertiTerra Mobile - Project Structure

## Overview
This document outlines the reorganized folder structure for the FertiTerra mobile application. The structure follows a feature-based architecture where each feature is self-contained with its own components, data models, and services.

## Root Structure

```
Ferti_Terra_mobile/
├── app/                    # Expo Router pages
├── assets/                 # Global assets (images, icons, fonts)
├── src/                    # Source code
└── [config files]          # app.json, package.json, tsconfig.json, etc.
```

## Source Code Structure (`src/`)

### Features (`src/features/`)
Each feature follows the same structure:
- `components/` - Feature-specific UI components
- `data/` - Data models, types, schemas, constants
- `services/` - API calls, business logic, data fetching
- `[Feature]Screen.tsx` - Screen components
- `README.md` - Feature documentation

#### Available Features:

**1. Onboarding** (`src/features/onboarding/`)
- SplashScreen.tsx
- OnboardingScreen.tsx
- Handles initial app experience

**2. Authentication** (`src/features/auth/`)
- LoginScreen.tsx
- SignupScreen.tsx
- RegisterScreen.tsx
- ForgotPasswordScreen.tsx
- PhoneLoginScreen.tsx
- OnboardingScreen.tsx (auth-specific)
- SplashScreen.tsx (auth-specific)

**3. Home** (`src/features/home/`)
- HomeScreen.tsx
- TodayScreen.tsx
- Main dashboard and daily insights

**4. Tracking** (`src/features/tracking/`)
- TrackingScreen.tsx
- DailyLogScreen.tsx
- CalendarViewScreen.tsx
- CycleHistoryScreen.tsx
- LogHistoryScreen.tsx
- TrackCycleScreen.tsx
- Components: TrackingCalendar, MoodSelector, SymptomSelector, etc.

**5. AI Assistant** (`src/features/ai-assistant/`)
- AIAssistantScreen.tsx
- AI-powered fertility assistant

**6. Telemedicine** (`src/features/telemedicine/`)
- TelemedicineScreen.tsx
- Virtual doctor consultations

**7. Community** (`src/features/community/`)
- Community forum and social features

**8. Learn** (`src/features/learn/`)
- Educational content and resources

**9. Profile** (`src/features/profile/`)
- User profile and settings

**10. Updates** (`src/features/updates/`)
- App updates and notifications

### Shared Resources

**Components** (`src/components/`)
- `common/` - Reusable UI components (Button, Input, Card, etc.)
- `layout/` - Layout components (Header, Footer, Container)
- Only truly shared components across features

**Services** (`src/services/`)
- `api/` - Base API client, interceptors, HTTP utilities
- `notification/` - Push notification service
- `payment/` - Payment gateway integration
- Cross-cutting services only (feature-specific services are in features)

**Store** (`src/store/`)
- Global state management
- `slices/` - Redux slices or Zustand stores

**Hooks** (`src/hooks/`)
- Shared custom React hooks

**Utils** (`src/utils/`)
- Utility functions and helpers

**Types** (`src/types/`)
- Shared TypeScript types and interfaces

**Theme** (`src/theme/`)
- Theme configuration, colors, typography

**Config** (`src/config/`)
- App configuration and constants

**Navigation** (`src/navigation/`)
- Navigation configuration and routing

## Key Improvements

### ✅ Removed Duplications
- Merged `intro/` into `onboarding/`
- Removed redundant `src/screens/` folder
- Removed duplicate `src/assets/` (use root `assets/`)
- Removed `src/database/` (data logic in feature `data/` folders)
- Moved feature-specific services from `src/services/` to features

### ✅ Feature Isolation
- Each feature is self-contained
- Easy to locate and modify feature code
- Clear boundaries between features
- Scalable architecture

### ✅ Consistent Structure
- Every feature follows the same pattern
- Predictable file locations
- Easy onboarding for new developers

## Migration Notes

### Moved Files
- `src/features/intro/*` → `src/features/onboarding/`
- `src/features/diagnostics/TelemedicineScreen.tsx` → `src/features/telemedicine/`
- `src/features/diagnostics/TrackCycleScreen.tsx` → `src/features/tracking/`
- `src/features/home/AIAssistantScreen.tsx` → `src/features/ai-assistant/`
- Feature-specific services moved to respective feature folders

### Deleted Folders
- `src/features/intro/` (merged into onboarding)
- `src/features/diagnostics/` (split into telemedicine and tracking)
- `src/screens/` (redundant with features)
- `src/assets/` (use root assets/)
- `src/database/` (use feature data/ folders)

## Best Practices

1. **Feature-First Organization**: Keep related code together in feature folders
2. **Shared Resources**: Only put truly reusable code in shared folders
3. **README Files**: Each feature has documentation explaining its purpose
4. **Consistent Naming**: Use clear, descriptive names for files and folders
5. **Separation of Concerns**: Components, data, and services are separated

## Next Steps

1. Update import paths in all files to reflect new structure
2. Move any remaining feature-specific code from shared folders
3. Add screen components for features missing them (community, learn, profile, updates)
4. Populate data/ and services/ folders with actual implementation
5. Update navigation configuration to use new screen paths

---

Last Updated: 2024
