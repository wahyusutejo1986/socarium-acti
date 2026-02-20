// OSINT Sources Data - Open Source Intelligence feeds and sources

export type OSINTSourceType = 'dark_web' | 'social_media' | 'threat_intel' | 'news' | 'technical' | 'government' | 'academic' | 'financial';
export type OSINTSourceStatus = 'active' | 'paused' | 'error' | 'maintenance';
export type FeedFormat = 'stix' | 'misp' | 'taxii' | 'json' | 'csv' | 'rss' | 'api' | 'manual';

export interface OSINTSource {
  id: string;
  name: string;
  description: string;
  type: OSINTSourceType;
  status: OSINTSourceStatus;
  url: string;
  feedUrl?: string;
  format: FeedFormat;
  updateFrequency: string; // e.g., "real-time", "hourly", "daily"
  lastUpdate: string;
  reliability: number; // 0-100
  coverage: string[]; // countries or regions covered
  languages: string[];
  
  // Metrics
  totalIndicators: number;
  indicatorsLast24h: number;
  falsePositiveRate: number;
  
  // Authentication
  requiresAuth: boolean;
  authType?: 'api_key' | 'oauth' | 'basic' | 'certificate';
  
  // Categories
  categories: string[];
  
  // ASEAN specific
  aseanCoverage: boolean;
  aseanCountries: string[];
}

export interface OSINTFeed {
  id: string;
  sourceId: string;
  name: string;
  description: string;
  type: string;
  status: OSINTSourceStatus;
  lastFetch: string;
  nextFetch: string;
  indicatorsCount: number;
  newIndicators24h: number;
}

