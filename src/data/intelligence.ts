// Cyber Threat Intelligence & OSINT Data Model

export interface ThreatIndicator {
  id: string;
  type: 'ip' | 'domain' | 'hash' | 'url' | 'email' | 'cve';
  value: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  confidence: number;
  firstSeen: string;
  lastSeen: string;
  source: string;
  description: string;
  relatedThreatActors: string[];
}

export interface RiskAssessment {
  overallScore: number; // 0-100
  cyberRisk: number;
  dataPrivacyRisk: number;
  supplyChainRisk: number;
  reputationRisk: number;
  financialRisk: number;
  factors: RiskFactor[];
}

export interface RiskFactor {
  name: string;
  score: number;
  impact: 'critical' | 'high' | 'medium' | 'low';
  description: string;
}

export interface DigitalFootprint {
  domains: DomainInfo[];
  ipAddresses: IPInfo[];
  sslCertificates: SSLInfo[];
  subdomains: string[];
  technologies: Technology[];
  exposedServices: ExposedService[];
}

export interface DomainInfo {
  domain: string;
  registrar: string;
  createdDate: string;
  expiryDate: string;
  dnsRecords: DNSRecord[];
  mxRecords: string[];
  securityFeatures: {
    dnssec: boolean;
    spf: boolean;
    dmarc: boolean;
    dkim: boolean;
  };
}

export interface IPInfo {
  ip: string;
  asn: string;
  isp: string;
  country: string;
  reputation: 'clean' | 'suspicious' | 'malicious';
  threatScore: number;
  openPorts: number[];
  services: string[];
}

export interface SSLInfo {
  domain: string;
  issuer: string;
  validFrom: string;
  validTo: string;
  algorithm: string;
  keyLength: number;
  vulnerabilities: string[];
}

export interface DNSRecord {
  type: string;
  value: string;
  ttl: number;
}

export interface Technology {
  name: string;
  category: string;
  version?: string;
  confidence: number;
}

export interface ExposedService {
  port: number;
  service: string;
  version?: string;
  risk: 'critical' | 'high' | 'medium' | 'low';
}

export interface ThreatActor {
  id: string;
  name: string;
  aliases: string[];
  origin: string;
  motivation: string[];
  targets: string[];
  tactics: string[];
  activeSince: string;
  threatLevel: 'critical' | 'high' | 'medium' | 'low';
}

export interface SecurityIncident {
  id: string;
  date: string;
  type: 'data_breach' | 'ransomware' | 'ddos' | 'phishing' | 'insider_threat' | 'supply_chain';
  severity: 'critical' | 'high' | 'medium' | 'low';
  description: string;
  impact: string;
  affectedRecords?: number;
  source: string;
}

export interface Vulnerability {
  cve: string;
  cvss: number;
  severity: 'critical' | 'high' | 'medium' | 'low';
  title: string;
  description: string;
  affectedSystems: string[];
  publishedDate: string;
  patchedDate?: string;
  exploitAvailable: boolean;
}

export interface SocialMediaIntel {
  platform: string;
  username?: string;
  followers: number;
  posts: number;
  engagement: number;
  sentiment: 'positive' | 'neutral' | 'negative';
  lastActivity: string;
  keyTopics: string[];
}

export interface OSINTSource {
  id: string;
  name: string;
  type: 'dark_web' | 'social_media' | 'forum' | 'pastebin' | 'leak_database' | 'news';
  reliability: number;
  lastUpdate: string;
  dataPoints: number;
}

export interface IntelligenceCompany {
  id: string;
  name: string;
  ticker?: string;
  country: string;
  countryCode: string;
  industry: string;
  sector: string;
  website: string;
  employees: number;
  revenue: number;
  founded: number;
  headquarters: string;
  
