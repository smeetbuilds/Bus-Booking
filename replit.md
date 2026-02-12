# Indian Bus Booking Platform

## Overview
A redBus-inspired bus booking website tailored for Indian users with interactive seat selection, complete booking flow, and a comprehensive admin panel. Currently UI-only with mock data.

## Current State
- Frontend UI fully implemented with mock data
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

## Key Pages
### Customer Flow
- `/` - Homepage with search form, popular routes, offers
- `/search?from=X&to=Y&date=Z` - Search results with filters
- `/book/:busId` - Interactive seat selection (upper/lower deck)
- `/passenger-details` - Passenger information form
- `/payment` - Mock payment page (Card/UPI/NetBanking/Wallet)
- `/confirmation` - Booking confirmation with PNR

### Admin Panel
- `/admin` - Dashboard with stats
- `/admin/routes` - Route management (CRUD)
- `/admin/buses` - Bus management with seat layout
- `/admin/bookings` - Booking management with search/filter

## User Preferences
- Focus on UI first, backend later
- Indian market specific (Rs. currency, Indian cities, UPI payment options)
- redBus-inspired design patterns

## Recent Changes
- Feb 12, 2026: Created full UI with all customer and admin pages using mock data
