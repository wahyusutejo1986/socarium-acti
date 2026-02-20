// Monitoring Data - Real-time monitoring, alerts, and sensor data

export type AlertSeverity = 'critical' | 'high' | 'medium' | 'low' | 'info';
export type AlertStatus = 'new' | 'acknowledged' | 'investigating' | 'resolved' | 'false_positive';
export type AlertCategory = 'malware' | 'intrusion' | 'data_exfiltration' | 'phishing' | 'anomaly' | 'policy_violation' | 'reconnaissance' | 'ddos';
export type SensorType = 'network' | 'endpoint' | 'cloud' | 'web' | 'email' | 'identity';
export type SensorStatus = 'online' | 'offline' | 'degraded' | 'maintenance';

export interface Alert {
  id: string;
  title: string;
  description: string;
  severity: AlertSeverity;
  status: AlertStatus;
  category: AlertCategory;
  
  // Source
  sensorId: string;
  sensorName: string;
  sensorType: SensorType;
  
  // Target
  targetCompany: string;
  targetCompanyId: string;
  targetAsset?: string;
  targetUser?: string;
  
  // Timestamps
  createdAt: string;
  updatedAt: string;
  acknowledgedAt?: string;
  resolvedAt?: string;
  
  // Assignment
  assignedTo?: string;
  
  // Related entities
  relatedIndicators: string[];
  relatedIncidents: string[];
  
  // Details
  rawData: Record<string, any>;
  
  // MITRE ATT&CK
  mitreTactics: string[];
  mitreTechniques: string[];
}

export interface Sensor {
  id: string;
  name: string;
  type: SensorType;
  status: SensorStatus;
  location: string;
  countryCode: string;
  
  // Network details
  ipAddress?: string;
  hostname?: string;
  
  // Metrics
  alertsLast24h: number;
  totalAlerts: number;
  uptime: number; // percentage
  
  // Last communication
  lastSeen: string;
  
  // Configuration
  version: string;
  rulesVersion: string;
  
  // Coverage
  coverage: string[]; // what it monitors
}

export interface MonitoringMetric {
  timestamp: string;
  sensorId: string;
  metric: string;
  value: number;
  unit: string;
}

export interface DetectionRule {
  id: string;
  name: string;
  description: string;
  category: AlertCategory;
  severity: AlertSeverity;
  status: 'active' | 'disabled' | 'testing';
  
  // Rule details
  query: string;
  logic: string;
  
  // Statistics
  hits24h: number;
  totalHits: number;
  falsePositives: number;
  
  // Metadata
  createdAt: string;
  updatedAt: string;
  author: string;
  
  // MITRE
  mitreTechniques: string[];
}