  // CTI/OSINT Specific
  threatScore: number;
  riskLevel: 'critical' | 'high' | 'medium' | 'low';
  riskAssessment: RiskAssessment;
  digitalFootprint: DigitalFootprint;
  threatIndicators: ThreatIndicator[];
  threatActors: ThreatActor[];
  securityIncidents: SecurityIncident[];
  vulnerabilities: Vulnerability[];
  socialMediaIntel: SocialMediaIntel[];
  osintSources: OSINTSource[];
  
  // Monitoring
  monitoringStatus: 'active' | 'paused' | 'alert';
  lastScanned: string;
  alertCount: number;
  
  // Tags
  tags: string[];
}

// Sample Threat Actors
export const threatActors: ThreatActor[] = [
  {
    id: 'ta001',
    name: 'Lazarus Group',
    aliases: ['Hidden Cobra', 'APT38', 'Zinc'],
    origin: 'North Korea',
    motivation: ['financial_gain', 'espionage', 'disruption'],
    targets: ['financial', 'cryptocurrency', 'defense', 'government'],
    tactics: ['spear_phishing', 'supply_chain', 'zero_day', 'ransomware'],
    activeSince: '2009',
    threatLevel: 'critical'
  },
  {
    id: 'ta002',
    name: 'APT41',
    aliases: ['Winnti', 'Barium', 'Wicked Panda'],
    origin: 'China',
    motivation: ['espionage', 'financial_gain', 'intellectual_property'],
    targets: ['technology', 'healthcare', 'telecommunications', 'gaming'],
    tactics: ['supply_chain', 'watering_hole', 'credential_harvesting', 'malware'],
    activeSince: '2012',
    threatLevel: 'critical'
  },
  {
    id: 'ta003',
    name: 'FIN7',
    aliases: ['Carbanak', 'Anunak'],
    origin: 'Russia/Eastern Europe',
    motivation: ['financial_gain'],
    targets: ['financial', 'hospitality', 'retail', 'restaurant'],
    tactics: ['spear_phishing', 'pos_malware', 'ransomware', 'social_engineering'],
    activeSince: '2013',
    threatLevel: 'high'
  },
  {
    id: 'ta004',
    name: 'MageCart',
    aliases: ['Threat Group 08', 'TEMP.MageCart'],
    origin: 'Russia',
    motivation: ['financial_gain'],
    targets: ['e-commerce', 'retail', 'hospitality'],
    tactics: ['web_skimming', 'supply_chain', 'credential_theft'],
    activeSince: '2015',
    threatLevel: 'high'
  },
  {
    id: 'ta005',
    name: 'APT29',
    aliases: ['Cozy Bear', 'The Dukes'],
    origin: 'Russia',
    motivation: ['espionage', 'intelligence_gathering'],
    targets: ['government', 'diplomatic', 'think_tank', 'healthcare'],
    tactics: ['spear_phishing', 'zero_day', 'cloud_compromise', 'supply_chain'],
    activeSince: '2008',
    threatLevel: 'critical'
  }
];

// Generate threat indicators for a company
export const generateThreatIndicators = (companyId: string): ThreatIndicator[] => {
  const indicators: ThreatIndicator[] = [];
  const severities: ('critical' | 'high' | 'medium' | 'low')[] = ['critical', 'high', 'medium', 'low'];
  const types: ('ip' | 'domain' | 'hash' | 'url' | 'email' | 'cve')[] = ['ip', 'domain', 'hash', 'url', 'email', 'cve'];
  
  const count = Math.floor(Math.random() * 15) + 5;
  
  for (let i = 0; i < count; i++) {
    const type = types[Math.floor(Math.random() * types.length)];
    const severity = severities[Math.floor(Math.random() * severities.length)];
    
    let value = '';
    switch (type) {
      case 'ip':
        value = `${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}`;
        break;
      case 'domain':
        value = `suspicious-${Math.random().toString(36).substring(7)}.com`;
        break;
      case 'hash':
        value = Array(64).fill(0).map(() => Math.floor(Math.random() * 16).toString(16)).join('');
        break;
      case 'url':
        value = `http://malicious-site-${Math.random().toString(36).substring(7)}.com/phishing`;
        break;
      case 'email':
        value = `phishing${Math.floor(Math.random() * 1000)}@fake-domain.com`;
        break;
      case 'cve':
        value = `CVE-2024-${Math.floor(Math.random() * 9000) + 1000}`;
        break;
    }
    
    indicators.push({
      id: `ioc-${companyId}-${i}`,
      type,
      value,
      severity,
      confidence: Math.floor(Math.random() * 40) + 60,
      firstSeen: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString(),
      lastSeen: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      source: ['VirusTotal', 'AlienVault', 'MISP', 'ThreatConnect', 'Recorded Future'][Math.floor(Math.random() * 5)],
      description: `Suspicious ${type} associated with phishing campaign targeting ${['employees', 'customers', 'partners', 'suppliers'][Math.floor(Math.random() * 4)]}`,
      relatedThreatActors: [threatActors[Math.floor(Math.random() * threatActors.length)].id]
    });
  }
  
  return indicators.sort((a, b) => {
    const severityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
    return severityOrder[a.severity] - severityOrder[b.severity];
  });
};

