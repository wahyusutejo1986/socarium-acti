// Security Incidents Data

export interface Incident {
  id: string;
  title: string;
  description: string;
  type: 'data_breach' | 'ransomware' | 'ddos' | 'phishing' | 'insider_threat' | 'supply_chain' | 'malware' | 'apt';
  severity: 'critical' | 'high' | 'medium' | 'low';
  status: 'new' | 'investigating' | 'contained' | 'resolved' | 'closed';
  dateDiscovered: string;
  dateResolved?: string;
  affectedCompany: string;
  companyId: string;
  country: string;
  countryCode: string;
  
  // Impact metrics
  affectedUsers?: number;
  affectedRecords?: number;
  financialImpact?: number; // in USD
  downtime?: number; // in hours
  
  // Technical details
  attackVector: string;
  threatActor?: string;
  iocs: string[];
  mitreTactics: string[];
  
  // Response
  assignedTeam: string;
  responseLead: string;
  containmentActions: string[];
  lessonsLearned?: string;
  
  // Sources
  sources: string[];
  references: string[];
}

export const securityIncidents: Incident[] = [
  {
    id: 'INC-2024-001',
    title: 'Ransomware Attack on Banking Infrastructure',
    description: 'Lazarus Group deployed ransomware across multiple banking systems, encrypting critical customer databases and payment processing infrastructure. Attack initiated via spear-phishing campaign targeting IT administrators.',
    type: 'ransomware',
    severity: 'critical',
    status: 'contained',
    dateDiscovered: '2024-01-15T08:30:00Z',
    dateResolved: '2024-01-18T16:45:00Z',
    affectedCompany: 'Bank Central Asia',
    companyId: '1',
    country: 'Indonesia',
    countryCode: 'ID',
    affectedUsers: 2500000,
    affectedRecords: 8500000,
    financialImpact: 12500000,
    downtime: 72,
    attackVector: 'Spear Phishing → Credential Harvesting → Lateral Movement',
    threatActor: 'Lazarus Group',
    iocs: ['192.168.100.45', 'malicious-bca-update.com', 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0'],
    mitreTactics: ['Initial Access', 'Execution', 'Persistence', 'Defense Evasion', 'Credential Access', 'Lateral Movement', 'Exfiltration'],
    assignedTeam: 'Incident Response Team Alpha',
    responseLead: 'Ahmad Wijaya',
    containmentActions: [
      'Isolated affected systems from network',
      'Revoked compromised admin credentials',
      'Deployed endpoint detection and response',
      'Restored from clean backups',
      'Implemented additional MFA requirements'
    ],
    lessonsLearned: 'Need for enhanced email filtering and improved backup strategies. Staff training on phishing recognition critical.',
    sources: ['Internal Security Team', 'FBI Cyber Division'],
    references: ['https://www.fbi.gov/cyber', 'https://www.cert.org']
  },
  {
    id: 'INC-2024-002',
    title: 'Data Breach - Customer PII Exposed',
    description: 'Unauthorized access to customer database through vulnerable API endpoint. Attacker exfiltrated personal information including names, addresses, phone numbers, and partial credit card data.',
    type: 'data_breach',
    severity: 'high',
    status: 'resolved',
    dateDiscovered: '2024-02-03T14:20:00Z',
    dateResolved: '2024-02-28T09:00:00Z',
    affectedCompany: 'Singapore Telecommunications',
    companyId: '13',
    country: 'Singapore',
    countryCode: 'SG',
    affectedUsers: 570000,
    affectedRecords: 1250000,
    financialImpact: 3500000,
    attackVector: 'API Vulnerability (CVE-2023-44487) → Unauthorized Access → Data Exfiltration',
    iocs: ['45.142.212.89', 'api-singtel-backup.xyz'],
    mitreTactics: ['Initial Access', 'Collection', 'Exfiltration'],
    assignedTeam: 'Data Protection Team',
    responseLead: 'Sarah Chen',
    containmentActions: [
      'Patched vulnerable API endpoint',
      'Reset all customer passwords',
      'Implemented rate limiting',
      'Enhanced API authentication',
      'Notified affected customers'
    ],
    lessonsLearned: 'Regular API security audits needed. Implement defense-in-depth for sensitive data access.',
    sources: ['External Security Researcher', 'PDPC Notification'],
    references: ['https://www.pdpc.gov.sg']
  },
  {
    id: 'INC-2024-003',
    title: 'Supply Chain Compromise - Software Update',
    description: 'Malicious code injected into legitimate software update package. Compromised update distributed to approximately 15,000 enterprise customers before detection.',
    type: 'supply_chain',
    severity: 'critical',
    status: 'investigating',
    dateDiscovered: '2024-03-12T06:15:00Z',
    affectedCompany: 'FPT Corporation',
    companyId: '38',
    country: 'Vietnam',
    countryCode: 'VN',
    affectedUsers: 15000,
    financialImpact: 8000000,
    attackVector: 'Compromised Build Pipeline → Malicious Code Injection → Software Distribution',
    threatActor: 'APT41',
    iocs: ['update.fpt-software.vn', '8f7e6d5c4b3a2918f7e6d5c4b3a2918f7e6d5c4b3a2918f7e6d5c4b3a2918f7e6'],
    mitreTactics: ['Initial Access', 'Execution', 'Persistence', 'Defense Evasion'],
    assignedTeam: 'Supply Chain Security Team',
    responseLead: 'Nguyen Van Duc',
    containmentActions: [
      'Revoked compromised update signing certificate',
      'Released clean update (v2.4.1)',
      'Notified all affected customers',
      'Engaged third-party forensics',
      'Implemented code signing verification'
    ],
    sources: ['Customer Report', 'Internal Monitoring'],
    references: ['https://www.fpt.com.vn/security']
  },
  {
    id: 'INC-2024-004',
    title: 'DDoS Attack - Banking Services Disruption',
    description: 'Coordinated DDoS attack targeting online banking services. Peak traffic reached 850 Gbps, causing service outages for approximately 6 hours during business hours.',
    type: 'ddos',
    severity: 'high',
    status: 'resolved',
    dateDiscovered: '2024-03-28T09:30:00Z',
    dateResolved: '2024-03-28T15:45:00Z',
    affectedCompany: 'Maybank',
    companyId: '19',
    country: 'Malaysia',
    countryCode: 'MY',
    affectedUsers: 4500000,
    downtime: 6,
    attackVector: 'Volumetric DDoS (UDP Amplification) + Application Layer Attacks',
    iocs: ['Multiple botnet IPs', 'Mirai variant signatures'],
    mitreTactics: ['Impact'],
    assignedTeam: 'Network Security Team',
    responseLead: 'Mohd Rahman',
    containmentActions: [
      'Activated DDoS mitigation service',
      'Traffic scrubbing via upstream provider',
      'Implemented emergency rate limiting',
      'Coordinated with national CERT',
      'Enhanced WAF rules'
    ],
    lessonsLearned: 'Need for always-on DDoS protection. Improved capacity planning required.',
    sources: ['Network Monitoring', 'MyCERT'],
    references: ['https://www.mycert.org.my']
  },
  {
    id: 'INC-2024-005',
    title: 'Insider Threat - Data Exfiltration',
    description: 'Disgruntled employee with privileged access exfiltrated proprietary trading algorithms and customer data over a 3-month period before detection.',
    type: 'insider_threat',
    severity: 'high',
    status: 'closed',
    dateDiscovered: '2024-04-05T11:00:00Z',
    dateResolved: '2024-05-20T14:30:00Z',
    affectedCompany: 'DBS Group',
    companyId: '13',
    country: 'Singapore',
    countryCode: 'SG',
    affectedRecords: 50000,
    financialImpact: 15000000,
    attackVector: 'Legitimate Access Abuse → Data Collection → Exfiltration via Cloud Storage',
    iocs: ['personal-cloud-storage.xyz', 'employee-device-uuid'],
    mitreTactics: ['Collection', 'Exfiltration'],
    assignedTeam: 'Insider Threat Team',
    responseLead: 'Lim Wei Ling',
    containmentActions: [
      'Terminated employee access immediately',
      'Forensic imaging of all devices',
      'Reviewed DLP policies',
      'Enhanced user activity monitoring',
      'Legal action initiated'
    ],
    lessonsLearned: 'Privileged access monitoring critical. Need for enhanced DLP on cloud services.',
    sources: ['DLP Alert', 'HR Report'],
    references: ['https://www.dbs.com/security']
  },
  {
    id: 'INC-2024-006',
    title: 'Advanced Persistent Threat - Government Target',
    description: 'APT29 conducted long-term espionage campaign against government-affiliated energy company. Maintained persistence for 8 months, exfiltrating strategic planning documents.',
    type: 'apt',
    severity: 'critical',
    status: 'contained',
    dateDiscovered: '2024-05-18T07:45:00Z',
    affectedCompany: 'Petronas Chemicals',
    companyId: '23',
    country: 'Malaysia',
    countryCode: 'MY',
    affectedRecords: 25000,
    financialImpact: 5000000,
    attackVector: 'Spear Phishing → Cobalt Strike → Persistence → Data Exfiltration',
    threatActor: 'APT29 (Cozy Bear)',
    iocs: ['185.220.101.42', 'petronas-docs-share.com', 'f8e7d6c5b4a3928f7e6d5c4b3a2918f7e6d5c4b3a2918f7e6d5c4b3a2918f7e6'],
    mitreTactics: ['Initial Access', 'Execution', 'Persistence', 'Defense Evasion', 'Credential Access', 'Discovery', 'Collection', 'Command and Control', 'Exfiltration'],
    assignedTeam: 'APT Response Team',
    responseLead: 'Kamal Hassan',
    containmentActions: [
      'Full network segmentation implemented',
      'Complete credential reset across environment',
      'Deployed advanced threat hunting',
      'Engaged national cybersecurity agency',
      'Enhanced email security controls'
    ],
    lessonsLearned: 'Long-dwell time APTs require advanced detection capabilities. Threat hunting essential.',
    sources: ['Threat Hunting Team', 'National Cyber Security Agency'],
    references: ['https://www.mycert.org.my', 'https://www.cisa.gov']
  },
  {
    id: 'INC-2024-007',
    title: 'Phishing Campaign - Executive Targeting',
    description: 'Sophisticated BEC campaign targeting C-suite executives. Attackers used lookalike domains and social engineering to attempt wire fraud.',
    type: 'phishing',
    severity: 'medium',
    status: 'resolved',
    dateDiscovered: '2024-06-02T10:30:00Z',
    dateResolved: '2024-06-05T16:00:00Z',
    affectedCompany: 'Ayala Corporation',
    companyId: '31',
    country: 'Philippines',
    countryCode: 'PH',
    attackVector: 'Domain Spoofing → Social Engineering → Wire Fraud Attempt',
    iocs: ['ayala-corp-ph.com', 'ceo-ayala@ayala-corp-ph.com'],
    mitreTactics: ['Initial Access', 'Credential Access'],
    assignedTeam: 'Fraud Prevention Team',
    responseLead: 'Maria Santos',
    containmentActions: [
      'Blocked malicious domains',
      'Enhanced email authentication (DMARC)',
      'Executive security awareness training',
      'Implemented wire transfer verification',
      'Reported to law enforcement'
    ],
    lessonsLearned: 'Executive protection critical. Financial transaction verification processes need strengthening.',
    sources: ['Email Security Gateway', 'Employee Report'],
    references: ['https://www.ayala.com.ph']
  },
  {
    id: 'INC-2024-008',
    title: 'Malware Outbreak - POS Systems',
    description: 'MageCart skimming malware discovered on e-commerce platform. Malicious JavaScript injected into checkout pages, harvesting payment card data for 2 weeks.',
    type: 'malware',
    severity: 'high',
    status: 'resolved',
    dateDiscovered: '2024-06-20T13:15:00Z',
    dateResolved: '2024-07-10T09:30:00Z',
    affectedCompany: 'CP All (7-Eleven Thailand)',
    companyId: '26',
    country: 'Thailand',
    countryCode: 'TH',
    affectedUsers: 125000,
    affectedRecords: 125000,
    financialImpact: 2800000,
    attackVector: 'Compromised Third-Party Library → JavaScript Injection → Card Skimming',
    threatActor: 'MageCart',
    iocs: ['cdn-analytics-track.com', 'checkout-helper.js'],
    mitreTactics: ['Initial Access', 'Execution', 'Collection', 'Exfiltration'],
    assignedTeam: 'E-commerce Security Team',
    responseLead: 'Somchai Jaidee',
    containmentActions: [
      'Removed malicious code from checkout',
      'Implemented Subresource Integrity (SRI)',
      'Enhanced CSP headers',
      'Notified affected customers',
      'Coordinated with payment processors'
    ],
    lessonsLearned: 'Third-party script security critical. SRI implementation essential for external resources.',
    sources: ['Customer Report', 'Security Scan'],
    references: ['https://www.cpall.co.th']
  },
  {
    id: 'INC-2024-009',
    title: 'Zero-Day Exploit - Web Application',
    description: 'Critical zero-day vulnerability in customer portal exploited in the wild. Attackers gained unauthorized access to customer accounts.',
    type: 'data_breach',
    severity: 'critical',
    status: 'investigating',
    dateDiscovered: '2024-07-08T05:00:00Z',
    affectedCompany: 'Grab',
    companyId: 'grab-001',
    country: 'Singapore',
    countryCode: 'SG',
    affectedUsers: 890000,
    affectedRecords: 1200000,
    financialImpact: 6000000,
    attackVector: 'Zero-Day (CVE-2024-XXXX) → Remote Code Execution → Account Takeover',
    iocs: ['Exploit kit IPs', 'Web shell signatures'],
    mitreTactics: ['Initial Access', 'Execution', 'Credential Access', 'Lateral Movement'],
    assignedTeam: 'Application Security Team',
    responseLead: 'Tan Wei Ming',
    containmentActions: [
      'Emergency patch deployment',
      'Forced password reset for all users',
      'Enhanced WAF rules',
      'Engaged vendor for root cause analysis',
      'Implemented additional monitoring'
    ],
    sources: ['Bug Bounty Program', 'External Researcher'],
    references: ['https://hackerone.com/grab']
  },
  {
    id: 'INC-2024-010',
    title: 'Cloud Misconfiguration - Data Exposure',
    description: 'Publicly accessible S3 bucket containing sensitive customer data discovered during security audit. Data exposed for unknown duration.',
    type: 'data_breach',
    severity: 'high',
    status: 'resolved',
    dateDiscovered: '2024-07-22T09:00:00Z',
    dateResolved: '2024-07-22T11:30:00Z',
    affectedCompany: 'Tokopedia',
    companyId: 'tkp-001',
    country: 'Indonesia',
    countryCode: 'ID',
    affectedRecords: 91000000,
    attackVector: 'S3 Bucket Misconfiguration → Public Data Exposure',
    iocs: ['s3://tokopedia-customer-data-backup'],
    mitreTactics: ['Collection'],
    assignedTeam: 'Cloud Security Team',
    responseLead: 'Budi Santoso',
    containmentActions: [
      'Immediately restricted S3 bucket access',
      'Reviewed all cloud storage configurations',
      'Implemented automated compliance scanning',
      'Enhanced IAM policies',
      'Conducted full cloud security audit'
    ],
    lessonsLearned: 'Automated cloud security posture management essential. Regular audits critical.',
    sources: ['Security Audit', 'External Researcher'],
    references: ['https://www.tokopedia.com']
  }
];

// Helper functions
export const getIncidentsByStatus = (status: Incident['status']) => {
  return securityIncidents.filter(i => i.status === status);
};

export const getIncidentsBySeverity = (severity: Incident['severity']) => {
  return securityIncidents.filter(i => i.severity === severity);
};

export const getIncidentsByType = (type: Incident['type']) => {
  return securityIncidents.filter(i => i.type === type);
};

export const getIncidentsByCompany = (companyId: string) => {
  return securityIncidents.filter(i => i.companyId === companyId);
};

export const getIncidentStats = () => {
  const total = securityIncidents.length;
  const byStatus = {
    new: securityIncidents.filter(i => i.status === 'new').length,
    investigating: securityIncidents.filter(i => i.status === 'investigating').length,
    contained: securityIncidents.filter(i => i.status === 'contained').length,
    resolved: securityIncidents.filter(i => i.status === 'resolved').length,
    closed: securityIncidents.filter(i => i.status === 'closed').length,
  };
  const bySeverity = {
    critical: securityIncidents.filter(i => i.severity === 'critical').length,
    high: securityIncidents.filter(i => i.severity === 'high').length,
    medium: securityIncidents.filter(i => i.severity === 'medium').length,
    low: securityIncidents.filter(i => i.severity === 'low').length,
  };
  const byType = {
    data_breach: securityIncidents.filter(i => i.type === 'data_breach').length,
    ransomware: securityIncidents.filter(i => i.type === 'ransomware').length,
    ddos: securityIncidents.filter(i => i.type === 'ddos').length,
    phishing: securityIncidents.filter(i => i.type === 'phishing').length,
    insider_threat: securityIncidents.filter(i => i.type === 'insider_threat').length,
    supply_chain: securityIncidents.filter(i => i.type === 'supply_chain').length,
    malware: securityIncidents.filter(i => i.type === 'malware').length,
    apt: securityIncidents.filter(i => i.type === 'apt').length,
  };
  
  const totalFinancialImpact = securityIncidents.reduce((sum, i) => sum + (i.financialImpact || 0), 0);
  const totalAffectedUsers = securityIncidents.reduce((sum, i) => sum + (i.affectedUsers || 0), 0);
  const totalAffectedRecords = securityIncidents.reduce((sum, i) => sum + (i.affectedRecords || 0), 0);
  
  return {
    total,
    byStatus,
    bySeverity,
    byType,
    totalFinancialImpact,
    totalAffectedUsers,
    totalAffectedRecords,
    openIncidents: byStatus.new + byStatus.investigating + byStatus.contained,
  };
};

export const getRecentIncidents = (days: number = 30) => {
  const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
  return securityIncidents
    .filter(i => new Date(i.dateDiscovered).getTime() > cutoff)
    .sort((a, b) => new Date(b.dateDiscovered).getTime() - new Date(a.dateDiscovered).getTime());
};
