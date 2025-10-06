# Design Guidelines: Qura Social Media Platform

## Design Approach: Modern Social Platform
**Reference-Based Inspiration**: Drawing from Instagram's visual hierarchy, Twitter's content density, and LinkedIn's professional polish, creating a contemporary social experience that balances engagement with usability.

## Core Design Principles
1. **Content-First Architecture**: Posts and user-generated content take visual priority
2. **Breathing Space**: Generous whitespace prevents overwhelming users
3. **Consistent Interaction Patterns**: Familiar social media gestures and layouts
4. **Seamless Dark Mode**: Fully integrated dark theme across all surfaces

## Color Palette

### Light Mode
- **Background**: 0 0% 100% (pure white)
- **Surface**: 240 5% 96% (soft gray for cards)
- **Primary Brand**: 210 100% 50% (vibrant blue for CTAs, links)
- **Text Primary**: 0 0% 10% (near black)
- **Text Secondary**: 0 0% 45% (muted gray)
- **Border**: 240 6% 90% (subtle dividers)

### Dark Mode
- **Background**: 240 10% 8% (deep charcoal)
- **Surface**: 240 8% 12% (elevated cards)
- **Primary Brand**: 210 100% 60% (brighter blue for dark bg)
- **Text Primary**: 0 0% 95% (near white)
- **Text Secondary**: 0 0% 65% (muted light gray)
- **Border**: 240 6% 20% (subtle dark dividers)

## Typography
- **Primary Font**: Inter (Google Fonts) - clean, modern, highly readable
- **Headings**: Font weights 700-800, sizes from text-xl to text-3xl
- **Body**: Font weight 400-500, text-sm to text-base
- **Usernames/Metadata**: Font weight 600, text-sm, subtle color treatment

## Layout System
**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16
- Tight spacing: p-2, gap-2 (compact UI elements)
- Standard spacing: p-4, gap-4, m-4 (card padding, list gaps)
- Section spacing: py-8, py-12 (page sections)
- Large spacing: py-16 (major page divisions)

**Grid Structure**:
- Max content width: max-w-2xl for main feed
- Sidebar layouts: 3:7:2 ratio (left nav, feed, right suggestions)
- Mobile: Full-width single column

## Component Library

### Navigation
- **Top Navbar**: Fixed header with logo left, search center, user menu right
- Transparent blur effect on scroll (backdrop-blur-md)
- Height: h-16, subtle bottom border
- Icons with notification badges

### Posts/Feed Cards
- White/dark surface with rounded-xl borders
- User avatar (40px) + username + timestamp header
- Full-width image/content area with aspect ratio preservation
- Action bar (like, comment, share) with icon buttons
- Comment preview section with "View all X comments" link

### Profile Page
- **Hero Section**: Cover image (16:5 ratio) with overlaid profile picture
- Stats row: Posts, Followers, Following (bold numbers, muted labels)
- Bio section with max-w-md centered text
- Tabbed content: Grid view of posts

### Authentication Screens
- Centered card layout (max-w-md)
- Large brand logo at top
- Single-column form fields with clear labels
- Primary CTA button spanning full width
- "Or continue with" social auth options below
- Footer link to alternate auth (signup/login)

### Explore/Trending
- Masonry grid layout (3 columns desktop, 2 tablet, 1 mobile)
- Hover overlay showing post metadata
- Category pills for filtering content

## Interactions & Animations
**Minimal, Purposeful Motion**:
- Micro-interactions: Button scale on press (scale-95), icon fills on like
- Card hover: Subtle lift with shadow increase
- Page transitions: Simple fade, no heavy animations
- Loading states: Skeleton screens matching card structure

## Images

### Hero/Cover Images
- **Login/Signup Pages**: NO large hero image. Clean, minimal centered card approach
- **Profile Cover**: User-uploaded banner (1500x300px placeholder with gradient overlay)
- **Post Images**: Maintain aspect ratio, max height 600px, rounded corners
- **Explore Grid**: Square thumbnails (1:1 ratio) for consistency

### Avatar Images
- Circular, sizes: 32px (small), 40px (standard), 128px (profile page)
- Default gradient placeholders with user initials

### Empty States
- Illustrative graphics for "No posts yet", "No followers" scenarios
- Centered with descriptive text and suggested actions

## Accessibility
- Consistent focus rings (ring-2 ring-primary)
- ARIA labels for icon-only buttons
- Keyboard navigation support for all interactive elements
- Color contrast ratios meeting WCAG AA standards in both themes
- Form inputs with visible labels and error states

## Responsive Behavior
- **Mobile (< 768px)**: Single column, bottom navigation bar, hidden sidebars
- **Tablet (768-1024px)**: Main feed + collapsible sidebar
- **Desktop (> 1024px)**: Full three-column layout with persistent navigation

This design creates a polished, Instagram-inspired social platform with Twitter's information density and LinkedIn's professional edge, delivered through a cohesive dark/light mode experience.