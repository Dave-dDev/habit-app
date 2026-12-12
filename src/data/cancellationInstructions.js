// Cancellation instructions database for subscription services

export const cancellationInstructions = {
  'Netflix': {
    steps: [
      'Go to netflix.com and sign in to your account',
      'Click on your profile icon in the top right corner',
      'Select Account from the dropdown menu',
      'Under Membership & Billing, click on Cancel Membership',
      'Click on Finish Cancellation to confirm',
      'Your account will remain active until the end of your current billing period'
    ],
    emailTemplate: {
      subject: 'Cancellation of Netflix Subscription',
      body: `Dear Netflix Support,

I would like to cancel my Netflix subscription effective immediately.

Account details:
- Email: [your email]
- Subscription type: [your plan]

Please confirm the cancellation and provide details on when the service will end.

Thank you.`
    },
    notes: 'You can continue watching until your billing period ends. Cancelling does not refund any partial month.'
  },
  'Spotify': {
    steps: [
      'Go to spotify.com and log in to your account',
      'Click on your profile in the top right corner',
      'Select Account from the menu',
      'Under Your plan, click on Change Plan',
      'Scroll down and click on Cancel Premium at the bottom',
      'Follow the prompts to confirm cancellation'
    ],
    emailTemplate: {
      subject: 'Cancellation of Spotify Premium Subscription',
      body: `Dear Spotify Support,

I would like to cancel my Spotify Premium subscription.

Account details:
- Email: [your email]
- Username: [your username]

Please confirm the cancellation and let me know when my account will revert to the free tier.

Thank you.`
    },
    notes: 'Your premium features will continue until the end of your billing period.'
  },
  'Apple Music': {
    steps: [
      'Open the Settings app on your iPhone or iPad',
      'Tap on your name at the top',
      'Tap on Subscriptions',
      'Tap on Apple Music',
      'Tap on Cancel Subscription and confirm'
    ],
    emailTemplate: {
      subject: 'Cancellation of Apple Music Subscription',
      body: `Dear Apple Support,

I would like to cancel my Apple Music subscription.

Account details:
- Apple ID: [your Apple ID]
- Subscription type: [Individual/Family/Student]

Please confirm the cancellation and provide details on the effective date.

Thank you.`
    },
    notes: 'You can also cancel through iTunes on Mac or the Apple Music app on Android.'
  },
  'YouTube Premium': {
    steps: [
      'Go to youtube.com and sign in',
      'Click on your profile picture in the top right',
      'Select Paid memberships from the menu',
      'Click on Manage next to YouTube Premium',
      'Click on Cancel and follow the prompts'
    ],
    emailTemplate: {
      subject: 'Cancellation of YouTube Premium Subscription',
      body: `Dear YouTube Support,

I would like to cancel my YouTube Premium subscription.

Account details:
- Email: [your email]
- Google Account: [your Google account]

Please confirm the cancellation.

Thank you.`
    },
    notes: 'If you have a free trial, you must cancel at least 24 hours before the trial ends to avoid charges.'
  },
  'Disney+': {
    steps: [
      'Go to disneyplus.com and sign in',
      'Click on your profile icon',
      'Select Account from the menu',
      'Under Subscription, click on Cancel Subscription',
      'Follow the prompts to confirm cancellation'
    ],
    emailTemplate: {
      subject: 'Cancellation of Disney+ Subscription',
      body: `Dear Disney+ Support,

I would like to cancel my Disney+ subscription.

Account details:
- Email: [your email]

Please confirm the cancellation and provide the effective date.

Thank you.`
    },
    notes: 'You can continue streaming until the end of your current billing period.'
  },
  'Hulu': {
    steps: [
      'Go to hulu.com and log in',
      'Hover over your name in the top right',
      'Select Account from the dropdown',
      'Under Your Subscription, click on Cancel',
      'Follow the prompts to complete cancellation'
    ],
    emailTemplate: {
      subject: 'Cancellation of Hulu Subscription',
      body: `Dear Hulu Support,

I would like to cancel my Hulu subscription.

Account details:
- Email: [your email]
- Plan: [your plan]

Please confirm the cancellation.

Thank you.`
    },
    notes: 'You will have access until the end of your billing period.'
  },
  'Amazon Prime': {
    steps: [
      'Go to amazon.com and sign in',
      'Hover over Account & Lists in the top right',
      'Select Your Prime Membership from the menu',
      'Click on End Membership on the left side',
      'Follow the prompts to confirm cancellation'
    ],
    emailTemplate: {
      subject: 'Cancellation of Amazon Prime Membership',
      body: `Dear Amazon Customer Service,

I would like to cancel my Amazon Prime membership.

Account details:
- Email: [your email]

Please confirm the cancellation and refund any prorated amount if applicable.

Thank you.`
    },
    notes: 'If you cancel mid-year, you may receive a partial refund depending on your membership terms.'
  },
  'Adobe Creative Cloud': {
    steps: [
      'Go to adobe.com and sign in',
      'Click on your profile in the top right',
      'Select View plans or Manage plan',
      'Click on Cancel plan next to your subscription',
      'Select a reason for cancellation',
      'Click Continue and follow the prompts to confirm'
    ],
    emailTemplate: {
      subject: 'Cancellation of Adobe Creative Cloud Subscription',
      body: `Dear Adobe Support,

I would like to cancel my Adobe Creative Cloud subscription.

Account details:
- Adobe ID: [your Adobe ID]
- Plan: [your plan]

Please confirm the cancellation and provide the effective date.

Thank you.`
    },
    notes: 'If you cancel after 14 days, you may be charged a cancellation fee (early termination fee).'
  },
  'Microsoft 365': {
    steps: [
      'Go to account.microsoft.com and sign in',
      'Select Services & subscriptions from the menu',
      'Find your Microsoft 365 subscription',
      'Click on Manage and then Cancel or Turn off recurring billing',
      'Follow the prompts to confirm'
    ],
    emailTemplate: {
      subject: 'Cancellation of Microsoft 365 Subscription',
      body: `Dear Microsoft Support,

I would like to cancel my Microsoft 365 subscription.

Account details:
- Email: [your email]
- Subscription type: [Personal/Family/Business]

Please confirm the cancellation.

Thank you.`
    },
    notes: 'If you turn off recurring billing, you retain access until your subscription expires.'
  },
  'Fitbit Premium': {
    steps: [
      'Go to fitbit.com and sign in',
      'Click on the gear icon in the top right',
      'Select Settings then Premium',
      'Click on Cancel Premium subscription',
      'Follow the prompts to confirm'
    ],
    emailTemplate: {
      subject: 'Cancellation of Fitbit Premium Subscription',
      body: `Dear Fitbit Support,

I would like to cancel my Fitbit Premium subscription.

Account details:
- Email: [your email]

Please confirm the cancellation.

Thank you.`
    },
    notes: 'Your premium features will continue until the end of your billing period.'
  },
  'Headspace': {
    steps: [
      'Go to headspace.com and sign in',
      'Click on your profile in the top right',
      'Select Account from the menu',
      'Click on Cancel subscription',
      'Follow the prompts to confirm'
    ],
    emailTemplate: {
      subject: 'Cancellation of Headspace Subscription',
      body: `Dear Headspace Support,

I would like to cancel my Headspace subscription.

Account details:
- Email: [your email]

Please confirm the cancellation.

Thank you.`
    },
    notes: 'You will retain access until the end of your billing period.'
  },
  'HelloFresh': {
    steps: [
      'Go to hellofresh.com and sign in',
      'Click on your name in the top right',
      'Select Account Settings then Plan Settings',
      'Scroll to Status and click on Cancel Plan',
      'Select a reason and confirm cancellation'
    ],
    emailTemplate: {
      subject: 'Cancellation of HelloFresh Subscription',
      body: `Dear HelloFresh Support,

I would like to cancel my HelloFresh meal plan subscription.

Account details:
- Email: [your email]

Please confirm the cancellation and stop any upcoming deliveries.

Thank you.`
    },
    notes: 'You must cancel by 11:59 PM PT 5 days before your next scheduled delivery to avoid charges.'
  },
  'The New York Times': {
    steps: [
      'Go to nytimes.com and sign in',
      'Click on your account icon in the top right',
      'Select Account from the menu',
      'Under Subscription, click on Cancel or Pause',
      'Follow the prompts to confirm cancellation'
    ],
    emailTemplate: {
      subject: 'Cancellation of New York Times Subscription',
      body: `Dear New York Times Support,

I would like to cancel my subscription.

Account details:
- Email: [your email]
- Subscription type: [your plan]

Please confirm the cancellation and effective date.

Thank you.`
    },
    notes: 'If you cancel mid-period, you may retain access until the end of your billing cycle.'
  },
  'Grammarly': {
    steps: [
      'Go to grammarly.com and sign in',
      'Click on your account icon in the top right',
      'Select Subscription from the menu',
      'Click on Cancel subscription',
      'Follow the prompts to confirm'
    ],
    emailTemplate: {
      subject: 'Cancellation of Grammarly Premium Subscription',
      body: `Dear Grammarly Support,

I would like to cancel my Grammarly Premium subscription.

Account details:
- Email: [your email]

Please confirm the cancellation.

Thank you.`
    },
    notes: 'You will keep premium features until the end of your billing period.'
  },
  'LinkedIn Premium': {
    steps: [
      'Go to linkedin.com and sign in',
      'Click on the Me icon at the top',
      'Select Access My Premium from the dropdown',
      'Click on Manage Premium account on the right',
      'Select Cancel subscription and follow the prompts'
    ],
    emailTemplate: {
      subject: 'Cancellation of LinkedIn Premium Subscription',
      body: `Dear LinkedIn Support,

I would like to cancel my LinkedIn Premium subscription.

Account details:
- Email: [your email]

Please confirm the cancellation.

Thank you.`
    },
    notes: 'Premium features continue until the end of your billing period.'
  },
  'NordVPN': {
    steps: [
      'Go to nordvpn.com and sign in',
      'Click on My Services or Subscription in the menu',
      'Find your subscription and click on Cancel or Manage',
      'Follow the prompts to cancel'
    ],
    emailTemplate: {
      subject: 'Cancellation of NordVPN Subscription',
      body: `Dear NordVPN Support,

I would like to cancel my NordVPN subscription.

Account details:
- Email: [your email]

Please confirm the cancellation.

Thank you.`
    },
    notes: 'Note the 30-day money-back guarantee if cancelling within the first month.'
  },
  'Discord Nitro': {
    steps: [
      'Open Discord and go to User Settings (gear icon)',
      'Click on Subscription in the left menu',
      'Under Nitro, click on Cancel or Turn off auto-renew',
      'Confirm the cancellation'
    ],
    emailTemplate: {
      subject: 'Cancellation of Discord Nitro Subscription',
      body: `Dear Discord Support,

I would like to cancel my Discord Nitro subscription.

Account details:
- Username: [your username]
- Discord ID: [your Discord ID]

Please confirm the cancellation.

Thank you.`
    },
    notes: 'Nitro benefits continue until the end of your billing period.'
  },
  'PlayStation Plus': {
    steps: [
      'Go to playstation.com and sign in',
      'Go to Account Management then Subscription',
      'Select PlayStation Plus and click on Turn Off Auto-Renew',
      'Follow the prompts to confirm'
    ],
    emailTemplate: {
      subject: 'Cancellation of PlayStation Plus Subscription',
      body: `Dear PlayStation Support,

I would like to cancel my PlayStation Plus subscription.

Account details:
- PSN ID: [your PSN ID]
- Sign-in ID: [your email]

Please confirm the cancellation.

Thank you.`
    },
    notes: 'Your benefits continue until the end of your membership period.'
  },
  'Xbox Game Pass': {
    steps: [
      'Go to account.microsoft.com and sign in',
      'Select Services & subscriptions from the menu',
      'Find Xbox Game Pass and click on Manage',
      'Click on Cancel or Turn off recurring billing',
      'Follow the prompts to confirm'
    ],
    emailTemplate: {
      subject: 'Cancellation of Xbox Game Pass Subscription',
      body: `Dear Xbox Support,

I would like to cancel my Xbox Game Pass subscription.

Account details:
- Email: [your email]
- Gamertag: [your gamertag]

Please confirm the cancellation.

Thank you.`
    },
    notes: 'Game Pass benefits continue until the end of your current subscription period.'
  }
};

// Generic fallback instructions for unknown services
export const genericInstructions = {
  steps: [
    'Log in to the service website or app',
    'Navigate to Account Settings or Subscription/Billing page',
    'Look for Cancel Subscription, Manage Plan, or similar option',
    'Follow the cancellation prompts',
    'If you cannot find the option, contact customer support'
  ],
  emailTemplate: {
    subject: 'Cancellation of Subscription',
    body: `Dear Customer Support,

I would like to cancel my subscription to [Service Name].

Account details:
- Email: [your email]
- Account holder: [your name]

Please confirm the cancellation and provide the effective date.

Thank you.`
  },
  notes: 'Contact customer support if you cannot find cancellation options in the account settings.'
};

// Get instructions for a service
export const getCancellationInstructions = (serviceName) => {
  return cancellationInstructions[serviceName] || genericInstructions;
};
