# Frontend Application

This is a React-based frontend application that connects to a Node.js backend for user authentication.

## Setup

1. Make sure you have Node.js installed on your system
2. Install dependencies:
   ```bash
   npm install
   ```

## Environment Variables

Create a `.env` file in the root directory with the following content:
```
REACT_APP_API_URL=http://localhost:3002
```

## Running the Application

Make sure your backend server is running on the configured port (default: 3002), then start the frontend:

```bash
npm start
```

The application will be available at `http://localhost:3000`

## Features

- User login functionality
- User signup functionality
- Dashboard for authenticated users
- Session management using localStorage
- Responsive design

## Components

- `Login.js` - Login form component
- `Signup.js` - Registration form component
- `Dashboard.js` - User dashboard after authentication
- `api.js` - API utility functions

## API Endpoints Used

- `POST /login` - User login
- `POST /signup` - User registration