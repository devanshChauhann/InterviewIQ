# Frontend Architecture

## Overview

The AI Mock Interview frontend is a Vite + React application styled with Tailwind CSS. It uses React Router for routing, React Context for local app state, Axios for the future API layer, and reusable feature components organized by domain.

## Folder Structure

```text
src/
├── components/
│   ├── auth/
│   ├── common/
│   ├── dashboard/
│   ├── feedback/
│   ├── history/
│   ├── interview/
│   ├── mockInterview/
│   └── profile/
├── context/
├── hooks/
├── pages/
├── routes/
└── services/
```

`components/common` contains shared production UI such as loaders, skeletons, and toast notifications. Feature folders contain UI that belongs to a specific page or workflow.

## Context API

`AuthContext` stores dummy authenticated user data, authentication status, and profile helpers.

`InterviewContext` stores interview setup, questions, answers, score, and workflow helpers such as `startInterview`, `saveAnswer`, `endInterview`, and `resetInterview`.

`ThemeContext` stores the active theme and exposes `toggleTheme`.

Custom hooks live in `src/hooks`:

- `useAuth`
- `useInterview`
- `useTheme`
- `useToast`

## Services

`src/services/api.js` defines the Axios client, authorization header support, interceptors, reusable error parsing, and request handling.

Domain services are ready to connect to a backend later:

- `authService.js`
- `interviewService.js`
- `feedbackService.js`
- `userService.js`

All service endpoints currently use mocked responses.

## Routing

Routes are defined in `src/routes/AppRoutes.jsx`.

Heavy application pages are loaded with `React.lazy` and `Suspense` for route-based code splitting:

- Dashboard
- Interview Setup
- Mock Interview
- Feedback
- Interview History
- Profile

Protected pages are wrapped by `ProtectedRoute.jsx`, which redirects unauthenticated users to `/login`.

## Components

The UI uses dark SaaS styling, glassmorphism cards, responsive grids, and React Icons. Shared loading states use `PageLoader`, `Loader`, and `SkeletonCard`. Toast notifications are provided globally by `ToastProvider`.

## Production Notes

The app is frontend-only at this stage. No backend calls are required. When a backend is available, replace mocked service responses by removing the `mock: true` option in service calls and setting `VITE_API_BASE_URL`.
