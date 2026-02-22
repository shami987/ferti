# Wombs App - 3-Developer Collaboration Plan
## FertiTerra Fertility Tracking Mobile Application

---

## App Overview (Based on UI Design)

### Main Features Visible
1. **Home Screen** - Fertility insights dashboard
2. **Tracking** - Symptom and cycle logging
3. **Diagnostics** - Health analysis tools
4. **Learn** - Educational content
5. **Community** - User forums and support
6. **Updates** - Notifications center
7. **Profile** - User account management

### Key UI Components
- Personalized greeting ("Good morning, Shamicephas9")
- Fertility insights card with AI predictions
- Quick action buttons (Log Symptoms, View Cycle)
- Bottom navigation with 7 tabs
- Notification bell icon

---

## Team Structure & Responsibilities

### **Cephas** - Team Lead & Core Integration
**Primary Ownership:**
- Home Screen (Fertility Insights)
- Diagnostics Screen
- All API integrations
- Firebase setup
- AI integration (OpenAI)
- Video calls (Agora)
- Push notifications

### **Ornella** - UI/UX & User Interaction
**Primary Ownership:**
- Tracking Screen (Log Symptoms)
- Learn Screen (Educational content)
- Community Screen (Forums)
- All UI components and design system
- Navigation setup
- Animations and interactions

### **Aimee** - Data Management & User Features
**Primary Ownership:**
- Profile Screen
- Updates/Notifications Screen
- Redux state management
- SQLite database
- Data sync
- User preferences
- Payment integration (Flutterwave)

---

## Screen-by-Screen Collaboration Plan

### 1. Home Screen (Fertility Insights Dashboard)

#### **Cephas** - Lead Developer
**Tasks:**
- Build main home screen layout
- Create "Your Fertility Insights" card component
- Integrate AI predictions API
- Display personalized greeting with username
- Implement "View Details" button navigation
- Create Quick Actions section layout
- Handle data refresh logic
- Implement pull-to-refresh

**Components to Build:**
- `HomeScreen.tsx`
- `FertilityInsightsCard.tsx`
- `QuickActionsSection.tsx`
- `GreetingHeader.tsx`

**API Calls:**
- `GET /ai/insights/:userId` - Fetch fertility predictions
- `GET /cycles/current` - Get current cycle data
- `GET /user/profile` - Get user name for greeting

**Time**: 2 days

---

#### **Ornella** - UI Design
**Tasks:**
- Design and style the blue gradient insights card
- Create icon components for Quick Actions
- Design "Log Symptoms" button with icon
- Design "View Cycle" button with icon
- Add smooth animations for card appearance
- Style the greeting header
- Create loading skeleton for insights card
- Design empty state when no data

**Components to Style:**
- Card gradient background
- Button hover/press states
- Icon animations
- Typography hierarchy

**Time**: 2 days

---

#### **Aimee** - Data Layer
**Tasks:**
- Create home screen Redux slice
- Fetch and cache fertility insights
- Store user greeting preferences
- Implement data refresh logic
- Handle loading and error states
- Cache insights data locally
- Sync data when online

**Redux Actions:**
- `fetchFertilityInsights()`
- `refreshHomeData()`
- `updateUserGreeting()`

**Time**: 2 days

---

### 2. Tracking Screen (Log Symptoms)

#### **Ornella** - Lead Developer
**Tasks:**
- Build main tracking screen
- Create daily log form
- Design symptom selection interface
- Build mood selector (emoji chips)
- Create temperature input
- Build symptom multi-select
- Design discharge type selector
- Create libido scale (1-5)
- Add sleep hours input
- Build notes text area
- Create save button
- Design calendar view for tracking history
- Add date picker for past entries

**Components to Build:**
- `TrackingScreen.tsx`
- `DailyLogForm.tsx`
- `SymptomSelector.tsx`
- `MoodSelector.tsx`
- `TrackingCalendar.tsx`

**Time**: 3 days

---

#### **Cephas** - API Integration
**Tasks:**
- Create tracking service layer
- Implement API calls for logging
- Handle form submission
- Implement data validation
- Add error handling
- Test tracking flow

**API Calls:**
- `POST /cycles/logs` - Submit daily log
- `GET /cycles/logs/:date` - Get log for specific date
- `PATCH /cycles/logs/:id` - Update existing log

**Time**: 1 day

---

