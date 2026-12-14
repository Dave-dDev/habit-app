# SubCut Backend Server

Express.js backend for SubCut subscription management with Google OAuth integration.

## Setup

1. Install dependencies:
```bash
cd server
npm install
```

2. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

3. Follow the `GOOGLE_SETUP_GUIDE.md` to set up Google Cloud Console and get OAuth credentials.

4. Add your credentials to the `.env` file:
```
GOOGLE_CLIENT_ID=your-client-id
GOOGLE_CLIENT_SECRET=your-client-secret
GOOGLE_REDIRECT_URI=http://localhost:5000/auth/google/callback
```

5. Start the server:
```bash
npm start
# or for development with auto-reload
npm run dev
```

## API Endpoints

### Health Check
- `GET /api/health` - Check if server is running

### Authentication
- `GET /auth/google` - Get Google OAuth URL
- `GET /auth/google/callback` - OAuth callback (redirects to frontend)
- `GET /auth/user` - Get current authenticated user
- `POST /auth/logout` - Logout user

### Subscriptions
- `GET /api/subscriptions` - Get subscription activity from Gmail

### Utilization
- `GET /api/utilization` - Get utilization analysis with underutilized subscriptions

## Development

The server runs on port 5000 by default. The frontend should be configured to proxy requests to this server via the `REACT_APP_API_URL` environment variable.

## Deployment

This backend is designed to be deployed on Vercel alongside the frontend. See the root `vercel.json` for deployment configuration.