// Active Alerts
export const activeAlerts: Alert[] = [
  {
    id: 'ALERT-2024-0722-001',
    title: 'Suspicious PowerShell Execution Detected',
    description: 'Detected encoded PowerShell command execution on endpoint DESKTOP-ABC123. Command appears to be downloading and executing payload from external URL.',
    severity: 'high',
    status: 'new',
    category: 'malware',
    sensorId: 'SENSOR-EDR-001',
    sensorName: 'EDR-Singapore-DC1',
    sensorType: 'endpoint',
    targetCompany: 'DBS Group',
    targetCompanyId: '13',
    targetAsset: 'DESKTOP-ABC123',
    targetUser: 'john.doe@dbs.com',
    createdAt: '2024-07-22T14:25:30Z',
    updatedAt: '2024-07-22T14:25:30Z',
    relatedIndicators: ['192.168.100.45', 'malicious-payload.exe'],
    relatedIncidents: [],
    rawData: {
      process: 'powershell.exe',
      commandLine: '-enc UwB0AGEAcgB0AC0AUwBsAGUAZQBwACAALQBzACAAMQAwAA==',
      parentProcess: 'winword.exe',
      user: 'DBS\john.doe'
    },
    mitreTactics: ['Execution', 'Defense Evasion'],
    mitreTechniques: ['T1059.001', 'T1027']
  },
  {
    id: 'ALERT-2024-0722-002',
    title: 'Large Data Transfer to External IP',
    description: 'Unusually large data transfer (2.3 GB) detected to IP address 185.220.101.42 located in Russia. Transfer occurred over HTTPS.',
    severity: 'critical',
    status: 'investigating',
    category: 'data_exfiltration',
    sensorId: 'SENSOR-NET-003',
    sensorName: 'Network-Sensor-Jakarta',
    sensorType: 'network',
    targetCompany: 'Bank Central Asia',
    targetCompanyId: '1',
    targetAsset: 'FILE-SERVER-01',
    createdAt: '2024-07-22T13:45:00Z',
    updatedAt: '2024-07-22T14:10:00Z',
    acknowledgedAt: '2024-07-22T13:50:00Z',
    assignedTo: 'Ahmad Wijaya',
    relatedIndicators: ['185.220.101.42'],
    relatedIncidents: ['INC-2024-001'],
    rawData: {
      sourceIp: '10.0.1.50',
      destIp: '185.220.101.42',
      destPort: 443,
      bytesTransferred: 2469606195,
      duration: 1800,
      protocol: 'HTTPS'
    },
    mitreTactics: ['Exfiltration'],
    mitreTechniques: ['T1041']
  },
  {
    id: 'ALERT-2024-0722-003',
    title: 'Multiple Failed Login Attempts',
    description: 'Brute force attack detected against admin portal. 47 failed login attempts from IP 45.142.212.89 in 5 minutes.',
    severity: 'medium',
    status: 'acknowledged',
    category: 'intrusion',
    sensorId: 'SENSOR-WEB-002',
    sensorName: 'WAF-KualaLumpur',
    sensorType: 'web',
    targetCompany: 'Maybank',
    targetCompanyId: '19',
    targetAsset: 'admin.maybank.com',
    createdAt: '2024-07-22T12:30:00Z',
    updatedAt: '2024-07-22T12:35:00Z',
    acknowledgedAt: '2024-07-22T12:35:00Z',
    assignedTo: 'Mohd Rahman',
    relatedIndicators: ['45.142.212.89'],
    relatedIncidents: [],
    rawData: {
      sourceIp: '45.142.212.89',
      targetUrl: 'https://admin.maybank.com/login',
      attempts: 47,
      timeWindow: 300,
      usernames: ['admin', 'administrator', 'maybank_admin']
    },
    mitreTactics: ['Credential Access'],
    mitreTechniques: ['T1110']
  },
  {
    id: 'ALERT-2024-0722-004',
    title: 'Phishing Email Detected',
    description: 'Phishing email targeting executives detected. Email impersonates CEO requesting urgent wire transfer.',
    severity: 'high',
    status: 'resolved',
    category: 'phishing',
    sensorId: 'SENSOR-EMAIL-001',
    sensorName: 'Email-Gateway-Singapore',
    sensorType: 'email',
    targetCompany: 'Ayala Corporation',
    targetCompanyId: '31',
    targetUser: 'cfo@ayala.com.ph',
    createdAt: '2024-07-22T10:15:00Z',
    updatedAt: '2024-07-22T11:00:00Z',
    acknowledgedAt: '2024-07-22T10:20:00Z',
    resolvedAt: '2024-07-22T11:00:00Z',
    assignedTo: 'Maria Santos',
    relatedIndicators: ['ceo-ayala@ayala-corp-ph.com'],
    relatedIncidents: ['INC-2024-007'],
    rawData: {
      sender: 'ceo-ayala@ayala-corp-ph.com',
      recipient: 'cfo@ayala.com.ph',
      subject: 'URGENT: Wire Transfer Request',
      attachments: ['invoice.pdf.exe'],
      urls: ['http://ayala-bank-transfer.com/payment']
    },
    mitreTactics: ['Initial Access'],
    mitreTechniques: ['T1566.001']
  },
  {
    id: 'ALERT-2024-0722-005',
    title: 'Abnormal Database Query Pattern',
    description: 'Database user reports_user executed queries accessing unusually large number of customer records including PII fields.',
    severity: 'high',
    status: 'new',
    category: 'anomaly',
    sensorId: 'SENSOR-DB-001',
    sensorName: 'DB-Monitor-Bangkok',
    sensorType: 'cloud',
    targetCompany: 'CP All',
    targetCompanyId: '26',
    targetAsset: 'customer-db-prod',
    targetUser: 'reports_user',
    createdAt: '2024-07-22T09:45:00Z',
    updatedAt: '2024-07-22T09:45:00Z',
    relatedIndicators: [],
    relatedIncidents: [],
    rawData: {
      database: 'customer_db',
      user: 'reports_user',
      queriesExecuted: 156,
      recordsAccessed: 125000,
      tables: ['customers', 'payment_methods', 'transactions'],
      normalBaseline: 500
    },
    mitreTactics: ['Collection'],
    mitreTechniques: ['T1005']
  },
  {
    id: 'ALERT-2024-0722-006',
    title: 'Mimikatz Usage Detected',
    description: 'Credential dumping tool Mimikatz detected on domain controller. Process executed by privileged service account.',
    severity: 'critical',
    status: 'investigating',
    category: 'intrusion',
    sensorId: 'SENSOR-EDR-005',
    sensorName: 'EDR-HoChiMinh-DC',
    sensorType: 'endpoint',
    targetCompany: 'FPT Corporation',
    targetCompanyId: '38',
    targetAsset: 'FPT-DC-01',
    targetUser: 'SYSTEM',
    createdAt: '2024-07-22T08:20:00Z',
    updatedAt: '2024-07-22T09:00:00Z',
    acknowledgedAt: '2024-07-22T08:30:00Z',
    assignedTo: 'Nguyen Van Duc',
    relatedIndicators: ['mimikatz.exe', 'lsass.exe'],
    relatedIncidents: ['INC-2024-003'],
    rawData: {
      process: 'mimikatz.exe',
      commandLine: 'privilege::debug sekurlsa::logonpasswords',
      parentProcess: 'cmd.exe',
      user: 'NT AUTHORITY\\SYSTEM'
    },
    mitreTactics: ['Credential Access'],
    mitreTechniques: ['T1003.001']
  },
  {
    id: 'ALERT-2024-0722-007',
    title: 'DDoS Attack In Progress',
    description: 'Volumetric DDoS attack detected against public-facing web applications. Current traffic volume: 450 Gbps.',
    severity: 'critical',
    status: 'investigating',
    category: 'ddos',
    sensorId: 'SENSOR-NET-007',
    sensorName: 'DDoS-Scrubber-Manila',
    sensorType: 'network',
    targetCompany: 'PLDT Inc.',
    targetCompanyId: '33',
    targetAsset: 'www.pldt.com',
    createdAt: '2024-07-22T07:00:00Z',
    updatedAt: '2024-07-22T07:30:00Z',
    acknowledgedAt: '2024-07-22T07:05:00Z',
    assignedTo: 'Carlos Reyes',
    relatedIndicators: ['Multiple botnet IPs'],
    relatedIncidents: [],
    rawData: {
      target: 'www.pldt.com',
      attackType: 'Volumetric',
      currentVolume: '450 Gbps',
      peakVolume: '680 Gbps',
      sourceCountries: ['CN', 'RU', 'VN', 'ID']
    },
    mitreTactics: ['Impact'],
    mitreTechniques: ['T1498']
  },
  {
    id: 'ALERT-2024-0722-008',
    title: 'Cloud IAM Policy Violation',
    description: 'S3 bucket policy modified to allow public access. Bucket contains sensitive customer data.',
    severity: 'high',
    status: 'resolved',
    category: 'policy_violation',
    sensorId: 'SENSOR-CSP-001',
    sensorName: 'Cloud-Security-Scanner',
    sensorType: 'cloud',
    targetCompany: 'Tokopedia',
    targetCompanyId: 'tkp-001',
    targetAsset: 's3://tokopedia-customer-data-backup',
    targetUser: 'devops@tokopedia.com',
    createdAt: '2024-07-22T06:00:00Z',
    updatedAt: '2024-07-22T06:30:00Z',
    acknowledgedAt: '2024-07-22T06:05:00Z',
    resolvedAt: '2024-07-22T06:30:00Z',
    assignedTo: 'Budi Santoso',
    relatedIndicators: ['s3://tokopedia-customer-data-backup'],
    relatedIncidents: ['INC-2024-010'],
    rawData: {
      bucket: 'tokopedia-customer-data-backup',
      action: 'PutBucketPolicy',
      user: 'devops@tokopedia.com',
      policyChange: 'Added Principal: "*"'
    },
    mitreTactics: ['Initial Access'],
    mitreTechniques: ['T1530']
  },
  {
    id: 'ALERT-2024-0722-009',
    title: 'Port Scan Detected',
    description: 'Reconnaissance activity detected. External IP performing port scan against public IP range.',
    severity: 'low',
    status: 'acknowledged',
    category: 'reconnaissance',
    sensorId: 'SENSOR-NET-002',
    sensorName: 'IDS-Singapore-Edge',
    sensorType: 'network',
    targetCompany: 'Singapore Telecommunications',
    targetCompanyId: '13',
    createdAt: '2024-07-22T05:30:00Z',
    updatedAt: '2024-07-22T05:35:00Z',
    acknowledgedAt: '2024-07-22T05:35:00Z',
    assignedTo: 'Sarah Chen',
    relatedIndicators: ['103.253.145.67'],
    relatedIncidents: [],
    rawData: {
      sourceIp: '103.253.145.67',
      targetRange: '203.208.0.0/16',
      portsScanned: [21, 22, 23, 25, 53, 80, 110, 143, 443, 3389],
      scanType: 'SYN'
    },
    mitreTactics: ['Reconnaissance'],
    mitreTechniques: ['T1046']
  },
  {
    id: 'ALERT-2024-0722-010',
    title: 'Suspicious API Activity',
    description: 'API key used from unusual location (Russia) for accessing customer data. Key normally used from Singapore.',
    severity: 'high',
    status: 'new',
    category: 'anomaly',
    sensorId: 'SENSOR-API-001',
    sensorName: 'API-Gateway-Monitor',
    sensorType: 'web',
    targetCompany: 'Grab',
    targetCompanyId: 'grab-001',
    targetAsset: 'api.grab.com',
    createdAt: '2024-07-22T04:15:00Z',
    updatedAt: '2024-07-22T04:15:00Z',
    relatedIndicators: ['185.220.101.42'],
    relatedIncidents: ['INC-2024-009'],
    rawData: {
      apiKey: 'grb_live_...a3f9',
      normalLocation: 'SG',
      currentLocation: 'RU',
      endpoint: '/v1/customers',
      requests: 234
    },
    mitreTactics: ['Initial Access', 'Collection'],
    mitreTechniques: ['T1078', 'T1213']
  }
];