export const osintSources: OSINTSource[] = [
  // Dark Web Sources
  {
    id: 'osint-dw-001',
    name: 'Dark Web Monitor - ASEAN',
    description: 'Automated monitoring of dark web forums, marketplaces, and paste sites for ASEAN-related threats, leaked credentials, and data dumps.',
    type: 'dark_web',
    status: 'active',
    url: 'https://darkweb.monitor',
    feedUrl: 'https://api.darkweb.monitor/v1/feed',
    format: 'stix',
    updateFrequency: 'real-time',
    lastUpdate: '2024-07-22T14:30:00Z',
    reliability: 85,
    coverage: ['Global', 'ASEAN'],
    languages: ['English', 'Indonesian', 'Russian'],
    totalIndicators: 45230,
    indicatorsLast24h: 127,
    falsePositiveRate: 12,
    requiresAuth: true,
    authType: 'api_key',
    categories: ['credentials', 'data_leaks', 'malware', 'ransomware'],
    aseanCoverage: true,
    aseanCountries: ['ID', 'SG', 'MY', 'TH', 'PH', 'VN']
  },
  {
    id: 'osint-dw-002',
    name: 'Ransomware Tracker',
    description: 'Tracks ransomware groups, victim announcements, and leaked data from ransomware operations targeting ASEAN organizations.',
    type: 'dark_web',
    status: 'active',
    url: 'https://ransomwaretracker.io',
    feedUrl: 'https://api.ransomwaretracker.io/feed',
    format: 'json',
    updateFrequency: 'hourly',
    lastUpdate: '2024-07-22T13:45:00Z',
    reliability: 92,
    coverage: ['Global'],
    languages: ['English'],
    totalIndicators: 8934,
    indicatorsLast24h: 23,
    falsePositiveRate: 5,
    requiresAuth: true,
    authType: 'api_key',
    categories: ['ransomware', 'victims', 'threat_actors'],
    aseanCoverage: true,
    aseanCountries: ['ID', 'SG', 'MY', 'TH', 'PH', 'VN']
  },
  {
    id: 'osint-dw-003',
    name: 'Stealer Log Intelligence',
    description: 'Monitors stealer malware logs for compromised ASEAN credentials, session cookies, and system information.',
    type: 'dark_web',
    status: 'active',
    url: 'https://stealerlogs.intel',
    feedUrl: 'https://api.stealerlogs.intel/v2/export',
    format: 'json',
    updateFrequency: 'real-time',
    lastUpdate: '2024-07-22T14:25:00Z',
    reliability: 78,
    coverage: ['Global'],
    languages: ['English', 'Russian'],
    totalIndicators: 156780,
    indicatorsLast24h: 3421,
    falsePositiveRate: 18,
    requiresAuth: true,
    authType: 'api_key',
    categories: ['credentials', 'malware', 'compromises'],
    aseanCoverage: true,
    aseanCountries: ['ID', 'SG', 'MY', 'TH', 'PH', 'VN']
  },

  // Social Media Sources
  {
    id: 'osint-sm-001',
    name: 'Social Media Threat Feed',
    description: 'Monitors social media platforms for threat actor communications, hacktivist activities, and emerging threats targeting ASEAN.',
    type: 'social_media',
    status: 'active',
    url: 'https://socialthreat.intel',
    feedUrl: 'https://api.socialthreat.intel/feed',
    format: 'json',
    updateFrequency: 'real-time',
    lastUpdate: '2024-07-22T14:28:00Z',
    reliability: 72,
    coverage: ['Global', 'ASEAN'],
    languages: ['English', 'Indonesian', 'Malay', 'Thai', 'Vietnamese', 'Tagalog'],
    totalIndicators: 23156,
    indicatorsLast24h: 89,
    falsePositiveRate: 25,
    requiresAuth: true,
    authType: 'api_key',
    categories: ['hacktivism', 'threat_actors', 'disinformation'],
    aseanCoverage: true,
    aseanCountries: ['ID', 'SG', 'MY', 'TH', 'PH', 'VN']
  },
  {
    id: 'osint-sm-002',
    name: 'Telegram Threat Channels',
    description: 'Monitors Telegram channels used by threat actors, hacktivist groups, and cybercriminal communities.',
    type: 'social_media',
    status: 'active',
    url: 'https://telegram.monitor',
    feedUrl: 'https://api.telegram.monitor/channels/feed',
    format: 'json',
    updateFrequency: 'real-time',
    lastUpdate: '2024-07-22T14:32:00Z',
    reliability: 80,
    coverage: ['Global'],
    languages: ['English', 'Russian', 'Arabic'],
    totalIndicators: 45678,
    indicatorsLast24h: 234,
    falsePositiveRate: 15,
    requiresAuth: true,
    authType: 'api_key',
    categories: ['threat_actors', 'malware', 'data_leaks', 'ransomware'],
    aseanCoverage: true,
    aseanCountries: ['ID', 'SG', 'MY', 'TH', 'PH', 'VN']
  },

  // Threat Intelligence Platforms
  {
    id: 'osint-ti-001',
    name: 'MISP ASEAN Community',
    description: 'ASEAN-wide MISP sharing community for threat intelligence exchange between regional CERTs and organizations.',
    type: 'threat_intel',
    status: 'active',
    url: 'https://misp.asean-cirt.org',
    feedUrl: 'https://misp.asean-cirt.org/events/restSearch',
    format: 'misp',
    updateFrequency: 'hourly',
    lastUpdate: '2024-07-22T14:00:00Z',
    reliability: 95,
    coverage: ['ASEAN'],
    languages: ['English'],
    totalIndicators: 89234,
    indicatorsLast24h: 156,
    falsePositiveRate: 8,
    requiresAuth: true,
    authType: 'api_key',
    categories: ['iocs', 'ttps', 'threat_actors', 'vulnerabilities'],
    aseanCoverage: true,
    aseanCountries: ['ID', 'SG', 'MY', 'TH', 'PH', 'VN', 'BN', 'KH', 'LA', 'MM']
  },
  {
    id: 'osint-ti-002',
    name: 'AlienVault OTX - ASEAN Pulse',
    description: 'Curated pulse from AlienVault OTX focused on ASEAN threat landscape and regional indicators.',
    type: 'threat_intel',
    status: 'active',
    url: 'https://otx.alienvault.com',
    feedUrl: 'https://otx.alienvault.com/api/v1/pulses/subscribed',
    format: 'json',
    updateFrequency: 'hourly',
    lastUpdate: '2024-07-22T13:30:00Z',
    reliability: 88,
    coverage: ['Global', 'ASEAN'],
    languages: ['English'],
    totalIndicators: 234567,
    indicatorsLast24h: 892,
    falsePositiveRate: 10,
    requiresAuth: true,
    authType: 'api_key',
    categories: ['iocs', 'malware', 'threat_actors'],
    aseanCoverage: true,
    aseanCountries: ['ID', 'SG', 'MY', 'TH', 'PH', 'VN']
  },
  {
    id: 'osint-ti-003',
    name: 'VirusTotal Intelligence',
    description: 'VirusTotal intelligence feeds for file hashes, URLs, and domain analysis related to ASEAN threats.',
    type: 'threat_intel',
    status: 'active',
    url: 'https://www.virustotal.com',
    feedUrl: 'https://www.virustotal.com/api/v3/intelligence/search',
    format: 'api',
    updateFrequency: 'real-time',
    lastUpdate: '2024-07-22T14:35:00Z',
    reliability: 96,
    coverage: ['Global'],
    languages: ['English'],
    totalIndicators: 4567890,
    indicatorsLast24h: 12345,
    falsePositiveRate: 3,
    requiresAuth: true,
    authType: 'api_key',
    categories: ['hashes', 'urls', 'domains', 'ips'],
    aseanCoverage: true,
    aseanCountries: ['ID', 'SG', 'MY', 'TH', 'PH', 'VN']
  },
  {
    id: 'osint-ti-004',
    name: 'Abuse.ch Feeds',
    description: 'Community-driven threat intelligence feeds including MalwareBazaar, URLhaus, and ThreatFox.',
    type: 'threat_intel',
    status: 'active',
    url: 'https://abuse.ch',
    feedUrl: 'https://urlhaus-api.abuse.ch/v1/urls/recent/',
    format: 'json',
    updateFrequency: 'hourly',
    lastUpdate: '2024-07-22T14:15:00Z',
    reliability: 94,
    coverage: ['Global'],
    languages: ['English'],
    totalIndicators: 567890,
    indicatorsLast24h: 3456,
    falsePositiveRate: 5,
    requiresAuth: false,
    categories: ['malware', 'urls', 'hashes', 'c2'],
    aseanCoverage: true,
    aseanCountries: ['ID', 'SG', 'MY', 'TH', 'PH', 'VN']
  },

  // News Sources
  {
    id: 'osint-news-001',
    name: 'ASEAN Cybersecurity News',
    description: 'Aggregated cybersecurity news from ASEAN media outlets, government announcements, and industry publications.',
    type: 'news',
    status: 'active',
    url: 'https://aseancyber.news',
    feedUrl: 'https://aseancyber.news/feed.xml',
    format: 'rss',
    updateFrequency: 'hourly',
    lastUpdate: '2024-07-22T14:20:00Z',
    reliability: 82,
    coverage: ['ASEAN'],
    languages: ['English', 'Indonesian', 'Malay', 'Thai', 'Vietnamese'],
    totalIndicators: 5678,
    indicatorsLast24h: 12,
    falsePositiveRate: 20,
    requiresAuth: false,
    categories: ['breaches', 'vulnerabilities', 'policy', 'incidents'],
    aseanCoverage: true,
    aseanCountries: ['ID', 'SG', 'MY', 'TH', 'PH', 'VN', 'BN', 'KH', 'LA', 'MM']
  },
  {
    id: 'osint-news-002',
    name: 'BleepingComputer ASEAN',
    description: 'Regional cybersecurity news and threat reports from BleepingComputer with ASEAN focus.',
    type: 'news',
    status: 'active',
    url: 'https://www.bleepingcomputer.com',
    feedUrl: 'https://www.bleepingcomputer.com/feed/',
    format: 'rss',
    updateFrequency: 'hourly',
    lastUpdate: '2024-07-22T14:10:00Z',
    reliability: 90,
    coverage: ['Global', 'ASEAN'],
    languages: ['English'],
    totalIndicators: 3456,
    indicatorsLast24h: 8,
    falsePositiveRate: 15,
    requiresAuth: false,
    categories: ['malware', 'ransomware', 'vulnerabilities', 'breaches'],
    aseanCoverage: true,
    aseanCountries: ['ID', 'SG', 'MY', 'TH', 'PH', 'VN']
  },

  // Technical Sources
  {
    id: 'osint-tech-001',
    name: 'CERT-ID Advisories',
    description: 'Official security advisories from Indonesian CERT (ID-SIRTII) and government agencies.',
    type: 'government',
    status: 'active',
    url: 'https://www.cert-id.org',
    feedUrl: 'https://www.cert-id.org/advisories/feed',
    format: 'stix',
    updateFrequency: 'daily',
    lastUpdate: '2024-07-22T08:00:00Z',
    reliability: 98,
    coverage: ['Indonesia'],
    languages: ['Indonesian', 'English'],
    totalIndicators: 4567,
    indicatorsLast24h: 3,
    falsePositiveRate: 2,
    requiresAuth: false,
    categories: ['vulnerabilities', 'advisories', 'iocs'],
    aseanCoverage: true,
    aseanCountries: ['ID']
  },
  {
    id: 'osint-tech-002',
    name: 'SingCERT Alerts',
    description: 'Cybersecurity alerts and advisories from Singapore Computer Emergency Response Team.',
    type: 'government',
    status: 'active',
    url: 'https://www.csa.gov.sg',
    feedUrl: 'https://www.csa.gov.sg/alerts/feed',
    format: 'stix',
    updateFrequency: 'daily',
    lastUpdate: '2024-07-22T10:30:00Z',
    reliability: 98,
    coverage: ['Singapore'],
    languages: ['English'],
    totalIndicators: 3456,
    indicatorsLast24h: 5,
    falsePositiveRate: 2,
    requiresAuth: false,
    categories: ['vulnerabilities', 'advisories', 'iocs', 'threat_reports'],
    aseanCoverage: true,
    aseanCountries: ['SG']
  },
  {
    id: 'osint-tech-003',
    name: 'MyCERT Advisories',
    description: 'Malaysian Computer Emergency Response Team security advisories and threat alerts.',
    type: 'government',
    status: 'active',
    url: 'https://www.mycert.org.my',
    feedUrl: 'https://www.mycert.org.my/advisories/feed',
    format: 'stix',
    updateFrequency: 'daily',
    lastUpdate: '2024-07-22T09:15:00Z',
    reliability: 97,
    coverage: ['Malaysia'],
    languages: ['English', 'Malay'],
    totalIndicators: 2890,
    indicatorsLast24h: 2,
    falsePositiveRate: 3,
    requiresAuth: false,
    categories: ['vulnerabilities', 'advisories', 'iocs'],
    aseanCoverage: true,
    aseanCountries: ['MY']
  },
  {
    id: 'osint-tech-004',
    name: 'GitHub Security Advisory',
    description: 'Security advisories from GitHub for open source software vulnerabilities affecting ASEAN organizations.',
    type: 'technical',
    status: 'active',
    url: 'https://github.com/advisories',
    feedUrl: 'https://github.com/advisories.atom',
    format: 'rss',
    updateFrequency: 'hourly',
    lastUpdate: '2024-07-22T14:05:00Z',
    reliability: 95,
    coverage: ['Global'],
    languages: ['English'],
    totalIndicators: 123456,
    indicatorsLast24h: 45,
    falsePositiveRate: 5,
    requiresAuth: false,
    categories: ['vulnerabilities', 'open_source'],
    aseanCoverage: true,
    aseanCountries: ['ID', 'SG', 'MY', 'TH', 'PH', 'VN']
  },

  // Financial Sources
  {
    id: 'osint-fin-001',
    name: 'Phishing Database',
    description: 'Community-contributed database of confirmed phishing URLs and domains targeting ASEAN financial institutions.',
    type: 'technical',
    status: 'active',
    url: 'https://phishing.army',
    feedUrl: 'https://phishing.army/download/phishing_army_blocklist_extended.txt',
    format: 'csv',
    updateFrequency: 'hourly',
    lastUpdate: '2024-07-22T14:30:00Z',
    reliability: 88,
    coverage: ['Global', 'ASEAN'],
    languages: ['English'],
    totalIndicators: 234567,
    indicatorsLast24h: 1234,
    falsePositiveRate: 8,
    requiresAuth: false,
    categories: ['phishing', 'domains'],
    aseanCoverage: true,
    aseanCountries: ['ID', 'SG', 'MY', 'TH', 'PH', 'VN']
  },
  {
    id: 'osint-fin-002',
    name: 'Banking Trojan Tracker',
    description: 'Tracks banking trojans, mobile banking threats, and financial malware targeting ASEAN banks.',
    type: 'threat_intel',
    status: 'active',
    url: 'https://bankingtrojans.monitor',
    feedUrl: 'https://api.bankingtrojans.monitor/v1/feed',
    format: 'json',
    updateFrequency: 'hourly',
    lastUpdate: '2024-07-22T14:25:00Z',
    reliability: 86,
    coverage: ['ASEAN', 'APAC'],
    languages: ['English'],
    totalIndicators: 12345,
    indicatorsLast24h: 34,
    falsePositiveRate: 10,
    requiresAuth: true,
    authType: 'api_key',
    categories: ['banking_trojans', 'mobile_malware', 'financial_threats'],
    aseanCoverage: true,
    aseanCountries: ['ID', 'SG', 'MY', 'TH', 'PH', 'VN']
  }
];

