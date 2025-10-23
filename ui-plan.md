# UI Component Plan - LMS Project

## Component Architecture

### 1. Layout Components
- **Navbar** - Fixed navigation bar with logo and navigation links
- **Footer** - Site footer with links and copyright
- **DashboardLayout** - Layout wrapper for dashboard pages with sidebar
- **AuthLayout** - Layout wrapper for authentication pages

### 2. Reusable UI Components
- **Button** - Primary, secondary, and variant button styles
- **Input** - Text input with label and validation states
- **Card** - Generic card container for content
- **Modal** - Overlay modal for forms and confirmations

### 3. Page-Level Components
- **Hero** - Landing page hero section
- **CourseCard** - Course display card with progress
- **LoginForm** - Authentication form component
- **DashboardStats** - Dashboard statistics display

## Folder Structure
```
components/
├── layout/
│   ├── Navbar.js
│   ├── Footer.js
│   ├── DashboardLayout.js
│   └── AuthLayout.js
├── ui/
│   ├── Button.js
│   ├── Input.js
│   ├── Card.js
│   └── Modal.js
├── sections/
│   ├── Hero.js
│   ├── CourseCard.js
│   ├── LoginForm.js
│   └── DashboardStats.js
└── index.js (for exports)
```

## Responsive Design Strategy
- Mobile-first approach using Tailwind CSS
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Flexible grid layouts and responsive typography
- Touch-friendly interactive elements

## Styling Guidelines
- Consistent color scheme: Blue primary, Green accent, Gray neutrals
- Typography: System font stack with consistent sizing scale
- Spacing: Tailwind's spacing scale (4, 8, 16, 24, 32px)
- Shadows and borders for depth and separation