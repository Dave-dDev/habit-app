require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const { getGoogleAuthUrl, getGoogleTokens, getGoogleUserInfo } = require('./googleAuth');
const { getSubscriptionActivityFromGmail, analyzeUtilization } = require('./playBilling');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());
app.use(session({
  secret: process.env.SESSION_SECRET || 'subcut-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    sameSite: 'lax',
  },
}));

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'SubCut API is running' });
});

// Google OAuth routes
app.get('/auth/google', (req, res) => {
  const authUrl = getGoogleAuthUrl();
  res.json({ authUrl });
});

app.get('/auth/google/callback', async (req, res) => {
  const { code } = req.query;

  if (!code) {
    return res.status(400).json({ error: 'Authorization code is required' });
  }

  try {
    const tokens = await getGoogleTokens(code);
    const userInfo = await getGoogleUserInfo(tokens.access_token);

    // Store user info in session
    req.session.user = {
      ...userInfo,
      tokens,
    };

    res.redirect(process.env.FRONTEND_URL || 'http://localhost:3000');
  } catch (error) {
    console.error('OAuth callback error:', error);
    res.status(500).json({ error: 'Authentication failed' });
  }
});

app.get('/auth/user', (req, res) => {
  if (req.session.user) {
    res.json({ user: req.session.user });
  } else {
    res.status(401).json({ error: 'Not authenticated' });
  }
});

app.post('/auth/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ error: 'Logout failed' });
    }
    res.json({ message: 'Logged out successfully' });
  });
});

// Subscription routes
app.get('/api/subscriptions', async (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  try {
    const { tokens } = req.session.user;
    const activities = await getSubscriptionActivityFromGmail(tokens.access_token);
    const utilization = analyzeUtilization(activities);

    res.json({
      activities,
      utilization,
      totalActivities: activities.length,
    });
  } catch (error) {
    console.error('Error fetching subscriptions:', error);
    res.status(500).json({ error: 'Failed to fetch subscriptions' });
  }
});

// Utilization analysis routes
app.get('/api/utilization', async (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  try {
    const { tokens } = req.session.user;
    const activities = await getSubscriptionActivityFromGmail(tokens.access_token);
    const utilization = analyzeUtilization(activities);

    // Calculate underutilized subscriptions
    const underutilized = [];
    const threshold = 4; // Less than 4 activities per month considered underutilized

    Object.entries(utilization).forEach(([service, count]) => {
      if (count < threshold) {
        underutilized.push({
          service,
          activityCount: count,
          status: 'underutilized',
          suggestion: 'Consider canceling this subscription',
        });
      }
    });

    res.json({
      utilization,
      underutilized,
      totalServices: Object.keys(utilization).length,
      underutilizedCount: underutilized.length,
    });
  } catch (error) {
    console.error('Error analyzing utilization:', error);
    res.status(500).json({ error: 'Failed to analyze utilization' });
  }
});

app.listen(PORT, () => {
  console.log(`SubCut server running on port ${PORT}`);
});
});
