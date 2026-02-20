// National Level Dashboard Data for ASEAN CTI Platform
// Aggregated intelligence across all ASEAN countries

export interface NationalMetrics {
  // Executive KPIs
  executive: {
    overallRiskScore: number; // 0-100
    securityPostureGrade: 'A' | 'B' | 'C' | 'D' | 'F';
    threatLevel: 'critical' | 'high' | 'medium' | 'low';
    activeIncidents: number;
    incidentsTrend: number; // percentage change
    financialAtRisk: number; // in USD
    complianceScore: number; // 0-100
    criticalInfrastructureProtected: number;
    nationalSecurityEvents: number;
  };
  
  // Management Metrics
  management: {
    totalMonitoredEntities: number;
    activeThreatActors: number;
    iocMatches24h: number;
    vulnerabilityExposure: number;
    meanTimeToDetect: number; // hours
    meanTimeToRespond: number; // hours
    incidentResolutionRate: number; // percentage
    openTickets: number;
    escalatedTickets: number;
  };
  
  // Technical Metrics
  technical: {
    totalIOCs: number;
    criticalVulnerabilities: number;
    activeSensors: number;
    detectionRules: number;
    alertVolume24h: number;
    falsePositiveRate: number;
    threatIntelFeeds: number;
    osintSources: number;
  };
}

export interface CountryProfile {
  code: string;
  name: string;
  flag: string;
  riskScore: number;
  threatLevel: 'critical' | 'high' | 'medium' | 'low';
  postureGrade: 'A' | 'B' | 'C' | 'D' | 'F';
  
  // Key metrics
  monitoredEntities: number;
  activeIncidents: number;
  criticalVulns: number;
  iocMatches24h: number;
  
  // Sector breakdown
  sectors: {
    government: number;
    financial: number;
    telecommunications: number;
    energy: number;
    healthcare: number;
    transportation: number;
    manufacturing: number;
    others: number;
  };
  
  // Top threats
  topThreatActors: string[];
  topAttackVectors: string[];
  
  // Trend (last 30 days)
  trend: {
    date: string;
    incidents: number;
    iocs: number;
    riskScore: number;
  }[];
}

export interface SectorAnalysis {
  sector: string;
  icon: string;
  riskScore: number;
  entities: number;
  incidents: number;
  criticalVulns: number;
  avgRemediationTime: number;
  complianceRate: number;
  trend: 'up' | 'down' | 'stable';
  trendValue: number;
}

export interface ThreatLandscape {
  // Threat actor activity
  actorActivity: {
    actorId: string;
    actorName: string;
    threatLevel: 'critical' | 'high' | 'medium' | 'low';
    targetedCountries: string[];
    targetedSectors: string[];
    attackCount30d: number;
    lastSeen: string;
  }[];
  
  // Attack vector distribution
  attackVectors: {
    vector: string;
    count: number;
    percentage: number;
    trend: number;
  }[];
  
  // Malware families
  malwareFamilies: {
    family: string;
    detections: number;
    affectedCountries: string[];
    firstSeen: string;
  }[];
  
  // Emerging threats
  emergingThreats: {
    name: string;
    description: string;
    severity: 'critical' | 'high' | 'medium';
    affectedCountries: string[];
    firstDetected: string;
    recommendation: string;
  }[];
}

export interface PredictiveInsights {
  // Risk predictions
  riskForecast: {
    period: string;
    predictedRisk: number;
    confidence: number;
    factors: string[];
  }[];
  
  // Threat predictions
  threatPredictions: {
    threat: string;
    likelihood: number; // 0-100
    impact: 'critical' | 'high' | 'medium' | 'low';
    timeframe: string;
    indicators: string[];
    mitigation: string;
  }[];
  
  // Anomaly detection
  anomalies: {
    type: string;
    description: string;
    severity: 'critical' | 'high' | 'medium';
    detectedAt: string;
    affectedAssets: string[];
    recommendedAction: string;
  }[];
  
  // Intelligence gaps
  intelligenceGaps: {
    area: string;
    impact: string;
    recommendedCollection: string[];
  }[];
}

export interface CompliancePosture {
  overallScore: number;
  grade: 'A' | 'B' | 'C' | 'D' | 'F';
  