#### **Aimee** - State & Storage
**Tasks:**
- Create tracking Redux slice
- Store logs in SQLite
- Implement offline logging
- Sync logs when online
- Handle form state
- Validate input data
- Cache tracking history

**Redux Actions:**
- `addDailyLog()`
- `updateDailyLog()`
- `fetchTrackingHistory()`

**Time**: 2 days

---

### 3. Diagnostics Screen

#### **Cephas** - Lead Developer
**Tasks:**
- Build diagnostics dashboard
- Create health metrics display
- Integrate telemedicine features
- Build doctor search
- Create consultation booking flow
- Implement video call interface
- Add prescription view
- Create health reports section

**Components to Build:**
- `DiagnosticsScreen.tsx`
- `HealthMetrics.tsx`
- `DoctorSearch.tsx`
- `ConsultationBooking.tsx`
- `VideoCallScreen.tsx`

**API Calls:**
- `GET /doctors` - Search doctors
- `POST /consultations` - Book consultation
- `GET /consultations/:id/prescription` - Get prescription

**Time**: 4 days

---

#### **Ornella** - UI Design
**Tasks:**
- Design diagnostics dashboard layout
- Create health metric cards
- Design doctor profile cards
- Style booking flow
- Design video call interface
- Create prescription view UI
- Add animations

**Time**: 2 days

---

#### **Aimee** - Payment Integration
**Tasks:**
- Integrate Flutterwave for consultation payments
- Build payment flow
- Handle payment verification
- Store transaction history
- Generate receipts

**Time**: 2 days

---

### 4. Learn Screen (Educational Content)

#### **Ornella** - Lead Developer
**Tasks:**
- Build learn screen layout
- Create article list view
- Design article detail view
- Build video player for educational videos
- Create categories/topics navigation
- Add search functionality
- Implement bookmarks feature
- Create progress tracking

**Components to Build:**
- `LearnScreen.tsx`
- `ArticleList.tsx`
- `ArticleDetail.tsx`
- `VideoPlayer.tsx`
- `TopicsNavigation.tsx`

**Time**: 3 days

---

#### **Cephas** - Content API
**Tasks:**
- Create content service layer
- Fetch articles from backend
- Implement search API
- Handle video streaming
- Cache content locally

**API Calls:**
- `GET /content/articles` - Fetch articles
- `GET /content/articles/:id` - Get article details
- `GET /content/videos` - Fetch videos
- `POST /content/bookmarks` - Save bookmark

**Time**: 1 day

---

#### **Aimee** - Content Management
**Tasks:**
- Create learn Redux slice
- Store bookmarked articles
- Track reading progress
- Implement offline reading
- Cache downloaded content

**Time**: 1 day

---

### 5. Community Screen (Forums & Support)

#### **Ornella** - Lead Developer
**Tasks:**
- Build community forum interface
- Create post list view
- Design post detail view
- Build comment section
- Create new post form
- Add like/reaction feature
- Implement user profiles in community
- Add moderation features
- Create support groups section

**Components to Build:**
- `CommunityScreen.tsx`
- `ForumPostList.tsx`
- `PostDetail.tsx`
- `CommentSection.tsx`
- `NewPostForm.tsx`
- `SupportGroups.tsx`

**Time**: 3 days

---

#### **Cephas** - Community API
**Tasks:**
- Create community service layer
- Implement post CRUD operations
- Handle comments API
- Implement reactions
- Add real-time updates (optional)

**API Calls:**
- `GET /community/posts` - Fetch posts
- `POST /community/posts` - Create post
- `POST /community/posts/:id/comments` - Add comment
- `POST /community/posts/:id/like` - Like post

**Time**: 2 days

---

#### **Aimee** - Community State
**Tasks:**
- Create community Redux slice
- Store posts and comments
- Handle user interactions
- Implement post caching
- Track user activity

**Time**: 1 day

---

### 6. Updates/Notifications Screen

#### **Aimee** - Lead Developer
**Tasks:**
- Build notifications center
- Create notification list view
- Design notification detail view
- Implement notification categories
- Add mark as read functionality
- Create notification settings
- Build notification history
- Add clear all feature

**Components to Build:**
- `UpdatesScreen.tsx`
- `NotificationList.tsx`
- `NotificationItem.tsx`
- `NotificationSettings.tsx`

**Time**: 2 days

---

#### **Cephas** - Push Notifications
**Tasks:**
- Set up Firebase Cloud Messaging
- Handle push notification delivery
- Implement deep linking
- Schedule local notifications
- Handle notification taps

