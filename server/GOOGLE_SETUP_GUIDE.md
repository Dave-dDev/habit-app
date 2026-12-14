# Google Cloud Console Setup Guide

## Step 1: Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click on the project dropdown at the top
3. Click "New Project"
4. Enter a project name (e.g., "SubCut App")
5. Click "Create"

## Step 2: Enable Google Play Billing API

1. In the Google Cloud Console, go to "APIs & Services" > "Library"
2. Search for "Google Play Android Developer API"
3. Click on it and click "Enable"

## Step 3: Configure OAuth Consent Screen

1. Go to "APIs & Services" > "OAuth consent screen"
2. Choose "External" (for production) or "Internal" (for testing)
3. Fill in the required fields:
   - App name: SubCut
   - User support email: your-email@example.com
   - Developer contact email: your-email@example.com
4. Save and continue through the setup (you can skip optional fields for now)
5. Click "Publish App" (you can do this in test mode first)

## Step 4: Create OAuth 2.0 Credentials

1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "OAuth client ID"
3. Choose "Web application"
4. Fill in:
   - Name: SubCut Web Client
   - Authorized redirect URIs:
     - Development: `http://localhost:5000/auth/google/callback`
     - Production: `https://your-backend-domain.com/auth/google/callback`
5. Click "Create"
6. **IMPORTANT:** Copy the Client ID and Client Secret and save them somewhere safe

## Step 5: Add Environment Variables

Add the following to your `.env` file in the `server` directory:

```
GOOGLE_CLIENT_ID=your-client-id-here
GOOGLE_CLIENT_SECRET=your-client-secret-here
GOOGLE_REDIRECT_URI=http://localhost:5000/auth/google/callback
```

## Step 6: Configure Scopes

The application will need the following OAuth scopes:
- `https://www.googleapis.com/auth/androidpublisher`
- `openid`
- `email`
- `profile`

## Step 7: Test OAuth Flow

Once the backend OAuth implementation is complete, you can test by:
1. Navigate to `/auth/google` on your backend
2. Click to authorize with Google
3. Complete the OAuth flow
4. Verify the callback receives the authorization code

## Notes

- Keep your Client Secret private and never commit it to version control
- For production, use HTTPS for redirect URIs
- The Google Play Billing API requires that your app be published on Google Play to access real subscription data
- For testing, you can use a test Google Play account