// Generate risk assessment
export const generateRiskAssessment = (_companyId: string): RiskAssessment => {
  const cyberRisk = Math.floor(Math.random() * 40) + 30;
  const dataPrivacyRisk = Math.floor(Math.random() * 40) + 20;
  const supplyChainRisk = Math.floor(Math.random() * 50) + 25;
  const reputationRisk = Math.floor(Math.random() * 35) + 20;
  const financialRisk = Math.floor(Math.random() * 45) + 25;
  
  const overallScore = Math.round((cyberRisk + dataPrivacyRisk + supplyChainRisk + reputationRisk + financialRisk) / 5);
  
  const factors: RiskFactor[] = [
    {
      name: 'Unpatched Critical Vulnerabilities',
      score: Math.floor(Math.random() * 30) + 10,
      impact: Math.random() > 0.5 ? 'critical' : 'high',
      description: `${Math.floor(Math.random() * 10) + 1} critical CVEs without patches applied`
    },
    {
      name: 'Exposed Sensitive Services',
      score: Math.floor(Math.random() * 25) + 5,
      impact: Math.random() > 0.6 ? 'high' : 'medium',
      description: `RDP/SSH exposed on ${Math.floor(Math.random() * 5) + 1} hosts`
    },
    {
      name: 'Weak SSL/TLS Configuration',
      score: Math.floor(Math.random() * 20) + 5,
      impact: 'medium',
      description: 'Outdated TLS versions and weak cipher suites detected'
    },
    {
      name: 'Data Breach History',
      score: Math.floor(Math.random() * 25) + 10,
      impact: Math.random() > 0.5 ? 'high' : 'medium',
      description: `${Math.floor(Math.random() * 3) + 1} reported breaches in past 3 years`
    },
    {
      name: 'Third-Party Risk',
      score: Math.floor(Math.random() * 30) + 15,
      impact: 'high',
      description: 'High-risk vendors with access to sensitive data'
    },
    {
      name: 'Phishing Susceptibility',
      score: Math.floor(Math.random() * 20) + 10,
      impact: 'medium',
      description: 'Active phishing campaigns targeting employees detected'
    }
  ];
  
  return {
    overallScore,
    cyberRisk,
    dataPrivacyRisk,
    supplyChainRisk,
    reputationRisk,
    financialRisk,
    factors: factors.sort((a, b) => b.score - a.score)
  };
};

