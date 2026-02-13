# Indian Bus Booking Platform

## Overview
A redBus-inspired bus booking website tailored for Indian users with interactive seat selection, complete booking flow, and a comprehensive admin panel. Currently UI-only with mock data. Enhanced with 22 UI/UX improvements for a polished user experience.

## Current State
- Frontend UI fully implemented with mock data
- 22 UI/UX improvements completed (dark mode, form validation, navigation, new pages, etc.)
- No backend integration yet (routes.ts has no endpoints)
- No database tables created yet (schema.ts has only users table placeholder)
- Payment is mock UI only (Stripe not integrated yet)

## Design
- **Primary:** #D84E55 (Indian Red) - hsl(357 62% 55%)
- **Secondary:** #FF6B6B (Coral Red) - hsl(0 100% 71%)
- **Accent:** #4ECDC4 (Teal) - hsl(174 57% 55%)
- **Fonts:** Poppins (headings), Inter (body)
- **Style:** Card-based layouts, mobile responsive, redBus/MakeMyTrip inspired

## Project Architecture
- **Frontend:** React + Tailwind CSS + Shadcn UI + Wouter routing
- **Backend:** Express.js (minimal, serving frontend)
- **Database:** PostgreSQL provisioned but no tables yet
- **ORM:** Drizzle

## Shared Components
- `client/src/components/navbar.tsx` - Responsive navbar with mobile hamburger menu, dark mode toggle, back navigation
- `client/src/components/footer.tsx` - Comprehensive footer with links to all pages
- `client/src/components/booking-stepper.tsx` - Progress stepper for booking flow (4 steps)
- `client/src/components/theme-provider.tsx` - Dark mode ThemeProvider with localStorage persistence

## Key Pages
### Customer Flow
- `/` - Homepage with search form (swap cities), popular routes, offers
- `/search?from=X&to=Y&date=Z` - Search results with filters, clear filters, skeleton loading, suggested routes
- `/book/:busId` - Interactive seat selection with cancellation policy, passenger reviews
- `/passenger-details` - Passenger information form with validation (email, phone, name, age)
- `/payment` - Payment page with price breakdown (base fare, GST, service charge, discount)
- `/confirmation` - Booking confirmation with PNR, toast messages for download/track
- `/login` - Login/Signup page (UI-only)
- `/help` - Searchable FAQ with 5 categories
- `/about` - About Us page
- `/contact` - Contact Us with form
- `/track` - Track PNR page
- `/bus-tracking` - Live bus tracking (mock)
- `/cancel` - Cancel booking with refund calculation

### Admin Panel
- `/admin` - Dashboard with stats, charts, export report (CSV)
- `/admin/routes` - Route management (CRUD)
- `/admin/buses` - Bus management with seat layout
- `/admin/bookings` - Booking management with search/filter
- `/admin/operators` - Operator management
- `/admin/offers` - Offers management
- `/admin/settings` - Admin settings

## UI/UX Improvements Implemented
1. Swap Cities button on homepage
2. Progress stepper across booking flow
3. Shared navbar on all pages with back navigation
4. Loading skeleton states on search results
5. Better empty state with suggested routes
6. Form validation on passenger details
7. Dark mode toggle (localStorage persistent)
8. Enhanced footer with comprehensive links
9. Cancellation policy on booking page
10. Clear filters button on search results
11. Toast messages for non-functional buttons
12. Price breakdown with GST on payment page
13. Responsive mobile navbar with hamburger menu
14. Track PNR page
15. Login/Signup pages (UI-only)
16. Live bus tracking page (mock)
17. Reviews/ratings section on bus detail
18. Help/FAQ page with search
19. About Us and Contact Us pages
20. Cancellation flow with refund calculation
21. Admin analytics export (CSV download)

## User Preferences
- Focus on UI first, backend later
- Indian market specific (Rs. currency, Indian cities, UPI payment options)
- redBus-inspired design patterns

## Recent Changes
- Feb 13, 2026: Completed all 22 UI/UX improvements, added routes to App.tsx, ThemeProvider wrapper
- Feb 12, 2026: Created full UI with all customer and admin pages using mock data
