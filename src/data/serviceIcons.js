import {
  Brain,
  Palette,
  HelpCircle,
  Gamepad2,
} from 'lucide-react';

// Service icon mapping with Simple Icons CDN URLs and fallback Lucide icons
export const SERVICE_ICONS = {
  // Streaming
  'Netflix': { url: 'https://cdn.simpleicons.org/netflix', color: '#E50914' },
  'Disney+': { url: 'https://cdn.simpleicons.org/disneyplus', color: '#113CCF' },
  'HBO Max': { url: 'https://cdn.simpleicons.org/hbomax', color: '#A30A2E' },
  'Hulu': { url: 'https://cdn.simpleicons.org/hulu', color: '#1CE783' },
  'YouTube Premium': { url: 'https://cdn.simpleicons.org/youtube', color: '#FF0000' },
  'Amazon Prime Video': { url: 'https://cdn.simpleicons.org/amazon', color: '#00A8E1' },
  'Apple TV+': { url: 'https://cdn.simpleicons.org/appletv', color: '#000000' },
  'Paramount+': { url: 'https://cdn.simpleicons.org/paramountplus', color: '#0064FF' },
  'Peacock': { url: 'https://cdn.simpleicons.org/peacock', color: '#Fccc00' },

  // Music
  'Spotify': { url: 'https://cdn.simpleicons.org/spotify', color: '#1DB954' },
  'Apple Music': { url: 'https://cdn.simpleicons.org/applemusic', color: '#FA243C' },
  'YouTube Music': { url: 'https://cdn.simpleicons.org/youtube', color: '#FF0000' },
  'Tidal': { url: 'https://cdn.simpleicons.org/tidal', color: '#000000' },
  'Pandora': { url: 'https://cdn.simpleicons.org/pandora', color: '#005EB8' },
  'SoundCloud': { url: 'https://cdn.simpleicons.org/soundcloud', color: '#FF5500' },

  // Productivity
  'Microsoft 365': { url: 'https://cdn.simpleicons.org/microsoftoffice', color: '#0078D4' },
  'Google Workspace': { url: 'https://cdn.simpleicons.org/google', color: '#4285F4' },
  'Notion': { url: 'https://cdn.simpleicons.org/notion', color: '#000000' },
  'Evernote': { url: 'https://cdn.simpleicons.org/evernote', color: '#00A82D' },
  'Obsidian': { url: 'https://cdn.simpleicons.org/obsidian', color: '#7C3AED' },
  'Roam Research': { icon: Brain, color: '#E6A63E' }, // Fallback - no Simple Icon
  'Todoist': { url: 'https://cdn.simpleicons.org/todoist', color: '#E34D23' },
  'Asana': { url: 'https://cdn.simpleicons.org/asana', color: '#27334D' },

  // Design
  'Adobe Creative Cloud': { url: 'https://cdn.simpleicons.org/adobe', color: '#FF0000' },
  'Figma': { url: 'https://cdn.simpleicons.org/figma', color: '#F24E1E' },
  'Sketch': { url: 'https://cdn.simpleicons.org/sketch', color: '#F7B500' },
  'Canva': { url: 'https://cdn.simpleicons.org/canva', color: '#00C4CC' },
  'Affinity': { icon: Palette, color: '#1B76FF' }, // Fallback - no Simple Icon
  'Procreate': { icon: Palette, color: '#C44D56' }, // Fallback - no Simple Icon

  // Development
  'GitHub': { url: 'https://cdn.simpleicons.org/github', color: '#181717' },
  'GitLab': { url: 'https://cdn.simpleicons.org/gitlab', color: '#FC6D26' },
  'Vercel': { url: 'https://cdn.simpleicons.org/vercel', color: '#000000' },
  'Netlify': { url: 'https://cdn.simpleicons.org/netlify', color: '#00C7B7' },
  'Heroku': { url: 'https://cdn.simpleicons.org/heroku', color: '#430098' },

  // Communication
  'Slack': { url: 'https://cdn.simpleicons.org/slack', color: '#4A154B' },
  'Discord': { url: 'https://cdn.simpleicons.org/discord', color: '#5865F2' },
  'Microsoft Teams': { url: 'https://cdn.simpleicons.org/microsoftteams', color: '#6264A7' },
  'Zoom': { url: 'https://cdn.simpleicons.org/zoom', color: '#2D8CFF' },
  'Telegram': { url: 'https://cdn.simpleicons.org/telegram', color: '#0088CC' },

  // Storage
  'Dropbox': { url: 'https://cdn.simpleicons.org/dropbox', color: '#0061FF' },
  'Google Drive': { url: 'https://cdn.simpleicons.org/googledrive', color: '#1FA463' },
  'OneDrive': { url: 'https://cdn.simpleicons.org/onedrive', color: '#0078D4' },
  'iCloud': { url: 'https://cdn.simpleicons.org/icloud', color: '#007AFF' },
  'Box': { url: 'https://cdn.simpleicons.org/box', color: '#0061D4' },

  // Fitness
  'Fitbit': { url: 'https://cdn.simpleicons.org/fitbit', color: '#00B0B9' },
  'Peloton': { url: 'https://cdn.simpleicons.org/peloton', color: '#181818' },
  'Strava': { url: 'https://cdn.simpleicons.org/strava', color: '#FC4C02' },
  'MyFitnessPal': { url: 'https://cdn.simpleicons.org/myfitnesspal', color: '#0066CC' },
  'Headspace': { url: 'https://cdn.simpleicons.org/headspace', color: '#F47D31' },
  'Calm': { url: 'https://cdn.simpleicons.org/calm', color: '#8B7355' },

  // Learning
  'MasterClass': { url: 'https://cdn.simpleicons.org/masterclass', color: '#F54E42' },
  'Coursera': { url: 'https://cdn.simpleicons.org/coursera', color: '#0056D2' },
  'Udemy': { url: 'https://cdn.simpleicons.org/udemy', color: '#A435F0' },
  'Skillshare': { url: 'https://cdn.simpleicons.org/skillshare', color: '#FF3366' },
  'Duolingo': { url: 'https://cdn.simpleicons.org/duolingo', color: '#58CC02' },
  'Pluralsight': { url: 'https://cdn.simpleicons.org/pluralsight', color: '#F15B29' },

  // Security
  '1Password': { url: 'https://cdn.simpleicons.org/1password', color: '#05A5E6' },
  'LastPass': { url: 'https://cdn.simpleicons.org/lastpass', color: '#D32D27' },
  'NordVPN': { url: 'https://cdn.simpleicons.org/nordvpn', color: '#4687FF' },
  'ExpressVPN': { url: 'https://cdn.simpleicons.org/expressvpn', color: '#FF9900' },
  'Bitwarden': { url: 'https://cdn.simpleicons.org/bitwarden', color: '#175DDC' },

  // Gaming
  'PlayStation Plus': { url: 'https://cdn.simpleicons.org/playstation', color: '#003791' },
  'Xbox Game Pass': { url: 'https://cdn.simpleicons.org/xbox', color: '#107C10' },
  'Nintendo Switch Online': { icon: Gamepad2, color: '#E60012' }, // Fallback - no Simple Icon
  'Discord Nitro': { url: 'https://cdn.simpleicons.org/discord', color: '#5865F2' },
  'Steam': { url: 'https://cdn.simpleicons.org/steam', color: '#171A21' },

  // Social
  'LinkedIn Premium': { url: 'https://cdn.simpleicons.org/linkedin', color: '#0077B5' },
  'Twitter Blue': { url: 'https://cdn.simpleicons.org/x', color: '#1DA1F2' },
  'Pinterest Premium': { url: 'https://cdn.simpleicons.org/pinterest', color: '#E60023' },

  // Email
  'ProtonMail': { url: 'https://cdn.simpleicons.org/proton', color: '#6D4AFF' },
  'Fastmail': { url: 'https://cdn.simpleicons.org/fastmail', color: '#6800EC' },

  // VPN/Privacy
  'Surfshark': { url: 'https://cdn.simpleicons.org/surfshark', color: '#2B6BBD' },
  'CyberGhost': { url: 'https://cdn.simpleicons.org/cyberghost', color: '#F90101' },
  'IPVanish': { url: 'https://cdn.simpleicons.org/ipvanish', color: '#FFCC00' },

  // Other
  'ChatGPT Plus': { url: 'https://cdn.simpleicons.org/openai', color: '#10A37F' },
  'Grammarly': { url: 'https://cdn.simpleicons.org/grammarly', color: '#15C391' },
  'HelloFresh': { url: 'https://cdn.simpleicons.org/hellofresh', color: '#F57F20' },
  'Blue Apron': { url: 'https://cdn.simpleicons.org/blueapron', color: '#2E3192' },
  'Instacart+': { url: 'https://cdn.simpleicons.org/instacart', color: '#43B02A' },
  'Amazon Prime': { url: 'https://cdn.simpleicons.org/amazon', color: '#FF9900' },
  'Walmart+': { url: 'https://cdn.simpleicons.org/walmart', color: '#0071DC' },
  'Instacart': { url: 'https://cdn.simpleicons.org/instacart', color: '#43B02A' },
  'The New York Times': { url: 'https://cdn.simpleicons.org/nytimes', color: '#111111' },
  'Wall Street Journal': { url: 'https://cdn.simpleicons.org/wsj', color: '#0674F4' },
};

// Get icon for a service, with fallback
export const getServiceIcon = (serviceName) => {
  return SERVICE_ICONS[serviceName] || { icon: HelpCircle, color: '#6f6894' };
};
