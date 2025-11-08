# Hello App - Technical Implementation Plan

## Project Overview
Simple React 19 hello app using Vite, shadcn/ui components, and Tailwind v4.

## Technology Stack
- **React**: 19.1.0
- **Vite**: 7.0.4  
- **TypeScript**: 5.8.3
- **Tailwind CSS**: 4.1.11
- **shadcn/ui**: Pre-configured components
- **Testing**: Vitest + React Testing Library

## Page Implementation Plan

### 1. Home Page (`/`)
**File**: `src/pages/HomePage.tsx`
- **Components**:
  - `WelcomeCard` - Main greeting card with hello message
  - `InteractiveButton` - Button to trigger greeting actions
- **Features**:
  - Display personalized hello message
  - Interactive greeting with user input
  - Time-based greeting (Good morning/afternoon/evening)
- **Utils**: 
  - `src/utils/greetings.ts` - Generate time-based greetings
- **Types**: 
  - `src/types/greeting.ts` - Greeting message interfaces

### 2. Common Components & Layout

#### Layout Components
- **Layout**: `src/components/layout/AppLayout.tsx`
  - Main app wrapper with consistent padding/spacing
  - Header with app title
  - Footer (optional)

#### Reusable Components
- **WelcomeCard**: `src/components/ui/welcome-card.tsx`
  - Extends shadcn Card component
  - Props: title, message, variant
- **InteractiveButton**: `src/components/ui/interactive-button.tsx`
  - Extends shadcn Button component
  - Loading states and animations

#### Utility Functions
- **Greeting Utils**: `src/utils/greetings.ts`
  - `getTimeBasedGreeting()` - Returns greeting based on time
  - `formatGreetingMessage()` - Format personalized messages
- **Common Utils**: Already exists in `src/lib/utils.ts`

#### Type Definitions
- **Greeting Types**: `src/types/greeting.ts`
  ```typescript
  interface Greeting {
    message: string;
    timeOfDay: 'morning' | 'afternoon' | 'evening';
    personalized: boolean;
  }
  ```

### 3. API Integration (Optional)
**File**: `src/services/greetingApi.ts`
- **Endpoints**: 
  - `GET /api/greeting` - Fetch personalized greeting
- **Hook**: `src/hooks/useGreeting.ts`
  - React Query integration for greeting data
  - Error handling and loading states

### 4. Testing Strategy
- **Unit Tests**: 
  - `src/test/components/WelcomeCard.test.tsx`
  - `src/test/utils/greetings.test.ts`
- **Integration Tests**:
  - `src/test/pages/HomePage.test.tsx`

### 5. Styling Approach
- **Tailwind v4**: Use utility classes
- **shadcn/ui**: Leverage existing component library
- **Custom CSS**: Minimal, only for unique animations
- **Responsive**: Mobile-first design approach

## Implementation Phases

### Phase 1: Core Structure
1. Create HomePage component
2. Implement basic WelcomeCard
3. Add greeting utils
4. Set up routing (if needed)

### Phase 2: Enhancement
1. Add interactive elements
2. Implement time-based greetings
3. Style with Tailwind classes
4. Add animations/transitions

### Phase 3: Polish
1. Add comprehensive tests
2. Optimize performance
3. Ensure accessibility
4. Final styling touches

## File Structure
```
src/
├── components/
│   ├── layout/
│   │   └── AppLayout.tsx
│   └── ui/
│       ├── welcome-card.tsx
│       └── interactive-button.tsx
├── pages/
│   └── HomePage.tsx
├── utils/
│   └── greetings.ts
├── types/
│   └── greeting.ts
├── hooks/
│   └── useGreeting.ts
├── services/
│   └── greetingApi.ts
└── test/
    ├── components/
    ├── utils/
    └── pages/
```

## Key Dependencies (Already Available)
- `@radix-ui/*` - UI primitives
- `lucide-react` - Icons
- `class-variance-authority` - Component variants
- `tailwind-merge` - Tailwind class merging
- `@tanstack/react-query` - Data fetching

## Development Commands
- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm test` - Run tests
- `pnpm eslint` - Lint code
- `pnpm prettier` - Format code