// Sensors
export const sensors: Sensor[] = [
  {
    id: 'SENSOR-EDR-001',
    name: 'EDR-Singapore-DC1',
    type: 'endpoint',
    status: 'online',
    location: 'Singapore Data Center 1',
    countryCode: 'SG',
    ipAddress: '10.1.1.50',
    hostname: 'edr-sensor-sg-dc1.internal',
    alertsLast24h: 23,
    totalAlerts: 4567,
    uptime: 99.97,
    lastSeen: '2024-07-22T14:35:00Z',
    version: '4.2.1',
    rulesVersion: '2024.07.22-001',
    coverage: ['endpoints', 'servers', 'workstations']
  },
  {
    id: 'SENSOR-NET-003',
    name: 'Network-Sensor-Jakarta',
    type: 'network',
    status: 'online',
    location: 'Jakarta Office',
    countryCode: 'ID',
    ipAddress: '10.2.1.10',
    hostname: 'net-sensor-jkt.internal',
    alertsLast24h: 45,
    totalAlerts: 12345,
    uptime: 99.95,
    lastSeen: '2024-07-22T14:35:00Z',
    version: '3.8.2',
    rulesVersion: '2024.07.22-001',
    coverage: ['north-south', 'east-west', 'dmz']
  },
  {
    id: 'SENSOR-WEB-002',
    name: 'WAF-KualaLumpur',
    type: 'web',
    status: 'online',
    location: 'Kuala Lumpur DC',
    countryCode: 'MY',
    ipAddress: '10.3.1.20',
    hostname: 'waf-kl.internal',
    alertsLast24h: 156,
    totalAlerts: 45678,
    uptime: 99.99,
    lastSeen: '2024-07-22T14:35:00Z',
    version: '5.1.0',
    rulesVersion: '2024.07.22-002',
    coverage: ['web-apps', 'apis', 'admin-portals']
  },
  {
    id: 'SENSOR-EMAIL-001',
    name: 'Email-Gateway-Singapore',
    type: 'email',
    status: 'online',
    location: 'Singapore DC',
    countryCode: 'SG',
    ipAddress: '10.1.2.30',
    hostname: 'email-sg.internal',
    alertsLast24h: 89,
    totalAlerts: 23456,
    uptime: 99.98,
    lastSeen: '2024-07-22T14:35:00Z',
    version: '2.5.1',
    rulesVersion: '2024.07.22-001',
    coverage: ['inbound', 'outbound', 'internal']
  },
  {
    id: 'SENSOR-DB-001',
    name: 'DB-Monitor-Bangkok',
    type: 'cloud',
    status: 'online',
    location: 'Bangkok Cloud',
    countryCode: 'TH',
    ipAddress: '10.4.1.15',
    hostname: 'db-mon-bkk.internal',
    alertsLast24h: 12,
    totalAlerts: 3456,
    uptime: 99.92,
    lastSeen: '2024-07-22T14:35:00Z',
    version: '1.8.3',
    rulesVersion: '2024.07.22-001',
    coverage: ['databases', 'data-warehouses']
  },
  {
    id: 'SENSOR-EDR-005',
    name: 'EDR-HoChiMinh-DC',
    type: 'endpoint',
    status: 'degraded',
    location: 'Ho Chi Minh City DC',
    countryCode: 'VN',
    ipAddress: '10.5.1.25',
    hostname: 'edr-hcm.internal',
    alertsLast24h: 34,
    totalAlerts: 7890,
    uptime: 97.5,
    lastSeen: '2024-07-22T14:30:00Z',
    version: '4.2.1',
    rulesVersion: '2024.07.22-001',
    coverage: ['endpoints', 'servers']
  },
  {
    id: 'SENSOR-NET-007',
    name: 'DDoS-Scrubber-Manila',
    type: 'network',
    status: 'online',
    location: 'Manila POP',
    countryCode: 'PH',
    ipAddress: '10.6.1.40',
    hostname: 'ddos-mnl.internal',
    alertsLast24h: 2,
    totalAlerts: 1234,
    uptime: 99.99,
    lastSeen: '2024-07-22T14:35:00Z',
    version: '6.0.1',
    rulesVersion: '2024.07.22-001',
    coverage: ['ddos-protection', 'traffic-scrubbing']
  },
  {
    id: 'SENSOR-CSP-001',
    name: 'Cloud-Security-Scanner',
    type: 'cloud',
    status: 'online',
    location: 'Multi-Cloud',
    countryCode: 'SG',
    alertsLast24h: 56,
    totalAlerts: 12345,
    uptime: 99.95,
    lastSeen: '2024-07-22T14:35:00Z',
    version: '2.1.0',
    rulesVersion: '2024.07.22-001',
    coverage: ['aws', 'azure', 'gcp', 'alibaba']
  },
  {
    id: 'SENSOR-NET-002',
    name: 'IDS-Singapore-Edge',
    type: 'network',
    status: 'maintenance',
    location: 'Singapore Edge',
    countryCode: 'SG',
    ipAddress: '10.1.3.10',
    hostname: 'ids-sg-edge.internal',
    alertsLast24h: 0,
    totalAlerts: 56789,
    uptime: 98.5,
    lastSeen: '2024-07-22T12:00:00Z',
    version: '3.8.2',
    rulesVersion: '2024.07.21-003',
    coverage: ['ids', 'ips']
  },
  {
    id: 'SENSOR-API-001',
    name: 'API-Gateway-Monitor',
    type: 'web',
    status: 'online',
    location: 'Singapore DC',
    countryCode: 'SG',
    ipAddress: '10.1.4.20',
    hostname: 'api-mon-sg.internal',
    alertsLast24h: 78,
    totalAlerts: 23456,
    uptime: 99.97,
    lastSeen: '2024-07-22T14:35:00Z',
    version: '3.0.2',
    rulesVersion: '2024.07.22-001',
    coverage: ['api-gateway', 'microservices']
  }
];

