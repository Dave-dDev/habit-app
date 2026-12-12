// Catalog of popular subscription services with pricing info
export const serviceCatalog = [
  {
    name: 'Netflix',
    category: 'Entertainment',
    icon: 'Play',
    typicalCost: 15.49,
    billingCycle: 'monthly',
    description: 'Watch movies and TV shows',
    features: ['4K Ultra HD', 'Multiple screens', 'Downloads', 'No ads'],
    popularity: 95,
    color: '#E50914'
  },
  {
    name: 'Spotify Premium',
    category: 'Entertainment',
    icon: 'Music',
    typicalCost: 10.99,
    billingCycle: 'monthly',
    description: 'Music streaming without ads',
    features: ['Ad-free music', 'Offline downloads', 'High quality audio', 'Podcasts'],
    popularity: 90,
    color: '#1DB954'
  },
  {
    name: 'Disney+',
    category: 'Entertainment',
    icon: 'Tv',
    typicalCost: 7.99,
    billingCycle: 'monthly',
    description: 'Disney, Pixar, Marvel, Star Wars',
    features: ['Disney classics', 'New releases', 'Multiple profiles', '4K streaming'],
    popularity: 85,
    color: '#113CCF'
  },
  {
    name: 'YouTube Premium',
    category: 'Entertainment',
    icon: 'Youtube',
    typicalCost: 11.99,
    billingCycle: 'monthly',
    description: 'Ad-free YouTube with YouTube Music',
    features: ['No ads', 'Background play', 'YouTube Music', 'Downloads'],
    popularity: 80,
    color: '#FF0000'
  },
  {
    name: 'Hulu',
    category: 'Entertainment',
    icon: 'Tv',
    typicalCost: 7.99,
    billingCycle: 'monthly',
    description: 'Next-day TV streaming',
    features: ['Current season shows', 'Live TV option', 'Original content', 'Multiple profiles'],
    popularity: 75,
    color: '#1CE783'
  },
  {
    name: 'HBO Max',
    category: 'Entertainment',
    icon: 'Film',
    typicalCost: 15.99,
    billingCycle: 'monthly',
    description: 'HBO content plus WarnerMedia library',
    features: ['HBO originals', 'Warner movies', 'Max Originals', '4K streaming'],
    popularity: 70,
    color: '#991EE3'
  },
  {
    name: 'Amazon Prime',
    category: 'Entertainment',
    icon: 'ShoppingBag',
    typicalCost: 14.99,
    billingCycle: 'monthly',
    description: 'Free shipping + Prime Video',
    features: ['Free 2-day shipping', 'Prime Video', 'Prime Music', 'Prime Reading'],
    popularity: 88,
    color: '#FF9900'
  },
  {
    name: 'Apple Music',
    category: 'Entertainment',
    icon: 'Music',
    typicalCost: 10.99,
    billingCycle: 'monthly',
    description: 'Apple music streaming service',
    features: ['Spatial Audio', 'Lossless quality', 'Apple TV+ shows', 'Radio stations'],
    popularity: 72,
    color: '#FA243C'
  },
  {
    name: 'Adobe Creative Cloud',
    category: 'Productivity',
    icon: 'PenTool',
    typicalCost: 54.99,
    billingCycle: 'monthly',
    description: 'Creative software suite',
    features: ['Photoshop', 'Illustrator', 'Premiere Pro', 'After Effects', 'Cloud storage'],
    popularity: 85,
    color: '#FF0000'
  },
  {
    name: 'Microsoft 365',
    category: 'Productivity',
    icon: 'FileText',
    typicalCost: 6.99,
    billingCycle: 'monthly',
    description: 'Office apps + cloud storage',
    features: ['Word', 'Excel', 'PowerPoint', '1TB OneDrive', 'Teams'],
    popularity: 82,
    color: '#00A4EF'
  },
  {
    name: 'Notion',
    category: 'Productivity',
    icon: 'FileText',
    typicalCost: 10,
    billingCycle: 'monthly',
    description: 'All-in-one workspace',
    features: ['Notes', 'Databases', 'Kanban boards', 'Wikis', 'Team collaboration'],
    popularity: 78,
    color: '#000000'
  },
  {
    name: 'Figma',
    category: 'Productivity',
    icon: 'Layout',
    typicalCost: 15,
    billingCycle: 'monthly',
    description: 'Collaborative design tool',
    features: ['Design prototyping', 'Real-time collaboration', 'Components', 'Plugins'],
    popularity: 75,
    color: '#F24E1E'
  },
  {
    name: 'Slack',
    category: 'Productivity',
    icon: 'MessageSquare',
    typicalCost: 8.75,
    billingCycle: 'monthly',
    description: 'Team communication platform',
    features: ['Channels', 'DMs', 'File sharing', 'Integrations', 'Search'],
    popularity: 80,
    color: '#4A154B'
  },
  {
    name: 'Canva Pro',
    category: 'Productivity',
    icon: 'Palette',
    typicalCost: 12.99,
    billingCycle: 'monthly',
    description: 'Design tool for non-designers',
    features: ['Premium templates', 'Brand kit', 'Background remover', '100GB storage'],
    popularity: 70,
    color: '#00C4CC'
  },
  {
    name: 'Dropbox',
    category: 'Productivity',
    icon: 'HardDrive',
    typicalCost: 11.99,
    billingCycle: 'monthly',
    description: 'Cloud storage and file sharing',
    features: ['2TB storage', 'File sync', 'Version history', 'Smart sync'],
    popularity: 65,
    color: '#0061FF'
  },
  {
    name: 'Google One',
    category: 'Productivity',
    icon: 'Cloud',
    typicalCost: 1.99,
    billingCycle: 'monthly',
    description: 'Google cloud storage',
    features: ['100GB+ storage', 'VPN', 'Google Photos editing', 'Family sharing'],
    popularity: 60,
    color: '#4285F4'
  },
  {
    name: 'Fitbit Premium',
    category: 'Fitness',
    icon: 'Activity',
    typicalCost: 9.99,
    billingCycle: 'monthly',
    description: 'Advanced fitness tracking',
    features: ['Personalized insights', 'Workout programs', 'Sleep tracking', 'Guided coaching'],
    popularity: 55,
    color: '#00B0B9'
  },
  {
    name: 'Peloton',
    category: 'Fitness',
    icon: 'Dumbbell',
    typicalCost: 39,
    billingCycle: 'monthly',
    description: 'Interactive fitness classes',
    features: ['Live classes', 'On-demand workouts', 'Leaderboards', 'Equipment tracking'],
    popularity: 50,
    color: '#00BFA3'
  },
  {
    name: 'Headspace',
    category: 'Wellness',
    icon: 'Brain',
    typicalCost: 12.99,
    billingCycle: 'monthly',
    description: 'Meditation and mindfulness',
    features: ['Guided meditations', 'Sleep sounds', 'Focus music', 'Animations'],
    popularity: 60,
    color: '#F47D31'
  },
  {
    name: 'Calm',
    category: 'Wellness',
    icon: 'Moon',
    typicalCost: 14.99,
    billingCycle: 'monthly',
    description: 'Sleep and meditation app',
    features: ['Sleep stories', 'Meditation programs', 'Breathing exercises', 'Music'],
    popularity: 65,
    color: '#1C8684'
  },
  {
    name: 'HelloFresh',
    category: 'Food',
    icon: 'ChefHat',
    typicalCost: 9.99,
    billingCycle: 'weekly',
    description: 'Meal kit delivery',
    features: ['Pre-portioned ingredients', 'Recipes', 'Family plans', 'Dietary options'],
    popularity: 55,
    color: '#5D9E42'
  },
  {
    name: 'Blue Apron',
    category: 'Food',
    icon: 'ChefHat',
    typicalCost: 11.99,
    billingCycle: 'weekly',
    description: 'Meal kit delivery',
    features: ['Farm-fresh ingredients', 'Chef-designed recipes', 'Sustainable sourcing'],
    popularity: 45,
    color: '#1E88E5'
  },
  {
    name: 'Instacart+',
    category: 'Food',
    icon: 'ShoppingCart',
    typicalCost: 9.99,
    billingCycle: 'monthly',
    description: 'Free grocery delivery',
    features: ['Free delivery on orders $35+', 'Reduced service fees', 'Exclusive deals'],
    popularity: 50,
    color: '#43B02A'
  },
  {
    name: 'The New York Times',
    category: 'News',
    icon: 'Newspaper',
    typicalCost: 4,
    billingCycle: 'weekly',
    description: 'Digital news subscription',
    features: ['Unlimited articles', 'Crossword & games', 'Cooking recipes', 'Access to archives'],
    popularity: 70,
    color: '#111111'
  },
  {
    name: 'Wall Street Journal',
    category: 'News',
    icon: 'Newspaper',
    typicalCost: 38,
    billingCycle: 'monthly',
    description: 'Business and financial news',
    features: ['WSJ+ exclusives', 'Market data', 'Audio articles', 'Newsletter access'],
    popularity: 60,
    color: '#0674F4'
  },
  {
    name: 'Grammarly Premium',
    category: 'Productivity',
    icon: 'CheckCircle',
    typicalCost: 12,
    billingCycle: 'monthly',
    description: 'AI writing assistant',
    features: ['Grammar checking', 'Tone suggestions', 'Plagiarism checker', 'Vocabulary'],
    popularity: 75,
    color: '#15C39A'
  },
  {
    name: 'ChatGPT Plus',
    category: 'Productivity',
    icon: 'Bot',
    typicalCost: 20,
    billingCycle: 'monthly',
    description: 'AI assistant subscription',
    features: ['GPT-4 access', 'Image generation', 'Code interpreter', 'Faster responses'],
    popularity: 95,
    color: '#10A37F'
  },
  {
    name: 'NordVPN',
    category: 'Security',
    icon: 'Shield',
    typicalCost: 11.99,
    billingCycle: 'monthly',
    description: 'VPN privacy service',
    features: ['AES-256 encryption', 'No-logs policy', '5000+ servers', 'Kill switch'],
    popularity: 70,
    color: '#4687FF'
  },
  {
    name: '1Password',
    category: 'Security',
    icon: 'Lock',
    typicalCost: 2.99,
    billingCycle: 'monthly',
    description: 'Password manager',
    features: ['Secure vault', 'Autofill', 'Family sharing', 'Watchtower security'],
    popularity: 65,
    color: '#0570DE'
  },
  {
    name: 'LinkedIn Premium',
    category: 'Professional',
    icon: 'Briefcase',
    typicalCost: 29.99,
    billingCycle: 'monthly',
    description: 'LinkedIn career features',
    features: ['InMail credits', 'Who viewed profile', 'Learning courses', 'Salary insights'],
    popularity: 55,
    color: '#0077B5'
  },
  {
    name: 'MasterClass',
    category: 'Education',
    icon: 'GraduationCap',
    typicalCost: 15,
    billingCycle: 'monthly',
    description: 'Celebrity-taught classes',
    features: ['Expert instructors', 'HD video', 'Workbooks', 'Community access'],
    popularity: 50,
    color: '#F5C742'
  },
  {
    name: 'Coursera Plus',
    category: 'Education',
    icon: 'BookOpen',
    typicalCost: 59,
    billingCycle: 'monthly',
    description: 'Unlimited online courses',
    features: ['7000+ courses', 'Certificates', 'Guided projects', 'Specializations'],
    popularity: 55,
    color: '#0056D2'
  },
  {
    name: 'Skillshare',
    category: 'Education',
    icon: 'Lightbulb',
    typicalCost: 10,
    billingCycle: 'monthly',
    description: 'Creative classes',
    features: ['Unlimited classes', 'Project-based learning', 'Offline access', 'Community'],
    popularity: 45,
    color: '#15CEAA'
  },
  {
    name: 'Discord Nitro',
    category: 'Entertainment',
    icon: 'MessageSquare',
    typicalCost: 9.99,
    billingCycle: 'monthly',
    description: 'Discord premium features',
    features: ['Custom emojis', 'Server boosts', 'HD streaming', 'Animated avatars'],
    popularity: 75,
    color: '#5865F2'
  },
  {
    name: 'PlayStation Plus',
    category: 'Entertainment',
    icon: 'Gamepad',
    typicalCost: 79.99,
    billingCycle: 'yearly',
    description: 'PlayStation online gaming',
    features: ['Online multiplayer', 'Free games', 'Cloud storage', 'Exclusive discounts'],
    popularity: 65,
    color: '#003791'
  },
  {
    name: 'Xbox Game Pass',
    category: 'Entertainment',
    icon: 'Gamepad',
    typicalCost: 14.99,
    billingCycle: 'monthly',
    description: 'Xbox game library',
    features: ['100+ games', 'Day-one releases', 'Cloud gaming', 'Perks & discounts'],
    popularity: 70,
    color: '#107C10'
  }
];

export const getServicesByCategory = (category) => {
  if (category === 'All') return serviceCatalog;
  return serviceCatalog.filter(s => s.category === category);
};

export const searchServices = (query) => {
  const lowerQuery = query.toLowerCase();
  return serviceCatalog.filter(s => 
    s.name.toLowerCase().includes(lowerQuery) ||
    s.description.toLowerCase().includes(lowerQuery) ||
    s.category.toLowerCase().includes(lowerQuery)
  );
};

export const getPopularServices = (limit = 10) => {
  return [...serviceCatalog]
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, limit);
};