**Time**: 2 days

---

#### **Ornella** - Notification UI
**Tasks:**
- Design notification cards
- Create notification icons
- Style notification categories
- Add notification animations
- Design settings interface

**Time**: 1 day

---

### 7. Profile Screen

#### **Aimee** - Lead Developer
**Tasks:**
- Build profile screen layout
- Create profile info display
- Build edit profile form
- Add profile photo upload
- Create account settings
- Build privacy settings
- Add data export feature
- Implement account deletion
- Create subscription management
- Add logout functionality

**Components to Build:**
- `ProfileScreen.tsx`
- `ProfileInfo.tsx`
- `EditProfileForm.tsx`
- `AccountSettings.tsx`
- `PrivacySettings.tsx`
- `SubscriptionManagement.tsx`

**Time**: 3 days

---

#### **Ornella** - Profile UI
**Tasks:**
- Design profile layout
- Create profile photo component
- Style settings sections
- Design subscription cards
- Add profile animations

**Time**: 1 day

---

#### **Cephas** - Profile API
**Tasks:**
- Create profile service layer
- Implement profile update API
- Handle photo upload
- Implement data export
- Handle account deletion

**API Calls:**
- `GET /user/profile` - Fetch profile
- `PATCH /user/profile` - Update profile
- `POST /user/photo` - Upload photo
- `GET /user/export` - Export data
- `DELETE /user/account` - Delete account

**Time**: 1 day

---

## Bottom Navigation Implementation

### **Ornella** - Navigation Lead
**Tasks:**
- Set up React Navigation
- Create bottom tab navigator
- Design tab bar with 7 tabs
- Create custom tab icons
- Add active/inactive states
- Implement tab animations
- Handle tab press events
- Add badge for notifications

**Tabs to Implement:**
1. Home (calendar icon)
2. Tracking (activity icon)
3. Diagnostics (edit icon)
4. Learn (book icon)
5. Community (people icon)
6. Updates (bell icon)
7. Profile (user icon)

**Time**: 2 days

---

## Shared Components (All Developers)

### **Ornella** - Component Library
**Tasks:**
- Create design system
- Build reusable components:
  - CustomButton
  - CustomInput
  - CustomCard
  - LoadingSpinner
  - ErrorMessage
  - EmptyState
  - Avatar
  - Badge
  - Chip
  - Modal
- Set up theme (colors, fonts, spacing)

**Time**: 2 days

---

### **Cephas** - Common Services
**Tasks:**
- Set up Axios configuration
- Create API interceptors
- Build error handling
- Implement retry logic
- Create authentication service
- Build file upload service

**Time**: 1 day

---

### **Aimee** - Common State
**Tasks:**
- Set up Redux store
- Create common slices:
  - authSlice
  - userSlice
  - appSlice (loading, errors)
- Set up Redux Persist
- Create common selectors

**Time**: 1 day

---

## 4-Week Sprint Plan

### Week 1: Foundation
**All Together:**
- Day 1-2: Project setup, design system, navigation
- Day 3-4: Authentication flow
- Day 5: Home screen (all three collaborate)

**Deliverable:** Working app with auth and home screen

---

### Week 2: Core Features
**Parallel Work:**
- **Cephas**: Home screen AI integration, Diagnostics setup
- **Ornella**: Tracking screen, Learn screen
- **Aimee**: Profile screen, Updates screen

**Deliverable:** All main screens functional

---

### Week 3: Advanced Features
**Parallel Work:**
- **Cephas**: Video calls, AI predictions, APIs
- **Ornella**: Community screen, UI polish
- **Aimee**: Payments, notifications, data sync

**Deliverable:** All features integrated

---

### Week 4: Testing & Launch
**All Together:**
- Day 16-17: Testing (each person tests their screens)
- Day 18: Performance optimization
- Day 19: Security & polish
- Day 20: Build and deploy

**Deliverable:** Production-ready app

---

## Daily Workflow

### Morning (9:00 AM - 12:00 PM)
- **9:00 AM**: Daily standup (15 min)
- **9:15 AM - 12:00 PM**: Focused development

### Afternoon (1:00 PM - 5:00 PM)
- **1:00 PM - 4:00 PM**: Development & integration
- **4:00 PM - 5:00 PM**: Code reviews, testing, documentation

---

## Git Workflow

