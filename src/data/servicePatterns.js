// Service recognition patterns for detecting subscriptions from bank statements
// Each service has regex patterns to match common transaction descriptions

export const servicePatterns = [
  {
    name: 'Netflix',
    patterns: [/netflix/i, /net flix/i],
    category: 'Entertainment',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://www.netflix.com/YourAccount',
    supportPhone: '1-866-579-7172'
  },
  {
    name: 'Spotify',
    patterns: [/spotify/i],
    category: 'Entertainment',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://www.spotify.com/account/subscription/',
    supportPhone: null
  },
  {
    name: 'Apple Music',
    patterns: [/apple music/i, /itunes/i, /apple\*itunes/i],
    category: 'Entertainment',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://support.apple.com/en-us/HT204084',
    supportPhone: '1-800-275-2273'
  },
  {
    name: 'YouTube Premium',
    patterns: [/youtube premium/i, /google\*youtube/i, /g\.co.youtube/i],
    category: 'Entertainment',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://www.youtube.com/account',
    supportPhone: null
  },
  {
    name: 'Disney+',
    patterns: [/disney\+/i, /disney plus/i, /disneyplus/i],
    category: 'Entertainment',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://www.disneyplus.com/account',
    supportPhone: null
  },
  {
    name: 'Hulu',
    patterns: [/hulu/i],
    category: 'Entertainment',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://www.hulu.com/account',
    supportPhone: '1-888-631-4858'
  },
  {
    name: 'HBO Max',
    patterns: [/hbo max/i, /hbomax/i, /warnermedia/i],
    category: 'Entertainment',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://www.hbomax.com/account',
    supportPhone: null
  },
  {
    name: 'Amazon Prime',
    patterns: [/amazon prime/i, /amazon\*prime/i, /amzn prime/i],
    category: 'Entertainment',
    defaultBillingCycle: 'yearly',
    cancellationUrl: 'https://www.amazon.com/gp/css/account/home.html',
    supportPhone: '1-888-280-4331'
  },
  {
    name: 'Adobe Creative Cloud',
    patterns: [/adobe/i, /creative cloud/i],
    category: 'Productivity',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://account.adobe.com/plans',
    supportPhone: null
  },
  {
    name: 'Microsoft 365',
    patterns: [/microsoft/i, /office 365/i, /microsoft 365/i],
    category: 'Productivity',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://account.microsoft.com/services',
    supportPhone: '1-800-642-7676'
  },
  {
    name: 'Google One',
    patterns: [/google one/i, /google storage/i],
    category: 'Productivity',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://one.google.com/about/plans',
    supportPhone: null
  },
  {
    name: 'Dropbox',
    patterns: [/dropbox/i],
    category: 'Productivity',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://www.dropbox.com/account/plans',
    supportPhone: null
  },
  {
    name: 'Zoom',
    patterns: [/zoom/i],
    category: 'Productivity',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://zoom.us/account/billing',
    supportPhone: '1-888-799-9666'
  },
  {
    name: 'Slack',
    patterns: [/slack/i],
    category: 'Productivity',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://slack.com/account/settings',
    supportPhone: null
  },
  {
    name: 'Notion',
    patterns: [/notion/i],
    category: 'Productivity',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://www.notion.so/my-settings',
    supportPhone: null
  },
  {
    name: 'Fitbit Premium',
    patterns: [/fitbit/i],
    category: 'Fitness',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://www.fitbit.com/settings',
    supportPhone: null
  },
  {
    name: 'Peloton',
    patterns: [/peloton/i],
    category: 'Fitness',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://member.onepeloton.com/settings',
    supportPhone: '1-866-679-9129'
  },
  {
    name: 'Headspace',
    patterns: [/headspace/i],
    category: 'Wellness',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://www.headspace.com/settings',
    supportPhone: null
  },
  {
    name: 'Calm',
    patterns: [/calm/i],
    category: 'Wellness',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://www.calm.com/account',
    supportPhone: null
  },
  {
    name: 'HelloFresh',
    patterns: [/hellofresh/i, /hello fresh/i],
    category: 'Food',
    defaultBillingCycle: 'weekly',
    cancellationUrl: 'https://www.hellofresh.com/menu/plans',
    supportPhone: '1-646-846-3663'
  },
  {
    name: 'Blue Apron',
    patterns: [/blue apron/i, /blueapron/i],
    category: 'Food',
    defaultBillingCycle: 'weekly',
    cancellationUrl: 'https://www.blueapron.com/account',
    supportPhone: '1-888-253-6500'
  },
  {
    name: 'Instacart+',
    patterns: [/instacart/i, /instacart plus/i],
    category: 'Food',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://www.instacart.com/account',
    supportPhone: null
  },
  {
    name: 'The New York Times',
    patterns: [/new york times/i, /nytimes/i],
    category: 'News',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://www.nytimes.com/subscription/cancel',
    supportPhone: '1-800-698-4637'
  },
  {
    name: 'Wall Street Journal',
    patterns: [/wall street journal/i, /wsj/i],
    category: 'News',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://customercenter.wsj.com/cancel',
    supportPhone: '1-800-898-4622'
  },
  {
    name: 'The Washington Post',
    patterns: [/washington post/i],
    category: 'News',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://subscribe.washingtonpost.com/account',
    supportPhone: '1-800-477-4673'
  },
  {
    name: 'Grammarly',
    patterns: [/grammarly/i],
    category: 'Productivity',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://www.grammarly.com/account',
    supportPhone: null
  },
  {
    name: 'ChatGPT Plus',
    patterns: [/openai/i, /chatgpt/i],
    category: 'Productivity',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://chat.openai.com/account',
    supportPhone: null
  },
  {
    name: 'Canva',
    patterns: [/canva/i],
    category: 'Productivity',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://www.canva.com/account/billing',
    supportPhone: null
  },
  {
    name: 'Figma',
    patterns: [/figma/i],
    category: 'Productivity',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://www.figma.com/settings/billing',
    supportPhone: null
  },
  {
    name: 'Cloudflare',
    patterns: [/cloudflare/i],
    category: 'Technology',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://dash.cloudflare.com/billing',
    supportPhone: null
  },
  {
    name: 'GitHub',
    patterns: [/github/i],
    category: 'Technology',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://github.com/settings/billing',
    supportPhone: null
  },
  {
    name: 'NordVPN',
    patterns: [/nordvpn/i, /nord vpn/i],
    category: 'Security',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://nordvpn.com/account',
    supportPhone: null
  },
  {
    name: 'ExpressVPN',
    patterns: [/expressvpn/i, /express vpn/i],
    category: 'Security',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://www.expressvpn.com/account',
    supportPhone: null
  },
  {
    name: '1Password',
    patterns: [/1password/i, /agilebits/i],
    category: 'Security',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://my.1password.com/billing',
    supportPhone: null
  },
  {
    name: 'LastPass',
    patterns: [/lastpass/i],
    category: 'Security',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://lastpass.com/my.php',
    supportPhone: null
  },
  {
    name: 'LinkedIn Premium',
    patterns: [/linkedin/i, /linked in/i],
    category: 'Professional',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://www.linkedin.com/psettings/subscriptions',
    supportPhone: null
  },
  {
    name: 'Skillshare',
    patterns: [/skillshare/i],
    category: 'Education',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://www.skillshare.com/account',
    supportPhone: null
  },
  {
    name: 'Coursera Plus',
    patterns: [/coursera/i],
    category: 'Education',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://www.coursera.org/account/enrollments',
    supportPhone: null
  },
  {
    name: 'Udemy',
    patterns: [/udemy/i],
    category: 'Education',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://www.udemy.com/account/subscription',
    supportPhone: null
  },
  {
    name: 'MasterClass',
    patterns: [/masterclass/i, /master class/i],
    category: 'Education',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://support.masterclass.com',
    supportPhone: null
  },
  {
    name: 'Twitch',
    patterns: [/twitch/i, /twitch.tv/i],
    category: 'Entertainment',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://www.twitch.tv/subscriptions',
    supportPhone: null
  },
  {
    name: 'Discord Nitro',
    patterns: [/discord/i],
    category: 'Entertainment',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://discord.com/settings/subscriptions',
    supportPhone: null
  },
  {
    name: 'PlayStation Plus',
    patterns: [/playstation/i, /sony ps/i],
    category: 'Entertainment',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://www.playstation.com/account/subscriptions',
    supportPhone: '1-800-345-7669'
  },
  {
    name: 'Xbox Game Pass',
    patterns: [/xbox/i, /microsoft xbox/i],
    category: 'Entertainment',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://account.microsoft.com/services',
    supportPhone: '1-800-642-7676'
  },
  {
    name: 'EA Play',
    patterns: [/ea play/i, /electronic arts/i],
    category: 'Entertainment',
    defaultBillingCycle: 'monthly',
    cancellationUrl: 'https://help.ea.com/help/account/how-to-cancel-your-ea-play-membership',
    supportPhone: null
  }
];

// Function to detect service from transaction description
export const detectService = (description) => {
  if (!description) return null;
  
  for (const service of servicePatterns) {
    for (const pattern of service.patterns) {
      if (pattern.test(description)) {
        return service;
      }
    }
  }
  
  return null;
};

// Get all unique categories
export const getCategories = () => {
  const categories = new Set(servicePatterns.map(s => s.category));
  return Array.from(categories).sort();
};