// Detection Rules
export const detectionRules: DetectionRule[] = [
  {
    id: 'RULE-001',
    name: 'Suspicious PowerShell Execution',
    description: 'Detects encoded or obfuscated PowerShell commands',
    category: 'malware',
    severity: 'high',
    status: 'active',
    query: 'process_name:powershell.exe AND (command_line:*-enc* OR command_line:*-encodedcommand*)',
    logic: 'Detects base64 encoded PowerShell commands',
    hits24h: 45,
    totalHits: 12345,
    falsePositives: 234,
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-07-01T00:00:00Z',
    author: 'CTI Team',
    mitreTechniques: ['T1059.001', 'T1027']
  },
  {
    id: 'RULE-002',
    name: 'Large Data Transfer',
    description: 'Detects unusually large outbound data transfers',
    category: 'data_exfiltration',
    severity: 'high',
    status: 'active',
    query: 'direction:outbound AND bytes_sent>1000000000',
    logic: 'Triggers on transfers > 1GB to external IPs',
    hits24h: 12,
    totalHits: 3456,
    falsePositives: 89,
    createdAt: '2024-02-01T00:00:00Z',
    updatedAt: '2024-07-10T00:00:00Z',
    author: 'CTI Team',
    mitreTechniques: ['T1041']
  },
  {
    id: 'RULE-003',
    name: 'Brute Force Login',
    description: 'Detects multiple failed login attempts',
    category: 'intrusion',
    severity: 'medium',
    status: 'active',
    query: 'event_type:login AND status:failed AND count>10 AND time_window:5m',
    logic: '10+ failed logins in 5 minutes',
    hits24h: 234,
    totalHits: 56789,
    falsePositives: 1234,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-06-15T00:00:00Z',
    author: 'CTI Team',
    mitreTechniques: ['T1110']
  },
  {
    id: 'RULE-004',
    name: 'Phishing Email Indicators',
    description: 'Detects emails with phishing characteristics',
    category: 'phishing',
    severity: 'high',
    status: 'active',
    query: 'event_type:email AND (attachment:*.exe OR url:phishing OR sender_domain:suspicious)',
    logic: 'Emails with suspicious attachments or URLs',
    hits24h: 567,
    totalHits: 123456,
    falsePositives: 5678,
    createdAt: '2024-01-20T00:00:00Z',
    updatedAt: '2024-07-15T00:00:00Z',
    author: 'CTI Team',
    mitreTechniques: ['T1566.001']
  },
  {
    id: 'RULE-005',
    name: 'Credential Dumping',
    description: 'Detects credential dumping tools like Mimikatz',
    category: 'intrusion',
    severity: 'critical',
    status: 'active',
    query: 'process_name:(mimikatz.exe OR procdump.exe OR lsadump*) OR command_line:*sekurlsa*',
    logic: 'Known credential dumping tool execution',
    hits24h: 3,
    totalHits: 234,
    falsePositives: 5,
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-06-20T00:00:00Z',
    author: 'CTI Team',
    mitreTechniques: ['T1003.001']
  },
  {
    id: 'RULE-006',
    name: 'DDoS Attack Detection',
    description: 'Detects volumetric DDoS attacks',
    category: 'ddos',
    severity: 'critical',
    status: 'active',
    query: 'event_type:network AND traffic_volume>100gbps AND source_count>1000',
    logic: 'Traffic volume > 100 Gbps from 1000+ sources',
    hits24h: 1,
    totalHits: 45,
    falsePositives: 2,
    createdAt: '2024-03-01T00:00:00Z',
    updatedAt: '2024-07-01T00:00:00Z',
    author: 'CTI Team',
    mitreTechniques: ['T1498']
  },
  {
    id: 'RULE-007',
    name: 'Cloud IAM Anomaly',
    description: 'Detects suspicious cloud IAM activity',
    category: 'policy_violation',
    severity: 'high',
    status: 'active',
    query: 'event_type:cloud AND action:(PutBucketPolicy OR AttachRolePolicy) AND principal:*',
    logic: 'IAM policy changes with broad permissions',
    hits24h: 23,
    totalHits: 3456,
    falsePositives: 234,
    createdAt: '2024-04-01T00:00:00Z',
    updatedAt: '2024-07-10T00:00:00Z',
    author: 'CTI Team',
    mitreTechniques: ['T1530']
  },
  {
    id: 'RULE-008',
    name: 'Port Scan Detection',
    description: 'Detects network reconnaissance',
    category: 'reconnaissance',
    severity: 'low',
    status: 'active',
    query: 'event_type:network AND connection_count>20 AND unique_ports>10 AND time_window:60s',
    logic: '20+ connections to 10+ ports in 60 seconds',
    hits24h: 456,
    totalHits: 78901,
    falsePositives: 12345,
    createdAt: '2024-01-05T00:00:00Z',
    updatedAt: '2024-06-01T00:00:00Z',
    author: 'CTI Team',
    mitreTechniques: ['T1046']
  },
  {
    id: 'RULE-009',
    name: 'Abnormal Database Access',
    description: 'Detects unusual database query patterns',
    category: 'anomaly',
    severity: 'medium',
    status: 'testing',
    query: 'event_type:database AND records_accessed>baseline*2',
    logic: 'Records accessed > 2x normal baseline',
    hits24h: 8,
    totalHits: 567,
    falsePositives: 45,
    createdAt: '2024-05-01T00:00:00Z',
    updatedAt: '2024-07-15T00:00:00Z',
    author: 'CTI Team',
    mitreTechniques: ['T1005']
  },
  {
    id: 'RULE-010',
    name: 'API Key Abuse',
    description: 'Detects API key usage from unusual locations',
    category: 'anomaly',
    severity: 'high',
    status: 'active',
    query: 'event_type:api AND location!=normal_location AND api_key:*',
    logic: 'API key used from location different from normal',
    hits24h: 15,
    totalHits: 1234,
    falsePositives: 123,
    createdAt: '2024-04-15T00:00:00Z',
    updatedAt: '2024-07-05T00:00:00Z',
    author: 'CTI Team',
    mitreTechniques: ['T1078']
  }
];

