# Wombs App - Source Code Structure

## Folder Organization

### 📱 features/
Feature-based screen folders. Each screen has its own folder with components subfolder.

- **auth/** - Authentication screens (Login, Register, OTP)
- **home/** - Home dashboard (Cephas)
- **tracking/** - Cycle tracking and logging (Ornella)
- **diagnostics/** - Telemedicine and consultations (Cephas)
- **learn/** - Educational content (Ornella)
- **community/** - Forums and support groups (Ornella)
- **updates/** - Notifications center (Aimee)
- **profile/** - User profile and settings (Aimee)

### 🧩 components/
Shared reusable components used across multiple screens.

- **common/** - Basic UI components (Button, Input, Card, Modal, etc.)
- **layout/** - Layout components (Container, Header, Footer)

### 🧭 navigation/
Navigation configuration and navigators.

- AppNavigator.tsx - Root navigator
- BottomTabNavigator.tsx - 7 bottom tabs
- AuthNavigator.tsx - Authentication flow

### 🗄️ store/
Redux state management.

- **slices/** - Redux Toolkit slices for each feature

### 🌐 services/
API services and business logic.

- **api/** - Axios configuration
- **auth/** - Authentication services
- **tracking/** - Cycle tracking services
- **ai/** - AI prediction services
- **telemedicine/** - Video call services
- **payment/** - Payment processing
- **notification/** - Push notifications

### 💾 database/
SQLite local database.

- **queries/** - Database query functions

### 🪝 hooks/
Custom React hooks.

### 🛠️ utils/
Utility functions and helpers.

### 📝 types/
TypeScript type definitions.

### ⚙️ config/
App configuration files.

### 🎨 theme/
Design system (colors, typography, spacing).

### 🖼️ assets/
Static assets (images, fonts, icons).

---

## Team Ownership

### Cephas
- features/home/
- features/diagnostics/
- services/api/
- services/ai/
- services/telemedicine/

### Ornella
- features/tracking/
- features/learn/
- features/community/
- components/common/
- navigation/

### Aimee
- features/profile/
- features/updates/
- store/
- database/
- services/payment/

---

## Getting Started

1. Each developer works in their assigned folders
2. Create feature branches: `feature/screen-name`
3. Commit often with clear messages
4. Create PR when feature is complete
5. Get 1 approval before merging

---

**Project:** Wombs by FertiTerra  
**Team:** Cephas, Ornella, Aimee  
**Duration:** 4 Weeks

