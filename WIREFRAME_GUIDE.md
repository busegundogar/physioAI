# PhysioAI Wireframe Guide

## Interactive Wireframe Prototype

This is a fully functional wireframe prototype for a physiotherapy rehabilitation mobile app with AI computer vision feedback.

## Navigation

### Starting Point
Visit the home page to choose between:
- **Patient App** - Mobile-optimized patient experience (6 screens)
- **Clinician Dashboard** - Desktop-optimized clinician interface (4 screens)

## Patient App Flow

### 1. Exercise Library (`/patient`)
- **FR1**: View today's exercise program
- Shows 5 exercises with thumbnails, sets/reps, and Start buttons
- Bottom navigation: Home, Progress, Profile
- **User Flow**: Click "Start" on any exercise → Exercise Setup

### 2. Exercise Setup (`/patient/exercise/:id/setup`)
- **FR2**: Setup instructions before exercise
- Video player showing proper form demonstration
- Camera positioning instructions (6 feet away, hip height)
- Exercise instructions (steps 1-5)
- **User Flow**: Click "Start Exercise" → Live Exercise

### 3. Live Exercise (`/patient/exercise/:id/live`) ⭐ MOST IMPORTANT
- **FR3**: Real-time AI feedback during exercise
- Full-screen camera view with skeleton overlay
- Joint indicators: Green circles (correct form) / Red circles (incorrect form)
- Rep counter at top (5/12)
- Real-time feedback banner with contextual messages
- Form accuracy meter on right side (93%)
- **User Flow**: Complete 12 reps → Session Complete (auto-navigate when complete)

### 4. Session Complete (`/patient/exercise/:id/complete`)
- **FR4**: Post-exercise feedback and data collection
- Celebration animation (confetti on load)
- Session stats: Reps completed (12/12), Form accuracy (93%)
- Pain level slider (0-10 scale)
- Optional notes textarea
- Points earned display (+15 points with badge)
- **User Flow**: Click "Continue" → Exercise Library OR "View Progress" → Progress Dashboard

### 5. Progress Dashboard (`/patient/progress`)
- **FR5**: Track progress over time
- Streak counter with fire icon (7 days)
- Weekly adherence bar chart (7 days)
- Form accuracy trend line chart (14 days)
- Achievement badges (4 badges: earned vs locked)
- **User Flow**: Click "View detailed exercise history" → Exercise History

### 6. Exercise History (`/patient/history/:exerciseId`)
- **FR6**: Detailed per-exercise history
- Quick stats at top (5 sessions, 89.4% avg form, 1.2 avg pain)
- Session list with date/time stamps
- Each session shows: Reps, Form score, Pain level
- Optional "Replay" button for sessions with video
- Color coding for form scores and pain levels

## Clinician Dashboard Flow

### 1. Patient List (`/clinician`)
- **FR7**: Overview of all patients
- Search bar for filtering by patient ID or program
- Filters: "Show only flagged" toggle, Sort by adherence
- Patient table with columns:
  - Patient ID (anonymized: P_45829)
  - Program name
  - Last active time
  - Sessions per week
  - 7-day adherence with color coding (Green >80%, Yellow 60-80%, Red <60%)
  - Status (flagged patients shown with red exclamation)
  - Actions (View Details button)
- Summary stats cards at bottom
- **User Flow**: Click "View Details" → Individual Patient View

### 2. Individual Patient View (`/clinician/patient/:id`)
- **FR8**: Comprehensive patient monitoring
- Three tabs: Overview, Sessions, Program
- **Overview Tab**:
  - 30-day adherence line chart
  - Form accuracy trend line chart
  - Flagged exercises section (exercises with form <70% in last 5 sessions)
  - Recent pain reports with severity color coding
  - Quick stats sidebar (total sessions, current streak, last active, program progress)
  - Quick actions: Send message, Adjust program, Schedule call
- **Sessions Tab**: Table of recent sessions with form scores and pain levels
- **Program Tab**: View current program (links to Program Editor)
- **User Flow**: Click "Adjust Program" → Program Editor

### 3. Program Editor (`/clinician/program/:id`)
- **FR9**: Create and modify exercise programs
- Left sidebar: Searchable exercise library (8 exercises)
- Center panel: Current program with drag-and-drop
- Each exercise card shows:
  - Editable sets, reps, frequency fields
  - Form parameters section with tolerance settings
  - Example: "Knee flexion: 80-100° ±10° tolerance"
  - Remove button (trash icon)
- Add exercises from library with + button
- Save Changes / Reset buttons
- **User Flow**: Click "Back to Patient" → Individual Patient View

### 4. Alert Notification Panel (`/clinician/alerts`)
- **FR10**: Monitor patient alerts
- Summary cards: Total alerts, High/Medium/Low priority counts
- Filter buttons by severity
- Alert types:
  - Inactivity: Patient hasn't logged exercises in X days
  - Pain: Patient reported pain level 7+
  - Form: Form accuracy <70% for multiple sessions
  - Adherence: 7-day adherence dropped below threshold
- Each alert shows:
  - Patient ID
  - Severity badge (high=red, medium=yellow, low=blue)
  - Message description
  - Timestamp
  - Actions: "View Patient", "Dismiss"
- **User Flow**: Click "View Patient" → Individual Patient View

## Design System

### Colors
- **Primary**: #0066CC (Medical blue)
- **Success**: #00CC66 (Correct form)
- **Warning**: #FF3B30 (Incorrect form)
- **Background**: White with light gray sections (#F9FAFB)

### Key Features
- Large touch targets (accessibility)
- Clear visual hierarchy
- Ample white space
- Healthcare-appropriate styling
- Mobile-first for patient app
- Desktop-optimized for clinician dashboard
- Color-coded severity indicators throughout
- Consistent iconography (lucide-react)

## Functional Requirements Mapping

- **FR1**: Exercise Library Screen
- **FR2**: Exercise Setup Screen
- **FR3**: Live Exercise Feedback Screen (Real-time AI)
- **FR4**: Session Complete Screen
- **FR5**: Progress Dashboard
- **FR6**: Exercise History Detail
- **FR7**: Patient List Dashboard
- **FR8**: Individual Patient View
- **FR9**: Exercise Program Editor
- **FR10**: Alert Notification Panel

## Technical Notes

- Built with React + TypeScript
- React Router for navigation
- Recharts for data visualization
- Tailwind CSS for styling
- Lucide React for icons
- Canvas Confetti for celebrations
- Fully responsive layouts
- Accessible form controls
