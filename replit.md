# Job Application Tracker

## Overview

A full-stack job application tracking system that allows multiple users to log and visualize their job applications using a unique tally mark interface. The application displays job applications in a distinctive visual format with tally marks grouped in sets of five, providing an intuitive way to track application counts and view detailed information on hover.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 19 with TypeScript for type safety and modern React features
- **Build Tool**: Vite for fast development and optimized builds
- **Styling**: Pure CSS with modular component-based stylesheets
- **State Management**: React hooks (useState) for local state management
- **Code Quality**: ESLint with TypeScript-specific rules and React best practices

The frontend uses a custom hook pattern (`useApplications`) to manage application state and provides a clean separation between UI components and business logic. The application features a responsive two-column layout for comparing multiple users' progress.

### Backend Architecture
- **Framework**: FastAPI (Python) for high-performance API development
- **CORS Configuration**: Configured to allow frontend connections from development servers
- **API Design**: RESTful endpoints with health check functionality
- **Server Setup**: Configured for both localhost and container environments

The backend currently provides basic API infrastructure with room for expansion to include database integration and user management features.

### Component Structure
- **Modal System**: Reusable modal component for adding new job applications
- **Tally Visualization**: Custom component that renders application counts as traditional tally marks
- **Form Management**: Controlled form components with validation
- **Interactive Elements**: Hover effects and tooltips for detailed application information

### Data Model
- **Users**: Simple user entities with ID and name
- **Applications**: Job application records with date, company, position, and user association
- **State Management**: Centralized state with mock data for development

## External Dependencies

### Frontend Dependencies
- **React & React DOM**: Core framework for component-based UI
- **TypeScript**: Static type checking and enhanced developer experience
- **Vite**: Modern build tool with hot module replacement
- **ESLint**: Code linting with React and TypeScript configurations

### Backend Dependencies
- **FastAPI**: Modern Python web framework for building APIs
- **CORS Middleware**: Cross-origin resource sharing for frontend-backend communication

### Development Tools
- **TypeScript Compiler**: Type checking and compilation
- **ESLint Plugins**: React hooks, React refresh, and TypeScript-specific rules
- **Vite Plugins**: React integration and development server features

The application is currently using mock data for development and testing, with the architecture designed to easily integrate with a database system when needed.