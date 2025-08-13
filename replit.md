# MOAQA Recruitment ERP Platform

## Overview

MOAQA is a comprehensive recruitment ERP platform that connects enterprises with top talent through intelligent matching technology. The system features a public-facing website built with React/TypeScript frontend and Express.js backend, offering job portal functionality, resume building tools, and enterprise solutions. The platform is designed for scalability with role-based access control supporting job seekers, enterprises, and administrators.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: shadcn/ui components built on Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with custom design system and CSS variables for theming
- **State Management**: TanStack Query for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Authentication Context**: React Context API for managing user authentication state

### Backend Architecture
- **Runtime**: Node.js with Express.js framework using ESM modules
- **Authentication**: Replit Auth integration with OpenID Connect for secure user sessions
- **Session Management**: Express sessions with PostgreSQL storage using connect-pg-simple
- **API Design**: RESTful endpoints with proper error handling and request logging middleware
- **Database Layer**: Drizzle ORM for type-safe database operations with PostgreSQL

### Database Design
- **ORM**: Drizzle ORM with TypeScript integration and automatic migration support
- **Schema**: Well-structured tables for users, jobs, resumes, products, pricing plans, FAQs, and content pages
- **Session Storage**: Dedicated sessions table for authentication persistence
- **Indexing**: Strategic indexes on session expiration and other frequently queried fields

### Authentication & Authorization
- **Provider**: Replit Auth with OpenID Connect protocol
- **Session Strategy**: Server-side sessions stored in PostgreSQL with configurable TTL
- **Role System**: User roles (job_seeker, enterprise, admin) with route-level protection
- **Security**: HTTP-only cookies, secure session configuration, and CSRF protection

### API Structure
- **Authentication Routes**: `/api/auth/*` for login, logout, and user profile management
- **Jobs API**: `/api/jobs` with filtering, pagination, and search capabilities
- **Resume API**: `/api/resumes` for CRUD operations on user resumes
- **Content Management**: `/api/content/*`, `/api/products`, `/api/pricing`, `/api/faqs` for dynamic content
- **Contact System**: `/api/contact` for handling user inquiries and demo requests

### Development Workflow
- **Build System**: Vite for frontend development with hot module replacement
- **Production Build**: Separate client and server builds with esbuild for server bundling
- **Type Safety**: Shared TypeScript schemas between frontend and backend
- **Code Quality**: ESLint configuration and TypeScript strict mode

## External Dependencies

### Database
- **PostgreSQL**: Primary database with connection pooling via Neon Database serverless driver
- **Environment**: DATABASE_URL environment variable for connection string

### Authentication Service
- **Replit Auth**: Integrated OIDC provider requiring REPL_ID and SESSION_SECRET environment variables
- **Session Store**: PostgreSQL-backed session storage with automatic cleanup

### UI Components
- **Radix UI**: Comprehensive component library for accessible, unstyled components
- **Lucide React**: Icon library for consistent iconography
- **Font Awesome**: Additional icon support via CDN

### Development Tools
- **Replit Integration**: Development banner and cartographer plugin for Replit environment
- **Runtime Error Overlay**: Enhanced error reporting during development

### Styling & Assets
- **Google Fonts**: Inter font family loaded via CDN
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **PostCSS**: CSS processing with autoprefixer support

### Form Handling
- **React Hook Form**: Form state management with validation
- **Hookform Resolvers**: Integration with Zod for schema validation
- **Zod**: Runtime type validation and schema definition

### Utilities
- **Class Variance Authority**: Type-safe utility for conditional CSS classes
- **clsx**: Utility for constructing className strings
- **date-fns**: Date manipulation and formatting library
- **memoizee**: Function memoization for performance optimization