// Generate digital footprint
export const generateDigitalFootprint = (companyId: string): DigitalFootprint => {
  const tlds = ['.com', '.co.id', '.co.sg', '.co.th', '.com.my', '.com.ph', '.com.vn'];
  const tld = tlds[Math.floor(Math.random() * tlds.length)];
  
  const domains: DomainInfo[] = [
    {
      domain: `company-${companyId}${tld}`,
      registrar: ['GoDaddy', 'Namecheap', 'Cloudflare', 'AWS Route53'][Math.floor(Math.random() * 4)],
      createdDate: new Date(Date.now() - Math.random() * 20 * 365 * 24 * 60 * 60 * 1000).toISOString(),
      expiryDate: new Date(Date.now() + Math.random() * 5 * 365 * 24 * 60 * 60 * 1000).toISOString(),
      dnsRecords: [
        { type: 'A', value: `${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}`, ttl: 300 },
        { type: 'MX', value: '10 mail.company.com', ttl: 3600 },
        { type: 'TXT', value: 'v=spf1 include:_spf.google.com ~all', ttl: 3600 },
      ],
      mxRecords: ['mail.company.com', 'alt-mail.company.com'],
      securityFeatures: {
        dnssec: Math.random() > 0.7,
        spf: Math.random() > 0.3,
        dmarc: Math.random() > 0.5,
        dkim: Math.random() > 0.4
      }
    }
  ];
  
  const ipAddresses: IPInfo[] = Array(Math.floor(Math.random() * 8) + 3).fill(0).map(() => ({
    ip: `${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}`,
    asn: `AS${Math.floor(Math.random() * 60000) + 1000}`,
    isp: ['Amazon AWS', 'Google Cloud', 'Microsoft Azure', 'Alibaba Cloud', 'Telkom Indonesia'][Math.floor(Math.random() * 5)],
    country: ['ID', 'SG', 'US', 'JP', 'AU'][Math.floor(Math.random() * 5)],
    reputation: Math.random() > 0.8 ? 'suspicious' : Math.random() > 0.95 ? 'malicious' : 'clean',
    threatScore: Math.floor(Math.random() * 50),
    openPorts: [80, 443, 22, 3389, 3306, 5432, 27017].filter(() => Math.random() > 0.5),
    services: ['HTTP', 'HTTPS', 'SSH', 'RDP', 'MySQL', 'PostgreSQL'].filter(() => Math.random() > 0.5)
  }));
  
  const sslCertificates: SSLInfo[] = [
    {
      domain: domains[0].domain,
      issuer: ['DigiCert', 'Let\'s Encrypt', 'GlobalSign', 'Sectigo'][Math.floor(Math.random() * 4)],
      validFrom: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
      validTo: new Date(Date.now() + Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
      algorithm: ['RSA 2048', 'RSA 4096', 'ECDSA P-256'][Math.floor(Math.random() * 3)],
      keyLength: [2048, 4096][Math.floor(Math.random() * 2)],
      vulnerabilities: Math.random() > 0.7 ? ['Heartbleed', 'POODLE'].filter(() => Math.random() > 0.5) : []
    }
  ];
  
  const subdomains = [
    'www', 'mail', 'api', 'admin', 'portal', 'cdn', 'blog', 'shop', 
    'support', 'dev', 'staging', 'vpn', 'remote', 'ftp'
  ].filter(() => Math.random() > 0.6);
  
  const technologies: Technology[] = [
    { name: 'Apache', category: 'Web Server', version: '2.4.41', confidence: 95 },
    { name: 'Nginx', category: 'Web Server', version: '1.18.0', confidence: 85 },
    { name: 'PHP', category: 'Programming Language', version: '7.4.3', confidence: 90 },
    { name: 'MySQL', category: 'Database', version: '8.0.25', confidence: 80 },
    { name: 'WordPress', category: 'CMS', version: '5.8.1', confidence: 75 },
    { name: 'jQuery', category: 'JavaScript Library', version: '3.6.0', confidence: 95 },
    { name: 'Bootstrap', category: 'CSS Framework', version: '4.6.0', confidence: 90 },
    { name: 'Cloudflare', category: 'CDN/WAF', confidence: 85 },
  ].filter(() => Math.random() > 0.4);
  
  const exposedServices: ExposedService[] = ([
    { port: 22, service: 'SSH', version: 'OpenSSH 8.2', risk: 'medium' as const },
    { port: 3389, service: 'RDP', risk: 'high' as const },
    { port: 3306, service: 'MySQL', risk: 'critical' as const },
    { port: 5432, service: 'PostgreSQL', risk: 'critical' as const },
    { port: 27017, service: 'MongoDB', risk: 'critical' as const },
    { port: 6379, service: 'Redis', risk: 'high' as const },
    { port: 9200, service: 'Elasticsearch', risk: 'high' as const },
  ] as ExposedService[]).filter(() => Math.random() > 0.6);
  
  return {
    domains,
    ipAddresses,
    sslCertificates,
    subdomains,
    technologies,
    exposedServices
  };
};

// Generate security incidents
export const generateSecurityIncidents = (companyId: string): SecurityIncident[] => {
  const incidents: SecurityIncident[] = [];
  const types: ('data_breach' | 'ransomware' | 'ddos' | 'phishing' | 'insider_threat' | 'supply_chain')[] = 
    ['data_breach', 'ransomware', 'ddos', 'phishing', 'insider_threat', 'supply_chain'];
  
  const count = Math.floor(Math.random() * 5);
  
  for (let i = 0; i < count; i++) {
    const type = types[Math.floor(Math.random() * types.length)];
    const severity: ('critical' | 'high' | 'medium' | 'low') = 
      Math.random() > 0.7 ? 'critical' : Math.random() > 0.5 ? 'high' : 'medium';
    
    const descriptions: Record<string, string> = {
      data_breach: 'Unauthorized access to customer database containing PII',
      ransomware: 'Systems encrypted by ransomware gang demanding payment',
      ddos: 'Distributed denial of service attack affecting web services',
      phishing: 'Targeted phishing campaign against executive team',
      insider_threat: 'Employee data exfiltration detected',
      supply_chain: 'Compromised vendor led to network infiltration'
    };
    
    incidents.push({
      id: `inc-${companyId}-${i}`,
      date: new Date(Date.now() - Math.random() * 1095 * 24 * 60 * 60 * 1000).toISOString(),
      type,
      severity,
      description: descriptions[type],
      impact: severity === 'critical' ? 'Business operations severely disrupted' : 
              severity === 'high' ? 'Significant data exposure' : 'Limited impact contained',
      affectedRecords: type === 'data_breach' ? Math.floor(Math.random() * 1000000) + 10000 : undefined,
      source: ['Internal Security Team', 'External Researcher', 'Law Enforcement', 'Media Report'][Math.floor(Math.random() * 4)]
    });
  }
  
  return incidents.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

// Generate vulnerabilities
export const generateVulnerabilities = (_companyId: string): Vulnerability[] => {
  const vulns: Vulnerability[] = [];
  const cves = [
    { cve: 'CVE-2024-21762', cvss: 9.8, title: 'Fortinet FortiOS Out-of-bounds Write' },
    { cve: 'CVE-2024-21413', cvss: 9.8, title: 'Microsoft Outlook Remote Code Execution' },
    { cve: 'CVE-2024-1086', cvss: 7.8, title: 'Linux Kernel Use-After-Free' },
    { cve: 'CVE-2024-3400', cvss: 10.0, title: 'Palo Alto PAN-OS Command Injection' },
    { cve: 'CVE-2024-3094', cvss: 10.0, title: 'XZ Utils Backdoor' },
    { cve: 'CVE-2024-21626', cvss: 8.6, title: 'runc Container Escape' },
    { cve: 'CVE-2024-23897', cvss: 9.8, title: 'Jenkins Arbitrary File Read' },
    { cve: 'CVE-2024-22243', cvss: 8.2, title: 'Spring Framework URL Parsing' },
  ];
  
  const count = Math.floor(Math.random() * 6) + 2;
  
  for (let i = 0; i < count; i++) {
    const cveData = cves[Math.floor(Math.random() * cves.length)];
    const severity: ('critical' | 'high' | 'medium' | 'low') = 
      cveData.cvss >= 9.0 ? 'critical' : cveData.cvss >= 7.0 ? 'high' : 'medium';
    
    vulns.push({
      cve: cveData.cve,
      cvss: cveData.cvss,
      severity,
      title: cveData.title,
      description: `A vulnerability in ${['web application', 'network service', 'operating system', 'third-party library'][Math.floor(Math.random() * 4)]} that could allow ${['remote code execution', 'privilege escalation', 'information disclosure', 'denial of service'][Math.floor(Math.random() * 4)]}.`,
      affectedSystems: ['Web Server', 'Database', 'API Gateway', 'Mail Server'].filter(() => Math.random() > 0.5),
      publishedDate: new Date(Date.now() - Math.random() * 180 * 24 * 60 * 60 * 1000).toISOString(),
      patchedDate: Math.random() > 0.6 ? new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString() : undefined,
      exploitAvailable: Math.random() > 0.5
    });
  }
  
  return vulns.sort((a, b) => b.cvss - a.cvss);
};

// Generate social media intel
export const generateSocialMediaIntel = (companyId: string): SocialMediaIntel[] => {
  const platforms = ['LinkedIn', 'Twitter', 'Facebook', 'Instagram', 'YouTube'];
  
  return platforms.filter(() => Math.random() > 0.3).map(platform => ({
    platform,
    username: platform === 'LinkedIn' ? 'company-official' : `@company_${companyId}`,
    followers: Math.floor(Math.random() * 500000) + 10000,
    posts: Math.floor(Math.random() * 5000) + 100,
    engagement: Math.random() * 5 + 1,
    sentiment: Math.random() > 0.6 ? 'positive' : Math.random() > 0.4 ? 'neutral' : 'negative',
    lastActivity: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
    keyTopics: ['Cybersecurity', 'Data Privacy', 'Digital Transformation', 'Cloud Migration'].filter(() => Math.random() > 0.5)
  }));
};

// Generate OSINT sources
export const generateOSINTSources = (_companyId: string): OSINTSource[] => {
  const sources: OSINTSource[] = [
    {
      id: 'src001',
      name: 'Dark Web Forums',
      type: 'dark_web',
      reliability: 75,
      lastUpdate: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
      dataPoints: Math.floor(Math.random() * 500) + 50
    },
    {
      id: 'src002',
      name: 'Social Media Monitoring',
      type: 'social_media',
      reliability: 85,
      lastUpdate: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000).toISOString(),
      dataPoints: Math.floor(Math.random() * 2000) + 500
    },
    {
      id: 'src003',
      name: 'Pastebin Scrapers',
      type: 'pastebin',
      reliability: 60,
      lastUpdate: new Date(Date.now() - Math.random() * 3 * 24 * 60 * 60 * 1000).toISOString(),
      dataPoints: Math.floor(Math.random() * 100) + 10
    },
    {
      id: 'src004',
      name: 'Breach Databases',
      type: 'leak_database',
      reliability: 90,
      lastUpdate: new Date(Date.now() - Math.random() * 14 * 24 * 60 * 60 * 1000).toISOString(),
      dataPoints: Math.floor(Math.random() * 50) + 5
    },
    {
      id: 'src005',
      name: 'Security Forums',
      type: 'forum',
      reliability: 80,
      lastUpdate: new Date(Date.now() - Math.random() * 5 * 24 * 60 * 60 * 1000).toISOString(),
      dataPoints: Math.floor(Math.random() * 300) + 50
    },
    {
      id: 'src006',
      name: 'News Aggregators',
      type: 'news',
      reliability: 95,
      lastUpdate: new Date(Date.now() - Math.random() * 2 * 24 * 60 * 60 * 1000).toISOString(),
      dataPoints: Math.floor(Math.random() * 1000) + 200
    }
  ];
  
  return sources.filter(() => Math.random() > 0.2);
};

// Generate complete intelligence company
export const generateIntelligenceCompany = (baseCompany: any): IntelligenceCompany => {
  const threatIndicators = generateThreatIndicators(baseCompany.id);
  const riskAssessment = generateRiskAssessment(baseCompany.id);
  const digitalFootprint = generateDigitalFootprint(baseCompany.id);
  const securityIncidents = generateSecurityIncidents(baseCompany.id);
  const vulnerabilities = generateVulnerabilities(baseCompany.id);
  const socialMediaIntel = generateSocialMediaIntel(baseCompany.id);
  const osintSources = generateOSINTSources(baseCompany.id);
  
  // Calculate threat score based on various factors
  const threatScore = Math.round(
    (riskAssessment.overallScore * 0.3) +
    (threatIndicators.filter(i => i.severity === 'critical').length * 5) +
    (securityIncidents.filter(i => i.severity === 'critical').length * 10) +
    (vulnerabilities.filter(v => v.severity === 'critical').length * 8) +
    (digitalFootprint.exposedServices.filter(s => s.risk === 'critical').length * 5)
  );
  
  const riskLevel: ('critical' | 'high' | 'medium' | 'low') = 
    threatScore >= 80 ? 'critical' : 
    threatScore >= 60 ? 'high' : 
    threatScore >= 40 ? 'medium' : 'low';
  
  return {
    ...baseCompany,
    threatScore: Math.min(threatScore, 100),
    riskLevel,
    riskAssessment,
    digitalFootprint,
    threatIndicators,
    threatActors: threatActors.filter(() => Math.random() > 0.6),
    securityIncidents,
    vulnerabilities,
    socialMediaIntel,
    osintSources,
    monitoringStatus: Math.random() > 0.8 ? 'alert' : Math.random() > 0.3 ? 'active' : 'paused',
    lastScanned: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
    alertCount: threatIndicators.filter(i => i.severity === 'critical' || i.severity === 'high').length,
    tags: ['financial', 'critical-infrastructure', 'data-rich', 'publicly-traded'].filter(() => Math.random() > 0.5)
  };
};

// Export intelligence data
import { companies } from './companies';

export const intelligenceCompanies: IntelligenceCompany[] = companies.map(generateIntelligenceCompany);

// Helper functions
export const getCompaniesByRiskLevel = (level: 'critical' | 'high' | 'medium' | 'low') => {
  return intelligenceCompanies.filter(c => c.riskLevel === level);
};

export const getCompaniesWithActiveAlerts = () => {
  return intelligenceCompanies.filter(c => c.alertCount > 0).sort((a, b) => b.alertCount - a.alertCount);
};

export const getRecentThreatIndicators = (days: number = 7) => {
  const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
  return intelligenceCompanies.flatMap(c => 
    c.threatIndicators.filter(i => new Date(i.lastSeen).getTime() > cutoff)
  );
};

export const getCriticalVulnerabilities = () => {
  return intelligenceCompanies.flatMap(c => 
    c.vulnerabilities.filter(v => v.severity === 'critical' && !v.patchedDate)
  );
};

export const getThreatStats = () => {
  const totalIndicators = intelligenceCompanies.reduce((sum, c) => sum + c.threatIndicators.length, 0);
  const criticalIndicators = intelligenceCompanies.reduce(
    (sum, c) => sum + c.threatIndicators.filter(i => i.severity === 'critical').length, 0
  );
  const totalIncidents = intelligenceCompanies.reduce((sum, c) => sum + c.securityIncidents.length, 0);
  const unpatchedVulns = intelligenceCompanies.reduce(
    (sum, c) => sum + c.vulnerabilities.filter(v => !v.patchedDate).length, 0
  );
  
  return {
    totalCompanies: intelligenceCompanies.length,
    companiesAtRisk: intelligenceCompanies.filter(c => c.riskLevel === 'critical' || c.riskLevel === 'high').length,
    totalIndicators,
    criticalIndicators,
    totalIncidents,
    unpatchedVulns,
    activeAlerts: intelligenceCompanies.reduce((sum, c) => sum + c.alertCount, 0)
  };
};
