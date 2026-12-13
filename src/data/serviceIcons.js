import {
  Play,
  Music,
  Film,
  Tv,
  Clapperboard,
  Headphones,
  Zap,
  Palette,
  Type,
  Layers,
  Layout,
  PenTool,
  Image,
  FileText,
  MessageSquare,
  Video,
  Users,
  Server,
  Shield,
  BookOpen,
  GraduationCap,
  Brain,
  Sparkles,
  Lock,
  Gamepad2,
  Heart,
  Utensils,
  Dumbbell,
  HelpCircle,
} from 'lucide-react';

// Service icon mapping with brand colors and Lucide icons
export const SERVICE_ICONS = {
  // Streaming
  'Netflix': { icon: Play, color: '#E50914' },
  'Disney+': { icon: Tv, color: '#113CCF' },
  'HBO Max': { icon: Clapperboard, color: '#A30A2E' },
  'Hulu': { icon: Film, color: '#1CE783' },
  'YouTube Premium': { icon: Video, color: '#FF0000' },
  'Amazon Prime Video': { icon: Play, color: '#00A8E1' },
  'Apple TV+': { icon: Tv, color: '#000000' },
  'Paramount+': { icon: Film, color: '#0064FF' },
  'Peacock': { icon: Tv, color: '#Fccc00' },

  // Music
  'Spotify': { icon: Music, color: '#1DB954' },
  'Apple Music': { icon: Headphones, color: '#FA243C' },
  'YouTube Music': { icon: Music, color: '#FF0000' },
  'Tidal': { icon: Headphones, color: '#000000' },
  'Pandora': { icon: Music, color: '#005EB8' },
  'SoundCloud': { icon: Headphones, color: '#FF5500' },

  // Productivity
  'Microsoft 365': { icon: Layout, color: '#0078D4' },
  'Google Workspace': { icon: FileText, color: '#4285F4' },
  'Notion': { icon: Type, color: '#000000' },
  'Evernote': { icon: FileText, color: '#00A82D' },
  'Obsidian': { icon: Sparkles, color: '#7C3AED' },
  'Roam Research': { icon: Brain, color: '#E6A63E' },
  'Todoist': { icon: Layers, color: '#E34D23' },
  'Asana': { icon: Layout, color: '#27334D' },

  // Design
  'Adobe Creative Cloud': { icon: Palette, color: '#FF0000' },
  'Figma': { icon: PenTool, color: '#F24E1E' },
  'Sketch': { icon: PenTool, color: '#F7B500' },
  'Canva': { icon: Image, color: '#00C4CC' },
  'Affinity': { icon: Palette, color: '#1B76FF' },
  'Procreate': { icon: Palette, color: '#C44D56' },

  // Development
  'GitHub': { icon: Layout, color: '#181717' },
  'GitLab': { icon: Layers, color: '#FC6D26' },
  'Vercel': { icon: Zap, color: '#000000' },
  'Netlify': { icon: Server, color: '#00C7B7' },
  'Heroku': { icon: Server, color: '#430098' },

  // Communication
  'Slack': { icon: MessageSquare, color: '#4A154B' },
  'Discord': { icon: MessageSquare, color: '#5865F2' },
  'Microsoft Teams': { icon: Users, color: '#6264A7' },
  'Zoom': { icon: Video, color: '#2D8CFF' },
  'Telegram': { icon: MessageSquare, color: '#0088CC' },

  // Storage
  'Dropbox': { icon: Layers, color: '#0061FF' },
  'Google Drive': { icon: Server, color: '#1FA463' },
  'OneDrive': { icon: Server, color: '#0078D4' },
  'iCloud': { icon: Server, color: '#007AFF' },
  'Box': { icon: Layers, color: '#0061D4' },

  // Fitness
  'Fitbit': { icon: Heart, color: '#00B0B9' },
  'Peloton': { icon: Dumbbell, color: '#181818' },
  'Strava': { icon: Dumbbell, color: '#FC4C02' },
  'MyFitnessPal': { icon: Utensils, color: '#0066CC' },
  'Headspace': { icon: Sparkles, color: '#F47D31' },
  'Calm': { icon: Sparkles, color: '#8B7355' },

  // Learning
  'MasterClass': { icon: GraduationCap, color: '#F54E42' },
  'Coursera': { icon: BookOpen, color: '#0056D2' },
  'Udemy': { icon: GraduationCap, color: '#A435F0' },
  'Skillshare': { icon: BookOpen, color: '#FF3366' },
  'Duolingo': { icon: Sparkles, color: '#58CC02' },
  'Pluralsight': { icon: GraduationCap, color: '#F15B29' },

  // Security
  '1Password': { icon: Lock, color: '#05A5E6' },
  'LastPass': { icon: Shield, color: '#D32D27' },
  'NordVPN': { icon: Shield, color: '#4687FF' },
  'ExpressVPN': { icon: Shield, color: '#FF9900' },
  'Bitwarden': { icon: Lock, color: '#175DDC' },

  // Gaming
  'PlayStation Plus': { icon: Gamepad2, color: '#003791' },
  'Xbox Game Pass': { icon: Gamepad2, color: '#107C10' },
  'Nintendo Switch Online': { icon: Gamepad2, color: '#E60012' },
  'Discord Nitro': { icon: MessageSquare, color: '#5865F2' },
  'Steam': { icon: Gamepad2, color: '#171A21' },

  // Social
  'LinkedIn Premium': { icon: Users, color: '#0077B5' },
  'Twitter Blue': { icon: MessageSquare, color: '#1DA1F2' },
  'Pinterest Premium': { icon: Image, color: '#E60023' },

  // Email
  'ProtonMail': { icon: Shield, color: '#6D4AFF' },
  'Fastmail': { icon: MessageSquare, color: '#6800EC' },

  // VPN/Privacy
  'Surfshark': { icon: Shield, color: '#2B6BBD' },
  'CyberGhost': { icon: Shield, color: '#F90101' },
  'IPVanish': { icon: Shield, color: '#FFCC00' },

  // Other
  'ChatGPT Plus': { icon: Sparkles, color: '#10A37F' },
  'Grammarly': { icon: Type, color: '#15C391' },
  'HelloFresh': { icon: Utensils, color: '#F57F20' },
  'Blue Apron': { icon: Utensils, color: '#2E3192' },
  'Instacart+': { icon: HelpCircle, color: '#43B02A' },
  'Amazon Prime': { icon: Layers, color: '#FF9900' },
  'Walmart+': { icon: Layers, color: '#0071DC' },
  'Instacart': { icon: Layers, color: '#43B02A' },
};

// Get icon for a service, with fallback
export const getServiceIcon = (serviceName) => {
  return SERVICE_ICONS[serviceName] || { icon: HelpCircle, color: '#6f6894' };
};