// OSINT Feeds derived from sources
export const osintFeeds: OSINTFeed[] = [
  { id: 'feed-001', sourceId: 'osint-dw-001', name: 'Dark Web Credentials', description: 'Leaked credentials from ASEAN organizations', type: 'credentials', status: 'active', lastFetch: '2024-07-22T14:30:00Z', nextFetch: '2024-07-22T15:00:00Z', indicatorsCount: 45230, newIndicators24h: 127 },
  { id: 'feed-002', sourceId: 'osint-dw-001', name: 'Dark Web Data Dumps', description: 'Database dumps and leaks', type: 'data_leaks', status: 'active', lastFetch: '2024-07-22T14:30:00Z', nextFetch: '2024-07-22T15:00:00Z', indicatorsCount: 8934, newIndicators24h: 23 },
  { id: 'feed-003', sourceId: 'osint-dw-002', name: 'Ransomware Victims', description: 'Ransomware victim announcements', type: 'ransomware', status: 'active', lastFetch: '2024-07-22T13:45:00Z', nextFetch: '2024-07-22T14:45:00Z', indicatorsCount: 5678, newIndicators24h: 12 },
  { id: 'feed-004', sourceId: 'osint-ti-001', name: 'MISP IOCs', description: 'Shared IOCs from ASEAN community', type: 'iocs', status: 'active', lastFetch: '2024-07-22T14:00:00Z', nextFetch: '2024-07-22T15:00:00Z', indicatorsCount: 89234, newIndicators24h: 156 },
  { id: 'feed-005', sourceId: 'osint-ti-001', name: 'MISP TTPs', description: 'Tactics, Techniques, and Procedures', type: 'ttps', status: 'active', lastFetch: '2024-07-22T14:00:00Z', nextFetch: '2024-07-22T15:00:00Z', indicatorsCount: 3456, newIndicators24h: 8 },
  { id: 'feed-006', sourceId: 'osint-ti-003', name: 'VT Malware Hashes', description: 'Malware file hashes', type: 'hashes', status: 'active', lastFetch: '2024-07-22T14:35:00Z', nextFetch: '2024-07-22T14:45:00Z', indicatorsCount: 2345678, newIndicators24h: 5678 },
  { id: 'feed-007', sourceId: 'osint-ti-004', name: 'URLhaus URLs', description: 'Malicious URLs', type: 'urls', status: 'active', lastFetch: '2024-07-22T14:15:00Z', nextFetch: '2024-07-22T15:15:00Z', indicatorsCount: 456789, newIndicators24h: 2345 },
  { id: 'feed-008', sourceId: 'osint-tech-001', name: 'CERT-ID Advisories', description: 'Official security advisories', type: 'advisories', status: 'active', lastFetch: '2024-07-22T08:00:00Z', nextFetch: '2024-07-23T08:00:00Z', indicatorsCount: 4567, newIndicators24h: 3 },
  { id: 'feed-009', sourceId: 'osint-fin-001', name: 'Phishing URLs', description: 'Confirmed phishing URLs', type: 'phishing', status: 'active', lastFetch: '2024-07-22T14:30:00Z', nextFetch: '2024-07-22T15:30:00Z', indicatorsCount: 234567, newIndicators24h: 1234 },
];