  // Framework compliance
  frameworks: {
    name: string;
    score: number;
    compliant: number;
    partial: number;
    nonCompliant: number;
    trend: number;
  }[];
  
  // Country compliance
  byCountry: {
    country: string;
    score: number;
    criticalGaps: number;
    lastAssessment: string;
  }[];
  
  // Critical findings
  criticalFindings: {
    id: string;
    title: string;
    framework: string;
    severity: 'critical' | 'high' | 'medium';
    affectedEntities: number;
    remediationDeadline: string;
  }[];
}

// Generate national-level aggregated data
export function generateNationalMetrics(): NationalMetrics {
  return {
    executive: {
      overallRiskScore: 67,
      securityPostureGrade: 'C',
      threatLevel: 'high',
      activeIncidents: 23,
      incidentsTrend: -12, // improving
      financialAtRisk: 2840000000, // $2.84B
      complianceScore: 72,
      criticalInfrastructureProtected: 89,
      nationalSecurityEvents: 7
    },
    management: {
      totalMonitoredEntities: 1247,
      activeThreatActors: 18,
      iocMatches24h: 342,
      vulnerabilityExposure: 156,
      meanTimeToDetect: 4.2,
      meanTimeToRespond: 18.5,
      incidentResolutionRate: 84,
      openTickets: 156,
      escalatedTickets: 23
    },
    technical: {
      totalIOCs: 45678,
      criticalVulnerabilities: 89,
      activeSensors: 312,
      detectionRules: 2847,
      alertVolume24h: 1247,
      falsePositiveRate: 12.3,
      threatIntelFeeds: 47,
      osintSources: 156
    }
  };
}

