# BusBooking - Indian Bus Ticket Booking Platform

A full-featured bus booking web application tailored for the Indian market, inspired by [redBus](https://www.redbus.in/) and [MakeMyTrip](https://www.makemytrip.com/). Built with React, Express.js, and PostgreSQL.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Pages and Routes](#pages-and-routes)
- [Design System](#design-system)
- [Current Status](#current-status)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)

## Features

### Customer-Facing

- **Home Page** - Search form with from/to city selection, popular routes, promotional offers, and trust indicators
- **Search Results** - Filter and sort buses by price, departure time, bus type, and amenities
- **Seat Selection** - Interactive upper/lower deck seat layouts with color-coded availability (available, booked, selected)
- **Passenger Details** - Multi-passenger form with seat assignment
- **Payment** - Multiple payment method UI (Credit/Debit Card, UPI, Net Banking, Wallet)
- **Booking Confirmation** - PNR-based confirmation with trip summary

### Admin Panel

- **Dashboard** - Analytics with revenue trends, booking distribution charts, and KPIs (powered by Recharts)
- **Routes Management** - Full CRUD with boarding and dropping points (name, time, address)
- **Buses Management** - Bus fleet management with seat layout configuration
- **Bookings Management** - Search, filter, and manage bookings with status tracking
- **Operators Management** - Bus operator onboarding and management
- **Offers Management** - Coupon and discount management with usage tracking
- **Settings** - Company info, booking configuration, and notification preferences

### Indian Market-Specific

- INR (Rs.) currency formatting throughout
- Indian city names and realistic bus routes (Mumbai-Pune, Delhi-Jaipur, etc.)
- UPI payment option alongside cards and net banking
- Boarding/dropping point system matching Indian bus travel patterns
- Operator-centric model (VRL Travels, SRS Travels, Orange Travels, etc.)

## Tech Stack

| Layer        | Technology                                   |
| ------------ | -------------------------------------------- |
| Frontend     | React 18, TypeScript, Vite                   |
| Styling      | Tailwind CSS 3, Shadcn UI, Lucide Icons      |
| Routing      | Wouter                                       |
| State/Data   | TanStack React Query                         |
| Charts       | Recharts                                     |
| Backend      | Express.js 5, TypeScript                     |
| Database     | PostgreSQL (via Drizzle ORM)                 |
| Validation   | Zod, Drizzle-Zod                             |
| Build        | Vite (frontend), esbuild (backend)           |

## Project Structure

```
busbooking/
├── client/                     # Frontend application
│   ├── public/                 # Static assets (favicon)
│   ├── src/
│   │   ├── components/
│   │   │   └── ui/             # Shadcn UI components (Button, Card, Dialog, etc.)
│   │   ├── hooks/              # Custom React hooks (useToast, useMobile)
│   │   ├── lib/
│   │   │   ├── mock-data.ts    # Mock data (routes, buses, bookings, operators, offers)
│   │   │   ├── queryClient.ts  # TanStack Query configuration
│   │   │   └── utils.ts        # Utility functions (cn helper)
│   │   ├── pages/
│   │   │   ├── admin/          # Admin panel pages
│   │   │   │   ├── admin-layout.tsx
│   │   │   │   ├── dashboard.tsx
│   │   │   │   ├── routes-management.tsx
│   │   │   │   ├── buses-management.tsx
│   │   │   │   ├── bookings-management.tsx
│   │   │   │   ├── operators-management.tsx
│   │   │   │   ├── offers-management.tsx
│   │   │   │   └── settings.tsx
│   │   │   ├── home.tsx
│   │   │   ├── search-results.tsx
│   │   │   ├── book.tsx
│   │   │   ├── passenger-details.tsx
│   │   │   ├── payment.tsx
│   │   │   ├── confirmation.tsx
│   │   │   └── not-found.tsx
│   │   ├── App.tsx             # Root component with routing
│   │   ├── index.css           # Global styles and theme variables
│   │   └── main.tsx            # React entry point
│   └── index.html              # HTML template
├── server/                     # Backend application
│   ├── db.ts                   # Database connection (PostgreSQL via Drizzle)
│   ├── index.ts                # Server entry point
│   ├── routes.ts               # API route definitions
│   ├── storage.ts              # Storage interface for data access
│   ├── static.ts               # Static file serving (production)
│   └── vite.ts                 # Vite dev server integration
├── shared/                     # Shared code between client and server
│   └── schema.ts               # Drizzle ORM schema and Zod validation
├── script/
│   └── build.ts                # Production build script
├── .env.example                # Environment variable template
├── drizzle.config.ts           # Drizzle ORM configuration
├── tailwind.config.ts          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript configuration
├── vite.config.ts              # Vite bundler configuration
├── postcss.config.js           # PostCSS configuration
├── package.json                # Dependencies and scripts
├── CONTRIBUTING.md             # Contribution guidelines
├── CODE_OF_CONDUCT.md          # Code of conduct
└── LICENSE                     # MIT License
```

## Getting Started

### Prerequisites

- **Node.js** >= 18
- **npm** >= 9
- **PostgreSQL** >= 14 (optional for current UI-only state)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/busbooking.git
   cd busbooking
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up environment variables:

   ```bash
   cp .env.example .env
   ```

   Edit `.env` and fill in the required values (see [Environment Variables](#environment-variables)).

4. (Optional) Set up the database:

   ```bash
   npm run db:push
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open your browser and navigate to `http://localhost:5000`.

## Environment Variables

| Variable        | Required | Description                              |
| --------------- | -------- | ---------------------------------------- |
| `DATABASE_URL`  | Yes      | PostgreSQL connection string             |
| `SESSION_SECRET` | Yes     | Secret key for session management        |
| `NODE_ENV`      | No       | `development` or `production` (default: `development`) |

See `.env.example` for a template.

## Available Scripts

| Command          | Description                              |
| ---------------- | ---------------------------------------- |
| `npm run dev`    | Start development server (frontend + backend on port 5000) |
| `npm run build`  | Build for production                     |
| `npm start`      | Start production server                  |
| `npm run check`  | Run TypeScript type checking             |
| `npm run db:push`| Push Drizzle schema to the database      |

## Pages and Routes

### Customer Pages

| Route                | Page                 | Description                         |
| -------------------- | -------------------- | ----------------------------------- |
| `/`                  | Home                 | Search form, popular routes, offers |
| `/search?from=X&to=Y&date=Z` | Search Results | Bus listing with filters and sorting |
| `/book/:busId`       | Seat Selection       | Interactive upper/lower deck seat map |
| `/passenger-details` | Passenger Details    | Passenger information form          |
| `/payment`           | Payment              | Payment method selection (mock)     |
| `/confirmation`      | Confirmation         | Booking confirmation with PNR       |

### Admin Pages

| Route               | Page                  | Description                          |
| -------------------- | -------------------- | ------------------------------------ |
| `/admin`             | Dashboard            | Analytics, KPIs, recent bookings     |
| `/admin/routes`      | Routes Management    | CRUD routes with boarding/dropping points |
| `/admin/buses`       | Buses Management     | Fleet management, seat layout config |
| `/admin/bookings`    | Bookings Management  | Search, filter, manage bookings      |
| `/admin/operators`   | Operators Management | Operator onboarding and management   |
| `/admin/offers`      | Offers Management    | Coupon/discount management           |
| `/admin/settings`    | Settings             | Platform configuration               |

## Design System

### Colors

| Name       | Value     | HSL              | Usage                    |
| ---------- | --------- | ---------------- | ------------------------ |
| Primary    | `#D84E55` | `357 62% 55%`    | Buttons, CTAs, branding  |
| Secondary  | `#FF6B6B` | `0 100% 71%`     | Highlights, hover states |
| Accent     | `#4ECDC4` | `174 57% 55%`    | Icons, badges, links     |

### Typography

- **Headings**: Poppins (Google Fonts)
- **Body**: Inter (Google Fonts)

### Components

Built on [Shadcn UI](https://ui.shadcn.com/) with customized theming. All interactive elements include `data-testid` attributes for testing.

## Current Status

This project is currently **UI-only with mock data**. The frontend is fully functional with all customer and admin pages implemented.

### What Works

- Complete customer booking flow (search, select seats, enter details, mock payment, confirmation)
- Full admin panel with 7 management sections
- Interactive seat selection with upper/lower deck support
- Responsive design across desktop and mobile
- Charts and analytics on admin dashboard

### What's Planned

- Backend API integration (Express.js routes)
- Database persistence (PostgreSQL via Drizzle ORM)
- User authentication and authorization
- Real payment gateway integration
- Email notifications for booking confirmations

## Roadmap

- [x] Customer booking flow UI
- [x] Interactive seat selection (upper/lower deck)
- [x] Admin dashboard with analytics
- [x] Routes management with boarding/dropping points
- [x] Buses, bookings, operators, offers management
- [x] Admin settings page
- [ ] Backend API endpoints
- [ ] Database schema and migrations
- [ ] User authentication (login/signup)
- [ ] Payment gateway integration (Razorpay/Stripe)
- [ ] Email/SMS notifications
- [ ] Real-time seat availability
- [ ] Mobile app (React Native)

## Contributing

Contributions are welcome. Please read the [Contributing Guidelines](CONTRIBUTING.md) and [Code of Conduct](CODE_OF_CONDUCT.md) before submitting a pull request.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

Built with care for the Indian bus travel community.
