# Indian Bus Booking Platform

## Overview
A redBus-inspired bus booking website tailored for Indian users with interactive seat selection, complete booking flow, and a comprehensive admin panel. UI-only with mock data and localStorage persistence. Enhanced with 22+ features including authentication, loyalty rewards, multi-language support, and notifications.

## Current State
- Frontend UI fully implemented with mock data and localStorage
- Context-based state management (Auth, Booking, Notification, Language)
- Multi-language support (English/Hindi)
- No backend integration (routes.ts has no endpoints)
- No database tables created yet (schema.ts has only users table placeholder)
- Payment is mock UI only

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
- **State:** React Context + localStorage for Auth, Bookings, Notifications, Language

## Context Providers (client/src/lib/)
- `auth-context.tsx` - AuthProvider: login/signup/logout, user profile, loyalty points, referral codes
- `booking-store.tsx` - BookingStoreProvider: booking management, recent searches (max 5)
- `notification-context.tsx` - NotificationProvider: in-app notifications (5 types: booking, offer, info, loyalty, referral)
- `language-context.tsx` - LanguageProvider: English/Hindi translations with t() function

## Shared Components
- `client/src/components/navbar.tsx` - Responsive navbar with mobile menu, dark mode, language toggle, notifications, user profile
- `client/src/components/footer.tsx` - Comprehensive footer with links to all pages
- `client/src/components/booking-stepper.tsx` - Progress stepper for booking flow (4 steps)
- `client/src/components/theme-provider.tsx` - Dark mode ThemeProvider with localStorage persistence
- `client/src/components/bus-comparison.tsx` - Side-by-side bus comparison modal (max 3 buses)
- `client/src/components/route-map.tsx` - Animated route visualization with boarding/dropping points

## Key Pages
### Customer Flow
- `/` - Homepage with search form (swap cities), popular routes, offers, recent searches, date price hints
- `/search?from=X&to=Y&date=Z` - Search results with filters, compare feature, seat urgency (<=5), dynamic weekend pricing (15% surge)
- `/book/:busId` - Interactive seat selection with route map, waitlist, cancellation policy, reviews
- `/passenger-details` - Passenger information form with validation
- `/payment` - Payment with coupon system (5 codes: FIRST50, WEEKEND, SUMMER25, SAVE100, LOYALTY), loyalty points, mock processing
- `/confirmation` - Booking confirmation with PNR, loyalty points earned
- `/login` - Login/Signup with profile view when authenticated
- `/loyalty` - Loyalty & Rewards dashboard with point history and tiers
- `/referral` - Refer & Earn with unique referral code sharing
- `/help` - Searchable FAQ with 5 categories
- `/about` - About Us page
- `/contact` - Contact Us with form
- `/track` - Track PNR page
- `/bus-tracking` - Live bus tracking (mock)
- `/cancel` - Cancel booking with refund calculation
- `/operator-registration` - Operator registration form

### Admin Panel
- `/admin` - Dashboard with stats, charts, export report (CSV)
- `/admin/routes` - Route management (CRUD)
- `/admin/buses` - Bus management with seat layout
- `/admin/bookings` - Booking management with search/filter
- `/admin/operators` - Operator management
- `/admin/offers` - Offers management
- `/admin/settings` - Admin settings
- `/admin/users` - User management

## Features Implemented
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
15. Login/Signup with auth context
16. Live bus tracking page (mock)
17. Reviews/ratings section on bus detail
18. Help/FAQ page with search
19. About Us and Contact Us pages
20. Cancellation flow with refund calculation
21. Admin analytics export (CSV download)
22. Multi-language support (English/Hindi)
23. In-app notification center with bell icon
24. Bus comparison feature (max 3 buses side-by-side)
25. Route map visualization on booking page
26. Dynamic weekend pricing (15% surge with indicator)
27. Seat urgency indicators (alert when <=5 seats)
28. Recent searches on homepage (localStorage, max 5)
29. Date price hints (weekday/weekend indicator)
30. Coupon validation system (5 predefined codes with rules)
31. Loyalty points system (earn 10pts/Rs.100, redeem for discounts)
32. Referral system with unique codes
33. Waitlist feature with email notification
34. Mock payment processing with loading state
35. Operator registration page

## User Preferences
- Focus on UI first, backend later
- Indian market specific (Rs. currency, Indian cities, UPI payment options)
- redBus-inspired design patterns
- Open source release target

## Recent Changes
- Feb 13, 2026: Added context providers (Auth, Booking, Notification, Language), bus comparison, route map, waitlist, coupon validation, dynamic pricing, seat urgency, recent searches, loyalty integration in payment, multi-language support across pages
- Feb 13, 2026: Completed all 22 UI/UX improvements, added routes to App.tsx, ThemeProvider wrapper
- Feb 12, 2026: Created full UI with all customer and admin pages using mock data