// Helper functions
export const getAlertsBySeverity = (severity: AlertSeverity) => {
  return activeAlerts.filter(a => a.severity === severity);
};

export const getAlertsByStatus = (status: AlertStatus) => {
  return activeAlerts.filter(a => a.status === status);
};

export const getAlertsByCategory = (category: AlertCategory) => {
  return activeAlerts.filter(a => a.category === category);
};

export const getAlertsByCompany = (companyId: string) => {
  return activeAlerts.filter(a => a.targetCompanyId === companyId);
};

export const getAlertStats = () => {
  const total = activeAlerts.length;
  const bySeverity = {
    critical: activeAlerts.filter(a => a.severity === 'critical').length,
    high: activeAlerts.filter(a => a.severity === 'high').length,
    medium: activeAlerts.filter(a => a.severity === 'medium').length,
    low: activeAlerts.filter(a => a.severity === 'low').length,
    info: activeAlerts.filter(a => a.severity === 'info').length,
  };
  const byStatus = {
    new: activeAlerts.filter(a => a.status === 'new').length,
    acknowledged: activeAlerts.filter(a => a.status === 'acknowledged').length,
    investigating: activeAlerts.filter(a => a.status === 'investigating').length,
    resolved: activeAlerts.filter(a => a.status === 'resolved').length,
    false_positive: activeAlerts.filter(a => a.status === 'false_positive').length,
  };
  const byCategory = {
    malware: activeAlerts.filter(a => a.category === 'malware').length,
    intrusion: activeAlerts.filter(a => a.category === 'intrusion').length,
    data_exfiltration: activeAlerts.filter(a => a.category === 'data_exfiltration').length,
    phishing: activeAlerts.filter(a => a.category === 'phishing').length,
    anomaly: activeAlerts.filter(a => a.category === 'anomaly').length,
    policy_violation: activeAlerts.filter(a => a.category === 'policy_violation').length,
    reconnaissance: activeAlerts.filter(a => a.category === 'reconnaissance').length,
    ddos: activeAlerts.filter(a => a.category === 'ddos').length,
  };
  
  return {
    total,
    bySeverity,
    byStatus,
    byCategory,
    open: byStatus.new + byStatus.acknowledged + byStatus.investigating
  };
};

