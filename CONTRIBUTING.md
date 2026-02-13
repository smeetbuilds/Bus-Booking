# Contributing to BusBooking

Thank you for your interest in contributing to BusBooking! This document provides guidelines and steps for contributing.

## Table of Contents

- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [How to Contribute](#how-to-contribute)
- [Pull Request Process](#pull-request-process)
- [Code Style](#code-style)
- [Reporting Bugs](#reporting-bugs)
- [Suggesting Features](#suggesting-features)

## Getting Started

1. Fork the repository on GitHub
2. Clone your fork locally:
   ```bash
   git clone https://github.com/your-username/busbooking.git
   cd busbooking
   ```
3. Add the upstream remote:
   ```bash
   git remote add upstream https://github.com/original-owner/busbooking.git
   ```
4. Create a new branch for your work:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy the environment template:
   ```bash
   cp .env.example .env
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. The app will be available at `http://localhost:5000`

## How to Contribute

### Areas Where Help is Needed

- **Backend API**: Implementing Express.js endpoints for routes, buses, bookings
- **Database**: Setting up Drizzle ORM schemas and migrations
- **Authentication**: User login/signup flow
- **Payment Integration**: Razorpay or Stripe integration
- **Testing**: Unit tests and end-to-end tests
- **Documentation**: Improving docs, adding JSDoc comments
- **Accessibility**: Improving a11y across all pages
- **Internationalization**: Adding multi-language support
- **Bug Fixes**: Check the Issues tab for reported bugs

### Types of Contributions

- **Bug fixes**: Fix issues and submit a PR
- **Features**: Implement new features from the roadmap
- **Documentation**: Improve README, add code comments, write guides
- **Design**: Improve UI/UX, add animations, fix responsive issues
- **Performance**: Optimize rendering, reduce bundle size

## Pull Request Process

1. Update your branch with the latest changes from upstream:
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. Make sure your code follows the project's code style (see below).

3. Run type checking before submitting:
   ```bash
   npm run check
   ```

4. Write a clear PR description that includes:
   - What changes you made and why
   - Screenshots for UI changes
   - Steps to test your changes
   - Any related issue numbers

5. Submit the PR against the `main` branch.

6. A maintainer will review your PR. Please be responsive to feedback.

## Code Style

### TypeScript

- Use TypeScript for all new code
- Enable strict mode (already configured in `tsconfig.json`)
- Use proper types instead of `any`
- Export interfaces and types from `shared/schema.ts` for shared data models

### React

- Use functional components with hooks
- Use Shadcn UI components from `client/src/components/ui/` instead of custom implementations
- Use `wouter` for client-side routing
- Use TanStack React Query for data fetching
- Add `data-testid` attributes to interactive and meaningful display elements

### Naming Conventions

- **Files**: kebab-case (`routes-management.tsx`, `mock-data.ts`)
- **Components**: PascalCase (`AdminLayout`, `SearchResults`)
- **Functions/Variables**: camelCase (`handleSave`, `routeList`)
- **Constants**: camelCase or UPPER_SNAKE_CASE for true constants
- **CSS Classes**: Use Tailwind utility classes

### Project Conventions

- Keep pages in `client/src/pages/`
- Keep shared UI components in `client/src/components/ui/`
- Keep data models and validation schemas in `shared/schema.ts`
- Keep API routes in `server/routes.ts`
- Use the storage interface in `server/storage.ts` for data access
- Prefix all API routes with `/api`

### Styling

- Use Tailwind CSS utility classes
- Follow the existing color theme (see Design System in README)
- Ensure responsive design works on mobile (320px+) and desktop
- Use Lucide React for icons, `react-icons/si` for brand logos

## Reporting Bugs

When reporting bugs, please include:

1. **Description**: A clear description of the bug
2. **Steps to Reproduce**: Step-by-step instructions to reproduce the issue
3. **Expected Behavior**: What you expected to happen
4. **Actual Behavior**: What actually happened
5. **Screenshots**: If applicable, add screenshots
6. **Environment**: Browser, OS, Node.js version

Use the GitHub Issues tab and select the "Bug Report" template if available.

## Suggesting Features

Feature suggestions are welcome! When suggesting a feature:

1. Check existing issues to avoid duplicates
2. Describe the feature and its use case clearly
3. Explain how it benefits Indian bus travelers or operators
4. If possible, include mockups or wireframes

Use the GitHub Issues tab and select the "Feature Request" template if available.

## Code of Conduct

Please read and follow our [Code of Conduct](CODE_OF_CONDUCT.md).

---

Thank you for helping make BusBooking better!
