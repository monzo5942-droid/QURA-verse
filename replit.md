# Qura - Social Media Platform

## Overview
Qura is a full-stack social media platform built with React (Vite) frontend, Express backend, and Supabase PostgreSQL database via Drizzle ORM. The platform features user authentication, posting with images, likes, comments, user profiles, explore/trending page, and full dark mode support.

## Tech Stack
- Frontend: React 18 + Vite + TypeScript + TailwindCSS + shadcn/ui
- Backend: Express.js + Node.js
- Database: Supabase PostgreSQL (via Drizzle ORM with @neondatabase/serverless)
- Authentication: express-session with bcrypt password hashing
- State Management: TanStack Query (React Query) v5
- Routing: wouter

## Project Structure
```
/client          - React frontend application
  /src
    /components  - Reusable UI components (Navbar, PostCard, CreatePost, etc.)
    /contexts    - React contexts (UserContext, ThemeContext)
    /pages       - Page components (Home, Login, Signup, Profile, Explore)
    /lib         - Utilities and configurations
/server          - Express backend
  routes.ts      - API route definitions
  storage.ts     - Database storage interface and implementations
  db.ts          - Database connection configuration
/shared          - Shared code between frontend and backend
  schema.ts      - Drizzle ORM schema definitions and Zod validation schemas
```

## Database Schema

### Users Table
- id: varchar (UUID primary key)
- username: varchar (unique, not null)
- password: varchar (hashed with bcrypt, not null)
- fullName: text (optional)
- bio: text (optional)
- avatar: text (optional URL)
- createdAt: timestamp (auto-generated)

### Posts Table
- id: varchar (UUID primary key)
- userId: varchar (foreign key to users, cascade delete)
- content: text (not null)
- image: text (optional URL)
- createdAt: timestamp (auto-generated)

### Likes Table
- id: varchar (UUID primary key)
- userId: varchar (foreign key to users, cascade delete)
- postId: varchar (foreign key to posts, cascade delete)
- createdAt: timestamp (auto-generated)
- **Unique constraint on (userId, postId)** - prevents duplicate likes

### Follows Table
- id: varchar (UUID primary key)
- followerId: varchar (foreign key to users, cascade delete)
- followingId: varchar (foreign key to users, cascade delete)
- createdAt: timestamp (auto-generated)

## API Routes

### Authentication
- POST /api/auth/signup - Create new user account
- POST /api/auth/login - Login with username/password
- POST /api/auth/logout - Logout current user
- GET /api/auth/me - Get current logged-in user

### Posts
- GET /api/posts - Get all posts (with author info, likes count, like status)
- GET /api/posts/user/:userId - Get posts by specific user
- POST /api/posts - Create new post (requires authentication)
- DELETE /api/posts/:id - Delete post (requires authentication, owner only)
- POST /api/posts/:id/like - Like a post (requires authentication)
- DELETE /api/posts/:id/like - Unlike a post (requires authentication)

## Features

### Implemented
✅ User registration and login with password hashing
✅ Session-based authentication with httpOnly cookies
✅ Create posts with text content
✅ Like/unlike posts with proper constraints (no duplicate likes)
✅ View user profiles with their posts
✅ Explore/trending page showing posts sorted by likes
✅ Dark mode support with theme toggle
✅ Responsive design for mobile and desktop
✅ Loading states and error handling
✅ Input validation with Zod schemas

### Not Yet Implemented
- Image upload for posts and avatars
- Comments on posts
- Follow/unfollow users
- User feed (posts from followed users)
- Search functionality
- Notifications
- Profile editing

## Development

### Environment Variables
- DATABASE_URL: Supabase PostgreSQL connection string (required)
- SESSION_SECRET: Secret key for session encryption (required)

### Running the Application
The application runs with a single command:
```bash
npm run dev
```
This starts both the Express backend and Vite frontend on port 5000.

### Database Migrations
```bash
npx drizzle-kit generate  # Generate migration files
npx drizzle-kit migrate   # Apply migrations
```

## Important Technical Details

### Database Connection
The app uses @neondatabase/serverless with WebSocket configuration for Supabase:
- WebSocket constructor from 'ws' package for Node.js environment
- SSL certificate validation disabled for development (rejectUnauthorized: false)
- Pipeline connect disabled for compatibility

### Authentication Flow
1. User submits login/signup form
2. Backend validates input with Zod schemas
3. Password hashed with bcrypt (10 rounds)
4. Session created with userId stored in express-session
5. Frontend receives user data (password excluded)
6. React Query caches user data with key ["/api", "auth", "me"]
7. UserContext provides user state and auth methods throughout app

### React Query Key Structure
- Auth: ["/api", "auth", "me"]
- All posts: ["/api", "posts"]
- User posts: ["/api", "posts", "user", userId]

Cache invalidation happens after mutations (create post, like, login, etc.)

## Design System
- Color scheme: Custom palette defined in index.css with CSS variables
- Typography: Inter font family
- Component library: shadcn/ui components
- Icons: lucide-react
- Layout: Content-first with Instagram-inspired cards
- Dark mode: Theme toggle persisted in localStorage

## Recent Changes (October 6, 2025)
1. Fixed database connection issue by configuring WebSocket with ws package
2. Added SSL certificate handling for Supabase connection
3. Fixed React Query key mismatches in UserContext
4. Added input validation to auth routes using Zod schemas
5. Added unique constraint on likes table (userId, postId)
6. Removed mock data and example components
7. Integrated all pages with real API endpoints
