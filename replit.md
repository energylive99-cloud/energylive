# Energy Live - Solar Energy Solutions Platform

## Overview

Energy Live is a web application for a Pakistani solar energy solutions company. The platform serves as a marketing and lead generation website, showcasing the company's products and services in the renewable energy sector. The application features a modern, responsive frontend built with React and a backend API for handling quote requests from potential customers.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React with TypeScript for type safety and component-based development
- Vite as the build tool and development server for fast refresh and optimized builds
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management and data fetching
- Tailwind CSS for utility-first styling with custom design tokens
- shadcn/ui component library built on Radix UI primitives for accessible, customizable components

**Design Decisions:**
- Component-based architecture with reusable UI components in `/client/src/components/ui`
- Page-based routing structure in `/client/src/pages` for main application views
- Custom design system using CSS variables for theming (light/dark mode support)
- Custom fonts (Inter for body text, Space Grotesk for headings) loaded from Google Fonts
- Form validation using React Hook Form with Zod schema validation
- Responsive design with mobile-first approach using Tailwind breakpoints

### Backend Architecture

**Technology Stack:**
- Express.js as the HTTP server framework
- TypeScript for type-safe server-side code
- Drizzle ORM for database interactions with type-safe queries
- PostgreSQL as the primary database (configured for Neon serverless)
- Zod for runtime data validation

**API Structure:**
- RESTful API endpoints under `/api` prefix
- Quote submission endpoint (`POST /api/quotes`) for lead capture
- Quote retrieval endpoint (`GET /api/quotes`) for admin access
- Request/response logging middleware for API monitoring
- JSON body parsing with raw body preservation for webhook support

**Data Layer:**
- In-memory storage implementation (`MemStorage`) for development/testing
- Database-ready schema definitions using Drizzle ORM
- Two main data models: Users (authentication) and Quotes (lead capture)
- UUID-based primary keys for all entities
- Timestamp tracking for quote submissions

### Database Design

**Schema Structure:**
- `users` table: Stores user credentials with username/password authentication
- `quotes` table: Captures customer quote requests with contact information and service interest
- PostgreSQL dialect with support for serverless deployment (Neon)
- Migration files managed in `/migrations` directory

**Data Models:**
- User: id (UUID), username (unique), password
- Quote: id (UUID), firstName, lastName, email, phone, service, message (optional), createdAt (timestamp)

### Development Workflow

**Build Process:**
- Vite handles frontend compilation and bundling
- esbuild bundles the server code for production deployment
- TypeScript compilation checking via `tsc`
- Database schema changes pushed via Drizzle Kit

**Development Server:**
- Vite dev server with HMR (Hot Module Replacement) for frontend
- Express server with TypeScript execution via `tsx` for backend
- Middleware mode integration for seamless development experience
- Replit-specific plugins for enhanced development experience (error overlay, cartographer, dev banner)

## External Dependencies

### Third-Party UI Libraries
- **Radix UI**: Comprehensive set of unstyled, accessible component primitives (accordion, dialog, dropdown, select, toast, etc.)
- **shadcn/ui**: Pre-built component library based on Radix UI with Tailwind styling
- **Lucide React**: Icon library for consistent iconography
- **Embla Carousel**: Carousel/slider functionality
- **cmdk**: Command menu interface component

### Data & State Management
- **TanStack Query**: Server state management, caching, and data synchronization
- **React Hook Form**: Form state management with validation
- **Zod**: Schema validation for both client and server

### Database & ORM
- **Drizzle ORM**: Type-safe ORM for database operations
- **@neondatabase/serverless**: Serverless PostgreSQL driver for Neon
- **drizzle-zod**: Integration between Drizzle schemas and Zod validation

### Styling & Utilities
- **Tailwind CSS**: Utility-first CSS framework
- **class-variance-authority**: Variant-based component styling
- **clsx/tailwind-merge**: Conditional class name composition
- **date-fns**: Date formatting and manipulation

### Development Tools
- **Vite**: Frontend build tool and dev server
- **TypeScript**: Static type checking
- **@replit plugins**: Development enhancement tools (error modal, cartographer, dev banner)

### Session Management
- **connect-pg-simple**: PostgreSQL session store for Express (configured but not actively used in current implementation)

### Contact Integration
- **WhatsApp**: Direct messaging integration via floating action button (`wa.me` link)
- **Email**: Contact form for quote requests with email capture