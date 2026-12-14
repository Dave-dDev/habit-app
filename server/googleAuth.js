const { OAuth2Client } = require('google-auth-library');

const oauth2Client = new OAuth2Client(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  process.env.GOOGLE_REDIRECT_URI
);

// Generate the Google OAuth URL
function getGoogleAuthUrl() {
  const scopes = [
    'https://www.googleapis.com/auth/androidpublisher',
    'openid',
    'email',
    'profile',
  ];

  return oauth2Client.generateAuthUrl({
    access_type: 'offline',
    scope: scopes,
    prompt: 'consent',
  });
}

// Exchange authorization code for tokens
async function getGoogleTokens(code) {
  try {
    const { tokens } = await oauth2Client.getToken(code);
    return tokens;
  } catch (error) {
    console.error('Error exchanging code for tokens:', error);
    throw error;
  }
}

// Get user info from Google
async function getGoogleUserInfo(accessToken) {
  const { OAuth2Client } = require('google-auth-library');
  const client = new OAuth2Client();
  client.setCredentials({ access_token: accessToken });

  const { google } = require('googleapis');
  const oauth2 = google.oauth2('v2');

  try {
    const response = await oauth2.userinfo.get({ auth: client });
    return response.data;
  } catch (error) {
    console.error('Error fetching user info:', error);
    throw error;
  }
}

module.exports = {
  getGoogleAuthUrl,
  getGoogleTokens,
  getGoogleUserInfo,
};