### Branch Strategy
```
main
├── develop
    ├── feature/home-screen (Cephas)
    ├── feature/tracking-screen (Ornella)
    ├── feature/profile-screen (Aimee)
    ├── feature/diagnostics (Cephas)
    ├── feature/learn-screen (Ornella)
    ├── feature/community (Ornella)
    └── feature/notifications (Aimee)
```

### Daily Routine
1. Pull latest develop branch
2. Create/continue feature branch
3. Commit frequently with clear messages
4. Push at end of day
5. Create PR when feature complete
6. Get 1 approval before merging

---

## Integration Points

### When Screens Connect
**Example: Home → Tracking**
1. **Ornella** creates "Log Symptoms" button on home (Quick Actions)
2. **Cephas** implements navigation to tracking screen
3. **Aimee** ensures data flows correctly between screens
4. **All** test the flow together

### When Features Overlap
**Example: Diagnostics Payment**
1. **Cephas** builds consultation booking
2. **Aimee** integrates payment flow
3. **Ornella** designs payment UI
4. **All** test payment flow together

---

## Communication Protocol

### Daily Standup Questions
1. What did I complete yesterday?
2. What am I working on today?
3. Do I need help with anything?
4. Are there any blockers?

### When to Sync
- **Before starting**: Check if anyone is working on related feature
- **During development**: Ask questions in group chat
- **Before PR**: Notify team for review
- **After merge**: Update team on changes

### Tools
- **Standup**: Google Meet/Zoom
- **Chat**: WhatsApp/Slack group
- **Code**: GitHub PRs and comments
- **Design**: Figma (shared file)
- **Tasks**: GitHub Projects or Trello

---

## Screen Ownership Summary

| Screen | Lead | Support | Time |
|--------|------|---------|------|
| Home | Cephas | Ornella (UI), Aimee (State) | 2 days |
| Tracking | Ornella | Cephas (API), Aimee (State) | 3 days |
| Diagnostics | Cephas | Ornella (UI), Aimee (Payment) | 4 days |
| Learn | Ornella | Cephas (API), Aimee (State) | 3 days |
| Community | Ornella | Cephas (API), Aimee (State) | 3 days |
| Updates | Aimee | Cephas (FCM), Ornella (UI) | 2 days |
| Profile | Aimee | Cephas (API), Ornella (UI) | 3 days |

---

## Quality Standards

### Code Quality
- TypeScript strict mode
- ESLint + Prettier
- No console.logs in production
- Proper error handling
- Loading states everywhere

### UI Quality
- Responsive design
- Smooth animations (60fps)
- Consistent spacing
- Accessible (screen readers)
- Dark mode support (optional)

### Testing
- Unit tests for logic
- Component tests for UI
- Integration tests for flows
- Manual testing on devices

---

## Success Metrics

### Team Performance
- ✅ Daily standups 100% attendance
- ✅ PRs reviewed within 4 hours
- ✅ Zero critical bugs in production
- ✅ All features delivered on time

### App Performance
- ✅ App loads in < 2 seconds
- ✅ Smooth navigation
- ✅ No crashes
- ✅ Works offline

### User Experience
- ✅ Intuitive navigation
- ✅ Beautiful UI
- ✅ Fast and responsive
- ✅ Helpful error messages

---

## Risk Management

| Risk | Owner | Mitigation |
|------|-------|------------|
| Screen overlap | All | Clear boundaries, daily sync |
| API delays | Cephas | Use mock data first |
| UI inconsistency | Ornella | Design system, style guide |
| State conflicts | Aimee | Clear Redux structure |
| Merge conflicts | All | Small PRs, frequent pulls |

---

## Celebration Milestones

### Week 1 Complete 🎉
- Pizza party after home screen demo

### Week 2 Complete 🎉
- Team lunch after all screens working

### Week 3 Complete 🎉
- Dinner celebration after integration

### Week 4 Complete 🎉🎉🎉
- Launch party after deployment!

---

## Conclusion

This collaboration plan ensures:
- ✅ Clear ownership of each screen
- ✅ Parallel development without conflicts
- ✅ Regular integration and testing
- ✅ High-quality deliverables
- ✅ Team synergy and support

**Remember**: 
- Communicate early and often
- Help each other when stuck
- Celebrate small wins
- Have fun building together! 🚀

---

**Team**: Cephas (Lead), Ornella (UI), Aimee (Data)  
**App**: Wombs by FertiTerra  
**Duration**: 4 Weeks  
**Goal**: Production-ready fertility tracking app
