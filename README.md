# Student CRM Dashboard

A comprehensive CRM system for managing student applications, communications, and progress tracking.

## Features

- User Authentication (Login/Signup)
- Student Profile Management
- Task Management & Progress Tracking
- Communication Logging
- Internal Notes System
- Real-time Status Updates

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend server running on localhost:8000 (see Backend Setup)

## Project Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd crm-dashboard
```

2. Install dependencies:
```bash
npm install
npm install -g concurrently
```

3. Configure environment variables:
Create a `.env` file in the root directory:
```env
VITE_API_URL=http://localhost:8000
```

## Running the Application

1. Development mode:
```bash
npm run dev
```
Access the application at `http://localhost:5173`

2. Build for production:
```bash
npm run build
npm run preview
```

## Project Structure

```
crm-dashboard/
├── src/
│   ├── components/    # Reusable UI components
│   ├── pages/        # Main page components
│   ├── styles/       # CSS styles
│   ├── data/         # Mock data and constants
│   └── App.jsx       # Main application component
├── public/           # Static assets
└── vite.config.js    # Vite configuration
```

## Authentication Setup

The application uses a token-based authentication system:
- Login endpoint: `POST /login`
- Signup endpoint: `POST /signup`
- Tokens are stored in localStorage
- Protected routes require valid authentication

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Backend Requirements

The backend server should implement these endpoints:
- POST /login - User authentication
- POST /signup - User registration

(From the database):
- GET /students - Fetch student data
- POST /students - Create new student
- PUT /students/:id - Update student
- DELETE /students/:id - Delete student

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