// Generate country profiles for all ASEAN countries
export function generateCountryProfiles(): CountryProfile[] {
  const countries = [
    { code: 'ID', name: 'Indonesia', flag: '🇮🇩' },
    { code: 'SG', name: 'Singapore', flag: '🇸🇬' },
    { code: 'MY', name: 'Malaysia', flag: '🇲🇾' },
    { code: 'TH', name: 'Thailand', flag: '🇹🇭' },
    { code: 'PH', name: 'Philippines', flag: '🇵🇭' },
    { code: 'VN', name: 'Vietnam', flag: '🇻🇳' },
    { code: 'BN', name: 'Brunei', flag: '🇧🇳' },
    { code: 'KH', name: 'Cambodia', flag: '🇰🇭' },
    { code: 'LA', name: 'Laos', flag: '🇱🇦' },
    { code: 'MM', name: 'Myanmar', flag: '🇲🇲' }
  ];
  
  const riskScores = [72, 45, 58, 65, 78, 69, 52, 81, 74, 88];
  const threatLevels: ('critical' | 'high' | 'medium' | 'low')[] = 
    ['high', 'medium', 'medium', 'high', 'high', 'high', 'medium', 'critical', 'high', 'critical'];
  const grades: ('A' | 'B' | 'C' | 'D' | 'F')[] = 
    ['C', 'B', 'C', 'C', 'D', 'C', 'B', 'D', 'D', 'F'];
  
  return countries.map((country, i) => ({
    ...country,
    riskScore: riskScores[i],
    threatLevel: threatLevels[i],
    postureGrade: grades[i],
    monitoredEntities: Math.floor(Math.random() * 200) + 50,
    activeIncidents: Math.floor(Math.random() * 15) + 1,
    criticalVulns: Math.floor(Math.random() * 20) + 2,
    iocMatches24h: Math.floor(Math.random() * 100) + 10,
    sectors: {
      government: Math.floor(Math.random() * 30) + 10,
      financial: Math.floor(Math.random() * 40) + 15,
      telecommunications: Math.floor(Math.random() * 25) + 8,
      energy: Math.floor(Math.random() * 20) + 5,
      healthcare: Math.floor(Math.random() * 35) + 10,
      transportation: Math.floor(Math.random() * 20) + 5,
      manufacturing: Math.floor(Math.random() * 50) + 20,
      others: Math.floor(Math.random() * 30) + 10
    },
    topThreatActors: ['APT29', 'Lazarus Group', 'Kimsuky', 'APT41'].slice(0, Math.floor(Math.random() * 3) + 1),
    topAttackVectors: ['Phishing', 'RDP Exploitation', 'Supply Chain', 'Zero-Day'].slice(0, Math.floor(Math.random() * 3) + 1),
    trend: Array.from({ length: 30 }, (_, j) => ({
      date: new Date(Date.now() - (29 - j) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      incidents: Math.floor(Math.random() * 10) + 1,
      iocs: Math.floor(Math.random() * 50) + 10,
      riskScore: riskScores[i] + Math.floor(Math.random() * 10) - 5
    }))
  }));
}

// Generate sector analysis
export function generateSectorAnalysis(): SectorAnalysis[] {
  const sectors = [
    { name: 'Government & Defense', icon: 'Shield' },
    { name: 'Financial Services', icon: 'Banknote' },
    { name: 'Telecommunications', icon: 'Radio' },
    { name: 'Energy & Utilities', icon: 'Zap' },
    { name: 'Healthcare', icon: 'HeartPulse' },
    { name: 'Transportation', icon: 'Plane' },
    { name: 'Manufacturing', icon: 'Factory' },
    { name: 'Education', icon: 'GraduationCap' }
  ];
  
  return sectors.map(sector => ({
    sector: sector.name,
    icon: sector.icon,
    riskScore: Math.floor(Math.random() * 40) + 40,
    entities: Math.floor(Math.random() * 200) + 50,
    incidents: Math.floor(Math.random() * 50) + 5,
    criticalVulns: Math.floor(Math.random() * 30) + 5,
    avgRemediationTime: Math.floor(Math.random() * 20) + 5,
    complianceRate: Math.floor(Math.random() * 30) + 60,
    trend: Math.random() > 0.5 ? 'up' : Math.random() > 0.5 ? 'down' : 'stable',
    trendValue: Math.floor(Math.random() * 20) + 1
  }));
}

// Generate threat landscape
export function generateThreatLandscape(): ThreatLandscape {
  return {
    actorActivity: [
      {
        actorId: 'apt29',
        actorName: 'APT29 (Cozy Bear)',
        threatLevel: 'critical',
        targetedCountries: ['ID', 'SG', 'MY', 'TH'],
        targetedSectors: ['Government', 'Defense', 'Energy'],
        attackCount30d: 47,
        lastSeen: '2024-01-15'
      },
      {
        actorId: 'lazarus',
        actorName: 'Lazarus Group',
        threatLevel: 'critical',
        targetedCountries: ['SG', 'MY', 'PH', 'VN'],
        targetedSectors: ['Financial', 'Cryptocurrency', 'Gaming'],
        attackCount30d: 38,
        lastSeen: '2024-01-14'
      },
      {
        actorId: 'kimsuky',
        actorName: 'Kimsuky',
        threatLevel: 'high',
        targetedCountries: ['ID', 'PH', 'VN', 'KH'],
        targetedSectors: ['Government', 'Research', 'Think Tanks'],
        attackCount30d: 29,
        lastSeen: '2024-01-13'
      },
      {
        actorId: 'apt41',
        actorName: 'APT41 (Winnti)',
        threatLevel: 'critical',
        targetedCountries: ['SG', 'MY', 'TH', 'VN'],
        targetedSectors: ['Technology', 'Healthcare', 'Telecommunications'],
        attackCount30d: 52,
        lastSeen: '2024-01-15'
      },
      {
        actorId: 'oceanlotus',
        actorName: 'OceanLotus (APT32)',
        threatLevel: 'high',
        targetedCountries: ['VN', 'ID', 'PH', 'MY'],
        targetedSectors: ['Government', 'Human Rights', 'Media'],
        attackCount30d: 31,
        lastSeen: '2024-01-12'
      }
    ],
    
    attackVectors: [
      { vector: 'Phishing', count: 1247, percentage: 34.2, trend: 12 },
      { vector: 'RDP Exploitation', count: 523, percentage: 14.3, trend: -5 },
      { vector: 'Supply Chain', count: 412, percentage: 11.3, trend: 28 },
      { vector: 'Zero-Day Exploits', count: 298, percentage: 8.2, trend: 45 },
      { vector: 'Credential Stuffing', count: 387, percentage: 10.6, trend: 8 },
      { vector: 'Malware Distribution', count: 456, percentage: 12.5, trend: -3 },
      { vector: 'DDoS', count: 198, percentage: 5.4, trend: -15 },
      { vector: 'Insider Threat', count: 134, percentage: 3.7, trend: 5 }
    ],
    
    malwareFamilies: [
      { family: 'QakBot', detections: 2341, affectedCountries: ['ID', 'MY', 'PH', 'TH'], firstSeen: '2023-08-15' },
      { family: 'Emotet', detections: 1876, affectedCountries: ['SG', 'VN', 'ID', 'MY'], firstSeen: '2023-09-20' },
      { family: 'TrickBot', detections: 1543, affectedCountries: ['TH', 'PH', 'VN', 'KH'], firstSeen: '2023-10-05' },
      { family: 'Cobalt Strike', detections: 1234, affectedCountries: ['SG', 'MY', 'ID', 'TH'], firstSeen: '2023-11-12' },
      { family: 'PlugX', detections: 987, affectedCountries: ['VN', 'PH', 'ID', 'MM'], firstSeen: '2023-12-01' }
    ],
    
    emergingThreats: [
      {
        name: 'AI-Enhanced Phishing Campaigns',
        description: 'Threat actors leveraging generative AI to create highly convincing phishing emails in local languages',
        severity: 'high',
        affectedCountries: ['SG', 'MY', 'ID', 'TH', 'PH'],
        firstDetected: '2024-01-10',
        recommendation: 'Implement AI-based email security and user awareness training'
      },
      {
        name: 'Critical Infrastructure Targeting',
        description: 'Increased reconnaissance activity against energy and transportation sectors',
        severity: 'critical',
        affectedCountries: ['ID', 'SG', 'MY', 'VN'],
        firstDetected: '2024-01-08',
        recommendation: 'Enhance network segmentation and implement OT security monitoring'
      },
      {
        name: 'Mobile Banking Trojan Surge',
        description: 'New variants of mobile banking trojans targeting ASEAN financial institutions',
        severity: 'high',
        affectedCountries: ['ID', 'PH', 'VN', 'TH'],
        firstDetected: '2024-01-05',
        recommendation: 'Deploy mobile threat defense and app attestation'
      }
    ]
  };
}

// Generate predictive insights
export function generatePredictiveInsights(): PredictiveInsights {
  return {
    riskForecast: [
      { period: 'Next 7 Days', predictedRisk: 69, confidence: 78, factors: ['Holiday season', 'APT activity spike'] },
      { period: 'Next 30 Days', predictedRisk: 72, confidence: 65, factors: ['Election period', 'Economic tensions'] },
      { period: 'Next 90 Days', predictedRisk: 68, confidence: 52, factors: ['Seasonal patterns', 'Threat actor cycles'] }
    ],
    
    threatPredictions: [
      {
        threat: 'Ransomware Attack on Healthcare',
        likelihood: 72,
        impact: 'critical',
        timeframe: 'Next 30 days',
        indicators: ['Increased scanning', 'Credential sales', 'Affiliate recruitment'],
        mitigation: 'Backup verification, network segmentation, endpoint protection'
      },
      {
        threat: 'Supply Chain Compromise',
        likelihood: 58,
        impact: 'high',
        timeframe: 'Next 60 days',
        indicators: ['Vendor targeting', 'Software update abuse', 'Third-party access'],
        mitigation: 'Vendor risk assessment, SBOM implementation, zero trust'
      },
      {
        threat: 'DDoS Campaign Against Financial Sector',
        likelihood: 45,
        impact: 'high',
        timeframe: 'Next 14 days',
        indicators: ['Botnet growth', 'Stresser service activity', 'Hacktivist chatter'],
        mitigation: 'DDoS protection, traffic scrubbing, incident response plan'
      }
    ],
    
    anomalies: [
      {
        type: 'Unusual Data Exfiltration',
        description: 'Abnormal outbound data transfer detected from 3 government entities',
        severity: 'critical',
        detectedAt: '2024-01-15T08:30:00Z',
        affectedAssets: ['gov-id-001', 'gov-id-002', 'gov-id-003'],
        recommendedAction: 'Immediate investigation and network isolation'
      },
      {
        type: 'Credential Compromise Pattern',
        description: 'Coordinated credential stuffing attack against financial institutions',
        severity: 'high',
        detectedAt: '2024-01-14T14:22:00Z',
        affectedAssets: ['bank-sg-001', 'bank-my-002', 'fintech-id-003'],
        recommendedAction: 'Enable MFA, implement rate limiting, review access logs'
      }
    ],
    
    intelligenceGaps: [
      {
        area: 'Dark Web Monitoring',
        impact: 'Limited visibility into pre-attack planning and credential sales',
        recommendedCollection: ['Expand dark web sources', 'Automated credential monitoring', 'Forum infiltration']
      },
      {
        area: 'OT/ICS Threat Intelligence',
        impact: 'Insufficient coverage of industrial control system threats',
        recommendedCollection: ['ICS-specific feeds', 'Vendor threat sharing', 'OT network monitoring']
      }
    ]
  };
}

// Generate compliance posture
export function generateCompliancePosture(): CompliancePosture {
  return {
    overallScore: 72,
    grade: 'C',
    
    frameworks: [
      { name: 'NIST Cybersecurity Framework', score: 76, compliant: 45, partial: 23, nonCompliant: 12, trend: 5 },
      { name: 'ISO 27001', score: 71, compliant: 38, partial: 28, nonCompliant: 14, trend: 3 },
      { name: 'PCI DSS', score: 82, compliant: 52, partial: 18, nonCompliant: 8, trend: 8 },
      { name: 'PDPA (Data Protection)', score: 68, compliant: 35, partial: 30, nonCompliant: 15, trend: -2 },
      { name: 'CMMC', score: 64, compliant: 28, partial: 35, nonCompliant: 17, trend: 4 }
    ],
    
    byCountry: [
      { country: 'Singapore', score: 88, criticalGaps: 3, lastAssessment: '2024-01-10' },
      { country: 'Malaysia', score: 76, criticalGaps: 7, lastAssessment: '2024-01-08' },
      { country: 'Thailand', score: 71, criticalGaps: 9, lastAssessment: '2024-01-05' },
      { country: 'Indonesia', score: 68, criticalGaps: 12, lastAssessment: '2024-01-12' },
      { country: 'Philippines', score: 64, criticalGaps: 15, lastAssessment: '2024-01-03' },
      { country: 'Vietnam', score: 69, criticalGaps: 10, lastAssessment: '2024-01-07' }
    ],
    
    criticalFindings: [
      {
        id: 'CF-2024-001',
        title: 'Missing Multi-Factor Authentication',
        framework: 'NIST CSF',
        severity: 'critical',
        affectedEntities: 47,
        remediationDeadline: '2024-02-15'
      },
      {
        id: 'CF-2024-002',
        title: 'Unencrypted Data at Rest',
        framework: 'PCI DSS',
        severity: 'critical',
        affectedEntities: 23,
        remediationDeadline: '2024-02-01'
      },
      {
        id: 'CF-2024-003',
        title: 'Insufficient Logging and Monitoring',
        framework: 'ISO 27001',
        severity: 'high',
        affectedEntities: 89,
        remediationDeadline: '2024-03-01'
      },
      {
        id: 'CF-2024-004',
        title: 'Outdated Security Patches',
        framework: 'NIST CSF',
        severity: 'high',
        affectedEntities: 156,
        remediationDeadline: '2024-01-31'
      }
    ]
  };
}

// Generate time series data for charts
export function generateTimeSeriesData(days: number = 30) {
  return Array.from({ length: days }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (days - 1 - i));
    return {
      date: date.toISOString().split('T')[0],
      incidents: Math.floor(Math.random() * 15) + 5,
      iocs: Math.floor(Math.random() * 100) + 50,
      alerts: Math.floor(Math.random() * 200) + 100,
      vulnerabilities: Math.floor(Math.random() * 20) + 5,
      riskScore: Math.floor(Math.random() * 20) + 55
    };
  });
}
