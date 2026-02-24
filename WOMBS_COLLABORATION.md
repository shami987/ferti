# Wombs App - 3-Developer Collaboration Plan
## FertiTerra Fertility Tracking Mobile Application


Ferti_Terra_mobile/
│
├── src/
│   │
│   ├── features/                       # Each screen has its own folder
│   │   │
│   │   ├── auth/                      # Authentication screens
│   │   │   ├── components/
│   │   │   │   ├── OTPInput.tsx
│   │   │   │   └── PhoneInput.tsx
│   │   │   ├── LoginScreen.tsx
│   │   │   ├── RegisterScreen.tsx
│   │   │   ├── OTPVerificationScreen.tsx
│   │   │   └── OnboardingScreen.tsx
│   │   │
│   │   ├── home/                      # Home/Dashboard (Cephas)
│   │   │   ├── components/
│   │   │   │   ├── FertilityInsightsCard.tsx
│   │   │   │   ├── QuickActionsSection.tsx
│   │   │   │   └── GreetingHeader.tsx
│   │   │   ├── HomeScreen.tsx
│   │   │   └── home.styles.ts
│   │   │
│   │   ├── tracking/                  # Tracking screen (Ornella)
│   │   │   ├── components/
│   │   │   │   ├── SymptomSelector.tsx
│   │   │   │   ├── MoodSelector.tsx
│   │   │   │   └── TrackingCalendar.tsx
│   │   │   ├── TrackingScreen.tsx
│   │   │   ├── DailyLogScreen.tsx
│   │   │   └── tracking.styles.ts
│   │   │
│   │   ├── diagnostics/               # Diagnostics screen (Cephas)
│   │   │   ├── components/
│   │   │   │   ├── DoctorCard.tsx
│   │   │   │   └── VideoCallControls.tsx
│   │   │   ├── DiagnosticsScreen.tsx
│   │   │   ├── DoctorSearchScreen.tsx
│   │   │   ├── VideoCallScreen.tsx
│   │   │   └── diagnostics.styles.ts
│   │   │
│   │   ├── learn/                     # Learn screen (Ornella)
│   │   │   ├── components/
│   │   │   │   ├── ArticleCard.tsx
│   │   │   │   └── VideoCard.tsx
│   │   │   ├── LearnScreen.tsx
│   │   │   ├── ArticleDetailScreen.tsx
│   │   │   └── learn.styles.ts
│   │   │
│   │   ├── community/                 # Community screen (Ornella)
│   │   │   ├── components/
│   │   │   │   ├── PostCard.tsx
│   │   │   │   └── CommentItem.tsx
│   │   │   ├── CommunityScreen.tsx
│   │   │   ├── PostDetailScreen.tsx
│   │   │   └── community.styles.ts
│   │   │
│   │   ├── updates/                   # Updates/Notifications (Aimee)
│   │   │   ├── components/
│   │   │   │   └── NotificationItem.tsx
│   │   │   ├── UpdatesScreen.tsx
│   │   │   ├── NotificationSettingsScreen.tsx
│   │   │   └── updates.styles.ts
│   │   │
│   │   └── profile/                   # Profile screen (Aimee)
│   │       ├── components/
│   │       │   ├── ProfileHeader.tsx
│   │       │   └── SettingsItem.tsx
│   │       ├── ProfileScreen.tsx
│   │       ├── EditProfileScreen.tsx
│   │       └── profile.styles.ts
│   │
│   ├── components/                    # Shared components
│   │   ├── common/
│   │   │   ├── Button/
│   │   │   ├── Input/
│   │   │   ├── Card/
│   │   │   └── Modal/
│   │   └── layout/
│   │
│   ├── navigation/                    # Navigation
│   │   ├── AppNavigator.tsx
│   │   ├── BottomTabNavigator.tsx    # 7 tabs
│   │   └── AuthNavigator.tsx
│   │
│   ├── store/                         # Redux
│   │   ├── index.ts
│   │   └── slices/
│   │       ├── authSlice.ts
│   │       ├── homeSlice.ts
│   │       ├── trackingSlice.ts
│   │       ├── diagnosticsSlice.ts
│   │       ├── learnSlice.ts
│   │       ├── communitySlice.ts
│   │       ├── notificationsSlice.ts
│   │       └── profileSlice.ts
│   │
│   ├── services/                      # API services
│   │   ├── api/
│   │   ├── auth/
│   │   ├── tracking/
│   │   ├── ai/
│   │   ├── telemedicine/
│   │   ├── payment/
│   │   └── notification/
│   │
│   ├── database/                      # SQLite
│   │   ├── schema.ts
│   │   └── queries/
│   │
│   ├── hooks/                         # Custom hooks
│   ├── utils/                         # Utilities
│   ├── types/                         # TypeScript types
│   ├── config/                        # Configuration
│   ├── theme/                         # Theme/styles
│   └── assets/                        # Images, fonts
│
└── App.tsx

Why Create Everything First?
✅ 1. Clear Structure from Day 1
Everyone knows where to put their code

No confusion about folder names

No duplicate folders

✅ 2. Avoid Merge Conflicts
If everyone creates folders separately, you'll have conflicts

Different naming conventions (tracking/ vs Tracking/ vs tracking-screen/)

Wasted time resolving conflicts

✅ 3. Professional Approach
Shows good planning

Team sees the big picture

Easier onboarding

✅ 4. Consistency
Same naming style everywhere

Same structure pattern

Easier to navigate

What Each Developer Does After
Cephas (You)
Create folder structure (Day 1)

Create shared files:

src/config/firebase.config.ts

src/services/api/axios.config.ts

src/navigation/AppNavigator.tsx

Work in your folders:

src/features/home/

src/features/diagnostics/

src/services/ai/

Ornella
Works in her folders:

src/features/tracking/

src/features/learn/

src/features/community/

src/components/common/

Aimee
Works in her folders:

src/features/profile/

src/features/updates/

src/store/slices/

src/database/

Recommended Approach
Option 1: You Create Everything (BEST)
Day 1 Morning: You create all folders

Day 1 Afternoon: Team starts working

Benefit: Zero confusion, zero conflicts

Option 2: Create Together (GOOD)
Day 1 Morning: All 3 of you on a call

You share screen: Create folders together

Everyone pulls: Same structure

Benefit: Everyone understands structure

Option 3: Let Everyone Create (BAD)
❌ Merge conflicts

❌ Inconsistent naming

❌ Wasted time

❌ Confusion

✅ auth/ - Authentication screens

✅ home/ - Home dashboard (Cephas)

✅ tracking/ - Cycle tracking (Ornella)

✅ diagnostics/ - Telemedicine (Cephas)

✅ learn/ - Educational content (Ornella)

✅ community/ - Forums (Ornella)

✅ updates/ - Notifications (Aimee)

✅ profile/ - User profile (Aimee)

README Files Added:
Each screen folder has a README.md with:

Owner name

List of screens to build

List of components needed

Features description