// Helper functions
export const getSourcesByType = (type: OSINTSourceType) => {
  return osintSources.filter(s => s.type === type);
};

export const getSourcesByStatus = (status: OSINTSourceStatus) => {
  return osintSources.filter(s => s.status === status);
};

export const getSourcesByCountry = (countryCode: string) => {
  return osintSources.filter(s => s.aseanCountries.includes(countryCode));
};

export const getOSINTStats = () => {
  const total = osintSources.length;
  const active = osintSources.filter(s => s.status === 'active').length;
  const byType = {
    dark_web: osintSources.filter(s => s.type === 'dark_web').length,
    social_media: osintSources.filter(s => s.type === 'social_media').length,
    threat_intel: osintSources.filter(s => s.type === 'threat_intel').length,
    news: osintSources.filter(s => s.type === 'news').length,
    technical: osintSources.filter(s => s.type === 'technical').length,
    government: osintSources.filter(s => s.type === 'government').length,
    academic: osintSources.filter(s => s.type === 'academic').length,
    financial: osintSources.filter(s => s.type === 'financial').length,
  };
  const totalIndicators = osintSources.reduce((sum, s) => sum + s.totalIndicators, 0);
  const indicators24h = osintSources.reduce((sum, s) => sum + s.indicatorsLast24h, 0);
  const avgReliability = Math.round(osintSources.reduce((sum, s) => sum + s.reliability, 0) / total);
  
  return {
    total,
    active,
    byType,
    totalIndicators,
    indicators24h,
    avgReliability
  };
};

export const getFeedsBySource = (sourceId: string) => {
  return osintFeeds.filter(f => f.sourceId === sourceId);
};

export const getFeedStats = () => {
  const total = osintFeeds.length;
  const active = osintFeeds.filter(f => f.status === 'active').length;
  const totalIndicators = osintFeeds.reduce((sum, f) => sum + f.indicatorsCount, 0);
  const new24h = osintFeeds.reduce((sum, f) => sum + f.newIndicators24h, 0);
  
  return {
    total,
    active,
    totalIndicators,
    new24h
  };
};
