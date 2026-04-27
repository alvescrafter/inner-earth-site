/* ============================================
   INNER EARTH — Shared Utilities & Data Store
   ============================================ */

// ── Site Data ──
const SITE_DATA = {
  creatures: [
    {
      id: 'tall-whites',
      name: 'Tall Whites / White Aliens',
      icon: '👤',
      badge: 'Humanoid',
      badgeClass: 'badge-cyan',
      shortDesc: 'Pale-skinned humanoid beings with distinctive white eyes, often described as 8+ feet tall.',
      details: [
        'Pale-skinned humanoid beings with distinctive white eyes',
        'Often described as 8+ feet tall',
        'Documented by Emery Smith during his time at underground facilities in New Mexico',
        'Different from Grey aliens — more sophisticated and benevolent',
        'Associated with secret bases and ancient knowledge'
      ]
    },
    {
      id: 'hybrids',
      name: 'Hybrid Creatures',
      icon: '🧬',
      badge: 'Genetic Hybrid',
      badgeClass: 'badge-purple',
      shortDesc: 'Genetic pairings between distinct species with humanoid and animal traits.',
      details: [
        'Genetic pairings between distinct species (humanoid + animal traits)',
        'Created through secret genetic engineering programs',
        'Include "Slant of eyes" beings, reptilian-human hybrids',
        'Some capable of flight or special abilities',
        'Documented in Emery Smith\'s tissue sample analyses'
      ]
    },
    {
      id: 'bigfoot-yeti',
      name: 'Bigfoot / Yeti Type Beings',
      icon: '🦍',
      badge: 'Primate',
      badgeClass: 'badge-emerald',
      shortDesc: 'Large primate-like creatures (6-8+ feet) living in subterranean caves and tunnels.',
      details: [
        'Large primate-like creatures (6-8+ feet)',
        'Live in subterranean caves and tunnels',
        'Some described as wearing white robes',
        'Connected to ancient mountain civilizations',
        'Documented near Himalayan underground entrances'
      ]
    },
    {
      id: 'ape-humanoid',
      name: 'Ape-Humanoid Beings',
      icon: '🐒',
      badge: 'Hominid',
      badgeClass: 'badge-orange',
      shortDesc: 'Huge dark ape-like beings moving in underground caves with advanced knowledge.',
      details: [
        'Huge dark ape-like beings moving in underground caves',
        'Described by Emery Smith as requiring meditation for "lift" (transportation)',
        'Ancient hominid species that evolved independently',
        'Some with advanced knowledge of inner earth technologies',
        'Distinct from surface primates — separate evolutionary path'
      ]
    },
    {
      id: 'nordic-beings',
      name: 'Nordic Beings',
      icon: '✨',
      badge: 'Extraterrestrial',
      badgeClass: 'badge-gold',
      shortDesc: 'Tall, light-skinned humanoid aliens, often described as very benevolent and ancient.',
      details: [
        'Tall, light-skinned humanoid aliens',
        'Often described as very benevolent and ancient',
        'Associated with secret underground civilizations',
        'Documented in multiple abduction accounts',
        'Connected to ancient wisdom traditions'
      ]
    },
    {
      id: 'reptilian-beings',
      name: 'Reptilian Beings',
      icon: '🦎',
      badge: 'Reptilian',
      badgeClass: 'badge-rose',
      shortDesc: 'Serpent-humanoid hybrids connected to secret space program projects.',
      details: [
        'Serpent-humanoid hybrids',
        'Connected to various secret space program projects',
        'Some docile, some more aggressive',
        'Linked to ancient underground temples',
        'Multiple documented encounters and accounts'
      ]
    }
  ],

  regions: [
    {
      id: 'agartha',
      name: 'Agartha',
      icon: '🏛️',
      badge: 'Central City',
      badgeClass: 'badge-gold',
      shortDesc: 'Central Inner Earth city/civilization located beneath the Himalayas.',
      details: [
        'Central Inner Earth city/civilization',
        'Located beneath the Himalayas according to Tibetan lore',
        'Inhabited by enlightened beings (Masters)',
        'Connected to Shambhala',
        'Entry points near North and South Poles'
      ]
    },
    {
      id: 'shambhala',
      name: 'Shambhala / Shamballa',
      icon: '🕉️',
      badge: 'Spiritual Hub',
      badgeClass: 'badge-purple',
      shortDesc: 'Spiritual heartland of Inner Earth — vibrational hub for planetary consciousness.',
      details: [
        'Spiritual heartland of Inner Earth',
        'Vibrational hub for planetary consciousness',
        'Connected to various underground entrances',
        'Ancient wisdom keepers protect it',
        'Described in Tibetan Buddhist traditions'
      ]
    },
    {
      id: 'patala',
      name: 'Patala',
      icon: '🔱',
      badge: 'Subterranean Realm',
      badgeClass: 'badge-emerald',
      shortDesc: 'Hindu subterranean realm below Mount Meru, inhabited by ancient civilizations.',
      details: [
        'Hindu subterranean realm below Mount Meru',
        'Inhabited by ancient civilizations',
        'Connected to Lemurian energy lines',
        'Various spiritual beings and teachers reside there',
        'Described in Hindu Upanishads'
      ]
    },
    {
      id: 'agharti',
      name: 'Agharti',
      icon: '🏔️',
      badge: 'Underground Civilization',
      badgeClass: 'badge-cyan',
      shortDesc: 'Tibetan underground civilization with entry through Himalayan mountains.',
      details: [
        'Tibetan underground civilization',
        'Entry through Himalayan mountains',
        'Guardians maintain the entrance sites',
        'Ancient masters of consciousness',
        'Connected to broader Inner Earth network'
      ]
    },
    {
      id: 'underworld-entrances',
      name: 'Underworld Entrances',
      icon: '🕳️',
      badge: 'Entry Points',
      badgeClass: 'badge-orange',
      shortDesc: 'Documented entry points to Inner Earth across the globe.',
      details: [
        'North Pole: Symmes Hole, various cave entrances',
        'South Pole: Byrd\'s claimed discoveries',
        'Andes Mountains: Various tunnel systems (Nazca Lines connections)',
        'Himalayas: Tibetan entry points',
        'Great Lakes region: Various underground claims'
      ]
    },
    {
      id: 'notable-regions',
      name: 'Other Notable Regions',
      icon: '🗺️',
      badge: 'Historic Sites',
      badgeClass: 'badge-rose',
      shortDesc: 'Additional underground sites with documented Inner Earth connections.',
      details: [
        'Derinkuyu Underground City: Turkey — multi-level subterranean complex',
        'Petralona Cave: Greece — ancient hominid discoveries',
        'Denisova Cave: Siberia — mysterious genetic findings',
        'Lemurian Sites: Various Atlantic coast locations',
        'Multiple undocumented cave systems worldwide'
      ]
    }
  ],

  cultures: [
    {
      id: 'ancient-masters',
      name: 'Ancient Masters / Teachers',
      icon: '🧙',
      badge: 'Spiritual',
      badgeClass: 'badge-purple',
      shortDesc: 'High-level spiritual beings who guide human evolution and maintain inner earth technologies.',
      details: [
        'High-level spiritual beings',
        'Guide human evolution',
        'Maintain inner earth technologies',
        'Documented as contactees',
        'Connected to ancient wisdom lineages'
      ]
    },
    {
      id: 'dwarfs',
      name: 'Dwarfs / Small People',
      icon: '🧝',
      badge: 'Ancient Race',
      badgeClass: 'badge-emerald',
      shortDesc: 'Various mountain cultures claim dwarf inhabitants associated with underground entrances.',
      details: [
        'Various mountain cultures claim dwarf inhabitants',
        'Associated with underground entrances',
        'Ancient knowledge keepers',
        'Found in folklore across multiple continents',
        'Guardians of hidden technologies'
      ]
    },
    {
      id: 'giants',
      name: 'Giants in White Robes',
      icon: '🧍',
      badge: 'Giant Beings',
      badgeClass: 'badge-gold',
      shortDesc: '8+ feet tall beings connected to secret bases, often serving specific functions.',
      details: [
        '8+ feet tall beings',
        'Connected to secret bases',
        'Often serve specific functions',
        'Documented near entrance sites',
        'Wear distinctive white robes'
      ]
    },
    {
      id: 'nommo',
      name: 'Nommo Beings',
      icon: '🌊',
      badge: 'Aquatic',
      badgeClass: 'badge-cyan',
      shortDesc: 'Aquatic humanoid species associated with water energy centers and inner earth aquatic realms.',
      details: [
        'Aquatic humanoid species',
        'Associated with water energy centers',
        'Ancient knowledge about consciousness',
        'Connected to inner earth aquatic realms',
        'Documented in Dogon mythology'
      ]
    },
    {
      id: 'vril',
      name: 'Vril Beings',
      icon: '⚡',
      badge: 'Energy Beings',
      badgeClass: 'badge-rose',
      shortDesc: 'Associated with ancient Atlantean technology and Vril energy sources.',
      details: [
        'Associated with ancient Atlantean technology',
        'Connected to Vril energy sources',
        'Secret space program connections',
        'Advanced energy manipulation abilities',
        'Linked to prehistoric civilizations'
      ]
    }
  ],

  meditation: [
    {
      id: 'meditation-lift',
      name: 'Meditation for "Lift"',
      icon: '🧘',
      shortDesc: 'Specific meditation techniques to access inner earth realms.',
      details: [
        'Specific meditation techniques to access inner earth realms',
        'Documented by Emery Smith as practical tools',
        'Used for transportation between dimensions',
        'Access points near inner earth caves',
        'Requires focused intention and vibrational alignment'
      ]
    },
    {
      id: 'cave-meditation',
      name: 'Cave Meditation',
      icon: '🪨',
      shortDesc: 'Practice in sacred cave sites to align with planetary vibration centers.',
      details: [
        'Practice in sacred cave sites',
        'Align with planetary vibration centers',
        'Connect with inner earth consciousness',
        'Various entry point locations worldwide',
        'Ancient tradition spanning multiple cultures'
      ]
    },
    {
      id: 'spiritual-growth',
      name: 'Spiritual Growth Practices',
      icon: '🌟',
      shortDesc: 'Transcendence through meditation and connecting with ancient teacher lineages.',
      details: [
        'Transcendence through meditation',
        'Opening to other dimensional realities',
        'Connecting with ancient teacher lineages',
        'Harmonizing with inner earth energies',
        'Progressive stages of consciousness expansion'
      ]
    }
  ],

  sources: [
    {
      id: 'source-1',
      title: 'Emery Smith\'s "Cosmic Disclosure"',
      description: 'Gaia TV Series documenting underground facility experiences, tissue sample analyses, and encounters with various inner earth beings.',
      type: 'Video Series',
      icon: '📺'
    },
    {
      id: 'source-2',
      title: 'David Hatcher Childress — "Lost Continents and the Hollow Earth"',
      description: 'Comprehensive exploration of hollow earth theories, ancient civilizations, and documented entrance locations worldwide.',
      type: 'Book',
      icon: '📖'
    },
    {
      id: 'source-3',
      title: 'Underground Media Channels',
      description: 'Various underground information networks discussing inner earth creatures, civilizations, and suppressed archaeological discoveries.',
      type: 'Media',
      icon: '🎙️'
    },
    {
      id: 'source-4',
      title: 'Abduction Disclosure Accounts',
      description: 'Witness testimony from individuals who claim direct contact with inner earth beings and underground civilizations.',
      type: 'Testimony',
      icon: '📝'
    },
    {
      id: 'source-5',
      title: 'Ancient Texts',
      description: 'Tibetan Buddhist texts, Hindu Upanishads, and Egyptian writings containing references to subterranean worlds and beings.',
      type: 'Historical',
      icon: '📜'
    }
  ],

  mapLocations: [
    { id: 'north-pole', name: 'North Pole', type: 'entrance', desc: 'Symmes Hole, various cave entrances', x: 50, y: 8, icon: '❄️' },
    { id: 'south-pole', name: 'South Pole', type: 'entrance', desc: 'Byrd\'s claimed discoveries', x: 50, y: 92, icon: '🧊' },
    { id: 'andes', name: 'Andes Mountains', type: 'entrance', desc: 'Various tunnel systems (Nazca Lines connections)', x: 28, y: 62, icon: '🏔️' },
    { id: 'himalayas', name: 'Himalayas', type: 'entrance', desc: 'Tibetan entry points to Agartha & Agharti', x: 72, y: 35, icon: '🕉️' },
    { id: 'great-lakes', name: 'Great Lakes Region', type: 'entrance', desc: 'Various underground claims', x: 22, y: 30, icon: '🌊' },
    { id: 'derinkuyu', name: 'Derinkuyu, Turkey', type: 'cave', desc: 'Multi-level subterranean complex', x: 55, y: 33, icon: '🏛️' },
    { id: 'petralona', name: 'Petralona Cave, Greece', type: 'cave', desc: 'Ancient hominid discoveries', x: 53, y: 35, icon: '🦴' },
    { id: 'denisova', name: 'Denisova Cave, Siberia', type: 'cave', desc: 'Mysterious genetic findings', x: 73, y: 25, icon: '🔬' },
    { id: 'agartha', name: 'Agartha', type: 'region', desc: 'Central Inner Earth civilization beneath Himalayas', x: 70, y: 37, icon: '🏛️' },
    { id: 'shambhala', name: 'Shambhala', type: 'region', desc: 'Spiritual heartland of Inner Earth', x: 68, y: 34, icon: '🕉️' }
  ]
};

// ── Utility Functions ──
const Utils = {
  // Debounce function
  debounce(fn, delay = 300) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  },

  // Highlight search matches
  highlightText(text, query) {
    if (!query) return text;
    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return text.replace(regex, '<span class="highlight">$1</span>');
  },

  // Truncate text
  truncate(text, length = 120) {
    if (text.length <= length) return text;
    return text.substring(0, length) + '...';
  },

  // Get current page name
  getCurrentPage() {
    const path = window.location.pathname;
    const filename = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
    return filename.replace('.html', '');
  },

  // Smooth scroll to element
  scrollToElement(selector) {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
};