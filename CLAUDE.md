# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **Threads-like social media application** built with React 19, TypeScript, Vite, and Tailwind CSS 4. The app features a Twitter/X-style interface for creating posts, liking, commenting, and viewing user profiles. It uses Korean language for content and UI.

### Key Technologies
- **React 19.2.0** with React Compiler enabled (via babel-plugin-react-compiler)
- **TypeScript 5.9.3** with strict mode
- **Vite 7** for build tooling with HMR
- **Tailwind CSS 4.1.17** via @tailwindcss/vite plugin
- **shadcn/ui** component library (extensive UI components in `src/components/ui/`)
- **pnpm** as package manager

## Development Commands

```bash
# Start development server with HMR
pnpm dev

# Type check and build for production
pnpm build

# Lint code with ESLint
pnpm lint

# Preview production build
pnpm preview
```

## Architecture

### State Management
The app uses **local React state** managed in `App.tsx`. All post data, including likes, comments, and user interactions, are stored in a single `posts` state array. State flows down through props to page and component levels.

### Key Data Structures
- **Post**: Defined in `src/components/PostCard.tsx`
  - Contains: id, username, handle, content, timestamp, likes, comments count, isLiked flag, commentsList array
  - Comments are nested within posts as `Comment[]` rather than normalized

### Component Hierarchy
```
App.tsx (root state + routing logic)
├── Header (navigation between home/profile)
├── HomePage (post feed)
│   └── PostCard (individual posts)
│       ├── DeletePostModal
│       └── CommentModal
├── ProfilePage (user profile view)
└── CreatePostModal (post creation)
```

### Routing
**Client-side routing** is handled via state (`currentPage: 'home' | 'profile'`) in `App.tsx`, not a routing library. Navigation is controlled by the Header component.

### Pages vs Components
- **Pages** (`src/pages/`): Top-level views (HomePage, ProfilePage) that receive props from App.tsx
- **Components** (`src/components/`): Reusable UI elements including modals, cards, and header
- **UI Components** (`src/components/ui/`): shadcn/ui library components (button, dialog, avatar, etc.)

### Styling Approach
- **Tailwind CSS 4** with utility classes
- Uses CSS custom properties via `@theme` in `src/index.css`
- No CSS modules or styled-components
- UI components use `cn()` utility for conditional class merging

## Important Patterns

### Path Aliases
The `@/` alias maps to `./src/` (configured in tsconfig and vite.config.ts):
```typescript
import { Button } from "@/components/ui/button"
```

### React Compiler
React Compiler is enabled in `vite.config.ts`. This automatically optimizes component re-renders. Be aware:
- May impact dev/build performance
- Requires React 19+
- Already configured, no action needed

### Modal Pattern
Modals use controlled state patterns:
```typescript
const [isOpen, setIsOpen] = useState(false)
<Modal isOpen={isOpen} onClose={() => setIsOpen(false)} />
```

### Event Handlers
Event handlers are passed down from `App.tsx` through pages to components:
- `handleLike(postId)` - toggles like state
- `handleDeletePost(postId)` - removes post from state
- `handleAddComment(postId, content)` - adds comment to post
- `handleCreatePost(content)` - creates new post

## File Structure Notes

- **No test files**: Project doesn't currently have test infrastructure
- **No routing library**: Uses state-based page switching
- **No API layer**: All data is hardcoded in `App.tsx` with sample Korean posts
- **guidelines/Guidelines.md**: Contains placeholder template (not project-specific)
- **imports/**: Contains auto-generated SVG imports
- **figma/**: Contains ImageWithFallback component for Figma exports

## ESLint Configuration

The project uses flat config format with:
- TypeScript ESLint recommended rules
- React Hooks plugin
- React Refresh plugin for HMR
- Browser globals

## TypeScript Configuration

Three config files:
- `tsconfig.json`: Root config with path aliases
- `tsconfig.app.json`: App code (strict mode, ES2022, React JSX)
- `tsconfig.node.json`: Vite config files

Strict mode is enabled with additional checks:
- `noUnusedLocals`, `noUnusedParameters`
- `noFallthroughCasesInSwitch`
- `noUncheckedSideEffectImports`

## Current Limitations

- **No persistence**: All data resets on page refresh
- **No authentication**: Single hardcoded user ("아무개" / @user)
- **No backend**: Purely frontend application
- **No tests**: No testing framework configured
- **Korean-only**: Content and some UI elements are in Korean