export const getSensorsByType = (type: SensorType) => {
  return sensors.filter(s => s.type === type);
};

export const getSensorsByStatus = (status: SensorStatus) => {
  return sensors.filter(s => s.status === status);
};

export const getSensorStats = () => {
  const total = sensors.length;
  const online = sensors.filter(s => s.status === 'online').length;
  const offline = sensors.filter(s => s.status === 'offline').length;
  const degraded = sensors.filter(s => s.status === 'degraded').length;
  const maintenance = sensors.filter(s => s.status === 'maintenance').length;
  
  const byType = {
    network: sensors.filter(s => s.type === 'network').length,
    endpoint: sensors.filter(s => s.type === 'endpoint').length,
    cloud: sensors.filter(s => s.type === 'cloud').length,
    web: sensors.filter(s => s.type === 'web').length,
    email: sensors.filter(s => s.type === 'email').length,
    identity: sensors.filter(s => s.type === 'identity').length,
  };
  
  const totalAlerts24h = sensors.reduce((sum, s) => sum + s.alertsLast24h, 0);
  const avgUptime = sensors.reduce((sum, s) => sum + s.uptime, 0) / total;
  
  return {
    total,
    online,
    offline,
    degraded,
    maintenance,
    byType,
    totalAlerts24h,
    avgUptime: Math.round(avgUptime * 100) / 100
  };
};

export const getRulesByStatus = (status: 'active' | 'disabled' | 'testing') => {
  return detectionRules.filter(r => r.status === status);
};

export const getRuleStats = () => {
  const total = detectionRules.length;
  const active = detectionRules.filter(r => r.status === 'active').length;
  const disabled = detectionRules.filter(r => r.status === 'disabled').length;
  const testing = detectionRules.filter(r => r.status === 'testing').length;
  
  const totalHits24h = detectionRules.reduce((sum, r) => sum + r.hits24h, 0);
  const totalHits = detectionRules.reduce((sum, r) => sum + r.totalHits, 0);
  
  return {
    total,
    active,
    disabled,
    testing,
    totalHits24h,
    totalHits
  };
};

// Generate time-series data for charts
export const getAlertTrendData = () => {
  return [
    { hour: '00:00', critical: 2, high: 5, medium: 12, low: 23 },
    { hour: '02:00', critical: 1, high: 3, medium: 8, low: 18 },
    { hour: '04:00', critical: 3, high: 7, medium: 15, low: 28 },
    { hour: '06:00', critical: 2, high: 4, medium: 10, low: 20 },
    { hour: '08:00', critical: 4, high: 9, medium: 18, low: 35 },
    { hour: '10:00', critical: 5, high: 12, medium: 22, low: 42 },
    { hour: '12:00', critical: 3, high: 8, medium: 16, low: 30 },
    { hour: '14:00', critical: 6, high: 14, medium: 25, low: 48 },
    { hour: '16:00', critical: 4, high: 10, medium: 20, low: 38 },
    { hour: '18:00', critical: 3, high: 7, medium: 14, low: 26 },
    { hour: '20:00', critical: 2, high: 5, medium: 11, low: 22 },
    { hour: '22:00', critical: 1, high: 4, medium: 9, low: 19 },
  ];
};
