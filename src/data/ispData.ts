// ISP and ASN Data for ASEAN Region

export interface ISP {
  id: string;
  name: string;
  asn: string;
  asnNumber: number;
  country: string;
  countryCode: string;
  type: 'tier1' | 'tier2' | 'tier3' | 'enterprise' | 'government';
  website: string;
  peeringPolicy: 'open' | 'selective' | 'restrictive';
  
  // Network Details
  ipv4Prefixes: string[];
  ipv6Prefixes: string[];
  totalIPv4Addresses: number;
  
  // BGP Information
  bgpPeers: number;
  upstreams: string[];
  downstreams: string[];
  
  // Security
  reputation: 'excellent' | 'good' | 'fair' | 'poor';
  spamScore: number; // 0-100
  malwareScore: number; // 0-100
  phishingScore: number; // 0-100
  
  // Infrastructure
  dataCenters: DataCenter[];
  submarineCables: string[];
  ixps: IXPConnection[];
  
  // Monitoring
  lastUpdated: string;
  alertCount: number;
}

export interface DataCenter {
  name: string;
  location: string;
  coordinates: { lat: number; lng: number };
  tier: 'I' | 'II' | 'III' | 'IV';
}

export interface IXPConnection {
  name: string;
  location: string;
  portSpeed: string;
  ipv4Peers: number;
  ipv6Peers: number;
}

// ASEAN ISP/ASN Database
export const ispData: ISP[] = [
  // Indonesia
  {
    id: 'isp-id-001',
    name: 'PT Telekomunikasi Indonesia (Telkom)',
    asn: 'AS7713',
    asnNumber: 7713,
    country: 'Indonesia',
    countryCode: 'ID',
    type: 'tier1',
    website: 'www.telkom.co.id',
    peeringPolicy: 'selective',
    ipv4Prefixes: ['36.64.0.0/11', '36.96.0.0/12', '180.240.0.0/13', '180.248.0.0/14'],
    ipv6Prefixes: ['2405:1c00::/32', '2405:1d00::/32'],
    totalIPv4Addresses: 8388608,
    bgpPeers: 156,
    upstreams: ['AS2914', 'AS1299'],
    downstreams: ['AS17974', 'AS23693', 'AS38517'],
    reputation: 'good',
    spamScore: 12,
    malwareScore: 8,
    phishingScore: 15,
    dataCenters: [
      { name: 'Telkom IDC Jakarta', location: 'Jakarta', coordinates: { lat: -6.2088, lng: 106.8456 }, tier: 'III' },
      { name: 'Telkom IDC Surabaya', location: 'Surabaya', coordinates: { lat: -7.2575, lng: 112.7521 }, tier: 'III' },
      { name: 'Telkom IDC Bandung', location: 'Bandung', coordinates: { lat: -6.9175, lng: 107.6191 }, tier: 'II' }
    ],
    submarineCables: ['SEA-ME-WE 3', 'SEA-ME-WE 4', 'SEA-ME-WE 5', 'IGG', 'SJC'],
    ixps: [
      { name: 'IIX Jakarta', location: 'Jakarta', portSpeed: '100G', ipv4Peers: 850, ipv6Peers: 420 },
      { name: 'OpenIXP', location: 'Jakarta', portSpeed: '10G', ipv4Peers: 320, ipv6Peers: 180 }
    ],
    lastUpdated: new Date().toISOString(),
    alertCount: 3
  },
  {
    id: 'isp-id-002',
    name: 'Biznet Networks',
    asn: 'AS17451',
    asnNumber: 17451,
    country: 'Indonesia',
    countryCode: 'ID',
    type: 'tier2',
    website: 'www.biznetnetworks.com',
    peeringPolicy: 'open',
    ipv4Prefixes: ['36.37.0.0/16', '112.215.0.0/16', '203.142.64.0/18'],
    ipv6Prefixes: ['2405:7000::/32'],
    totalIPv4Addresses: 458752,
    bgpPeers: 89,
    upstreams: ['AS7713', 'AS4761'],
    downstreams: [],
    reputation: 'excellent',
    spamScore: 3,
    malwareScore: 2,
    phishingScore: 4,
    dataCenters: [
      { name: 'Biznet Data Center', location: 'Jakarta', coordinates: { lat: -6.2088, lng: 106.8456 }, tier: 'III' }
    ],
    submarineCables: ['SJC'],
    ixps: [
      { name: 'IIX Jakarta', location: 'Jakarta', portSpeed: '10G', ipv4Peers: 850, ipv6Peers: 420 }
    ],
    lastUpdated: new Date().toISOString(),
    alertCount: 0
  },
  {
    id: 'isp-id-003',
    name: 'Indosat Ooredoo Hutchison',
    asn: 'AS4761',
    asnNumber: 4761,
    country: 'Indonesia',
    countryCode: 'ID',
    type: 'tier1',
    website: 'www.indosatooredoo.com',
    peeringPolicy: 'selective',
    ipv4Prefixes: ['114.120.0.0/13', '114.128.0.0/13', '202.152.0.0/16'],
    ipv6Prefixes: ['2404:8000::/32'],
    totalIPv4Addresses: 1048576,
    bgpPeers: 134,
    upstreams: ['AS2914', 'AS1299', 'AS6453'],
    downstreams: ['AS17974'],
    reputation: 'good',
    spamScore: 18,
    malwareScore: 12,
    phishingScore: 21,
    dataCenters: [
      { name: 'IOH Data Center', location: 'Jakarta', coordinates: { lat: -6.2088, lng: 106.8456 }, tier: 'III' }
    ],
    submarineCables: ['SEA-ME-WE 3', 'SEA-ME-WE 5', 'SJC', 'IGG'],
    ixps: [
      { name: 'IIX Jakarta', location: 'Jakarta', portSpeed: '100G', ipv4Peers: 850, ipv6Peers: 420 }
    ],
    lastUpdated: new Date().toISOString(),
    alertCount: 5
  },
  {
    id: 'isp-id-004',
    name: 'XL Axiata',
    asn: 'AS24203',
    asnNumber: 24203,
    country: 'Indonesia',
    countryCode: 'ID',
    type: 'tier1',
    website: 'www.xl.co.id',
    peeringPolicy: 'selective',
    ipv4Prefixes: ['112.215.0.0/16', '202.152.0.0/16'],
    ipv6Prefixes: ['2405:1c00::/32'],
    totalIPv4Addresses: 524288,
    bgpPeers: 112,
    upstreams: ['AS2914', 'AS1299'],
    downstreams: [],
    reputation: 'good',
    spamScore: 15,
    malwareScore: 10,
    phishingScore: 18,
    dataCenters: [
      { name: 'XL Data Center', location: 'Jakarta', coordinates: { lat: -6.2088, lng: 106.8456 }, tier: 'III' }
    ],
    submarineCables: ['SEA-ME-WE 5', 'SJC'],
    ixps: [
      { name: 'IIX Jakarta', location: 'Jakarta', portSpeed: '10G', ipv4Peers: 850, ipv6Peers: 420 }
    ],
    lastUpdated: new Date().toISOString(),
    alertCount: 2
  },
  
  // Singapore
  {
    id: 'isp-sg-001',
    name: 'Singapore Telecommunications (Singtel)',
    asn: 'AS7473',
    asnNumber: 7473,
    country: 'Singapore',
    countryCode: 'SG',
    type: 'tier1',
    website: 'www.singtel.com',
    peeringPolicy: 'selective',
    ipv4Prefixes: ['116.88.0.0/14', '119.74.0.0/16', '165.21.0.0/16'],
    ipv6Prefixes: ['2404:c800::/32'],
    totalIPv4Addresses: 786432,
    bgpPeers: 234,
    upstreams: ['AS2914', 'AS1299', 'AS3356'],
    downstreams: ['AS4657', 'AS9255'],
    reputation: 'excellent',
    spamScore: 5,
    malwareScore: 3,
    phishingScore: 6,
    dataCenters: [
      { name: 'Singtel DC Singapore', location: 'Singapore', coordinates: { lat: 1.3521, lng: 103.8198 }, tier: 'IV' },
      { name: 'Singtel DC Changi', location: 'Changi', coordinates: { lat: 1.3644, lng: 103.9915 }, tier: 'III' }
    ],
    submarineCables: ['SEA-ME-WE 3', 'SEA-ME-WE 4', 'SEA-ME-WE 5', 'APG', 'SJC', 'TGN-IA', 'EAC-C2C'],
    ixps: [
      { name: 'SGIX', location: 'Singapore', portSpeed: '100G', ipv4Peers: 420, ipv6Peers: 380 },
      { name: 'Equinix Singapore', location: 'Singapore', portSpeed: '100G', ipv4Peers: 650, ipv6Peers: 520 }
    ],
    lastUpdated: new Date().toISOString(),
    alertCount: 1
  },
  {
    id: 'isp-sg-002',
    name: 'StarHub',
    asn: 'AS4657',
    asnNumber: 4657,
    country: 'Singapore',
    countryCode: 'SG',
    type: 'tier2',
    website: 'www.starhub.com',
    peeringPolicy: 'open',
    ipv4Prefixes: ['183.90.0.0/16', '203.116.0.0/16'],
    ipv6Prefixes: ['2406:1000::/32'],
    totalIPv4Addresses: 131072,
    bgpPeers: 78,
    upstreams: ['AS7473'],
    downstreams: [],
    reputation: 'good',
    spamScore: 8,
    malwareScore: 5,
    phishingScore: 9,
    dataCenters: [
      { name: 'StarHub Data Center', location: 'Singapore', coordinates: { lat: 1.3521, lng: 103.8198 }, tier: 'III' }
    ],
    submarineCables: ['EAC-C2C', 'APG'],
    ixps: [
      { name: 'SGIX', location: 'Singapore', portSpeed: '10G', ipv4Peers: 420, ipv6Peers: 380 }
    ],
    lastUpdated: new Date().toISOString(),
    alertCount: 0
  },
  {
    id: 'isp-sg-003',
    name: 'M1 Limited',
    asn: 'AS17547',
    asnNumber: 17547,
    country: 'Singapore',
    countryCode: 'SG',
    type: 'tier2',
    website: 'www.m1.com.sg',
    peeringPolicy: 'open',
    ipv4Prefixes: ['118.200.0.0/15', '203.120.0.0/16'],
    ipv6Prefixes: ['2406:7000::/32'],
    totalIPv4Addresses: 196608,
    bgpPeers: 65,
    upstreams: ['AS7473', 'AS2914'],
    downstreams: [],
    reputation: 'good',
    spamScore: 10,
    malwareScore: 6,
    phishingScore: 11,
    dataCenters: [],
    submarineCables: ['EAC-C2C'],
    ixps: [
      { name: 'SGIX', location: 'Singapore', portSpeed: '10G', ipv4Peers: 420, ipv6Peers: 380 }
    ],
    lastUpdated: new Date().toISOString(),
    alertCount: 0
  },
  {
    id: 'isp-sg-004',
    name: 'Equinix Singapore',
    asn: 'AS24115',
    asnNumber: 24115,
    country: 'Singapore',
    countryCode: 'SG',
    type: 'enterprise',
    website: 'www.equinix.com',
    peeringPolicy: 'open',
    ipv4Prefixes: ['119.81.0.0/16', '202.58.0.0/16'],
    ipv6Prefixes: ['2400:1c00::/32'],
    totalIPv4Addresses: 131072,
    bgpPeers: 650,
    upstreams: [],
    downstreams: [],
    reputation: 'excellent',
    spamScore: 2,
    malwareScore: 1,
    phishingScore: 2,
    dataCenters: [
      { name: 'SG1', location: 'Singapore', coordinates: { lat: 1.3521, lng: 103.8198 }, tier: 'IV' },
      { name: 'SG2', location: 'Singapore', coordinates: { lat: 1.3521, lng: 103.8198 }, tier: 'IV' },
      { name: 'SG3', location: 'Singapore', coordinates: { lat: 1.3521, lng: 103.8198 }, tier: 'IV' }
    ],
    submarineCables: [],
    ixps: [
      { name: 'Equinix Singapore', location: 'Singapore', portSpeed: '100G', ipv4Peers: 650, ipv6Peers: 520 }
    ],
    lastUpdated: new Date().toISOString(),
    alertCount: 0
  },
  
  // Malaysia
  {
    id: 'isp-my-001',
    name: 'Telekom Malaysia (TM)',
    asn: 'AS4788',
    asnNumber: 4788,
    country: 'Malaysia',
    countryCode: 'MY',
    type: 'tier1',
    website: 'www.tm.com.my',
    peeringPolicy: 'selective',
    ipv4Prefixes: ['1.9.0.0/16', '14.192.0.0/12', '175.136.0.0/13', '183.171.0.0/16'],
    ipv6Prefixes: ['2001:e68::/32'],
    totalIPv4Addresses: 2097152,
    bgpPeers: 145,
    upstreams: ['AS2914', 'AS1299', 'AS6453'],
    downstreams: ['AS9534', 'AS17971'],
    reputation: 'good',
    spamScore: 14,
    malwareScore: 9,
    phishingScore: 16,
    dataCenters: [
      { name: 'TM DC Cyberjaya', location: 'Cyberjaya', coordinates: { lat: 2.9213, lng: 101.6559 }, tier: 'III' },
      { name: 'TM DC KL', location: 'Kuala Lumpur', coordinates: { lat: 3.1390, lng: 101.6869 }, tier: 'III' }
    ],
    submarineCables: ['SEA-ME-WE 3', 'SEA-ME-WE 4', 'SEA-ME-WE 5', 'APCN-2', 'SJC'],
    ixps: [
      { name: 'MyIX', location: 'Cyberjaya', portSpeed: '100G', ipv4Peers: 180, ipv6Peers: 95 }
    ],
    lastUpdated: new Date().toISOString(),
    alertCount: 4
  },
  {
    id: 'isp-my-002',
    name: 'Maxis Communications',
    asn: 'AS9534',
    asnNumber: 9534,
    country: 'Malaysia',
    countryCode: 'MY',
    type: 'tier2',
    website: 'www.maxis.com.my',
    peeringPolicy: 'open',
    ipv4Prefixes: ['116.206.0.0/16', '203.78.0.0/16'],
    ipv6Prefixes: ['2400:1c00::/32'],
    totalIPv4Addresses: 262144,
    bgpPeers: 92,
    upstreams: ['AS4788', 'AS2914'],
    downstreams: [],
    reputation: 'good',
    spamScore: 11,
    malwareScore: 7,
    phishingScore: 13,
    dataCenters: [],
    submarineCables: ['SJC'],
    ixps: [
      { name: 'MyIX', location: 'Cyberjaya', portSpeed: '10G', ipv4Peers: 180, ipv6Peers: 95 }
    ],
    lastUpdated: new Date().toISOString(),
    alertCount: 1
  },
  {
    id: 'isp-my-003',
    name: 'CelcomDigi',
    asn: 'AS10094',
    asnNumber: 10094,
    country: 'Malaysia',
    countryCode: 'MY',
    type: 'tier2',
    website: 'www.celcomdigi.com',
    peeringPolicy: 'open',
    ipv4Prefixes: ['183.78.0.0/16', '203.82.0.0/16'],
    ipv6Prefixes: ['2400:1d00::/32'],
    totalIPv4Addresses: 196608,
    bgpPeers: 78,
    upstreams: ['AS4788'],
    downstreams: [],
    reputation: 'good',
    spamScore: 9,
    malwareScore: 6,
    phishingScore: 10,
    dataCenters: [],
    submarineCables: ['SEA-ME-WE 5'],
    ixps: [
      { name: 'MyIX', location: 'Cyberjaya', portSpeed: '10G', ipv4Peers: 180, ipv6Peers: 95 }
    ],
    lastUpdated: new Date().toISOString(),
    alertCount: 0
  },
  
  // Thailand
  {
    id: 'isp-th-001',
    name: 'Advanced Info Service (AIS)',
    asn: 'AS45458',
    asnNumber: 45458,
    country: 'Thailand',
    countryCode: 'TH',
    type: 'tier1',
    website: 'www.ais.co.th',
    peeringPolicy: 'selective',
    ipv4Prefixes: ['110.49.0.0/16', '122.154.0.0/16', '203.144.0.0/16'],
    ipv6Prefixes: ['2403:7000::/32'],
    totalIPv4Addresses: 524288,
    bgpPeers: 118,
    upstreams: ['AS2914', 'AS1299'],
    downstreams: [],
    reputation: 'good',
    spamScore: 13,
    malwareScore: 8,
    phishingScore: 14,
    dataCenters: [
      { name: 'AIS Data Center', location: 'Bangkok', coordinates: { lat: 13.7563, lng: 100.5018 }, tier: 'III' }
    ],
    submarineCables: ['APG', 'SJC', 'AAG'],
    ixps: [
      { name: 'THIX', location: 'Bangkok', portSpeed: '10G', ipv4Peers: 95, ipv6Peers: 55 }
    ],
    lastUpdated: new Date().toISOString(),
    alertCount: 2
  },
  {
    id: 'isp-th-002',
    name: 'True Corporation',
    asn: 'AS132280',
    asnNumber: 132280,
    country: 'Thailand',
    countryCode: 'TH',
    type: 'tier1',
    website: 'www.truecorp.co.th',
    peeringPolicy: 'selective',
    ipv4Prefixes: ['110.168.0.0/14', '171.4.0.0/16', '223.205.0.0/16'],
    ipv6Prefixes: ['2405:1c00::/32'],
    totalIPv4Addresses: 786432,
    bgpPeers: 134,
    upstreams: ['AS2914', 'AS1299', 'AS6453'],
    downstreams: [],
    reputation: 'good',
    spamScore: 16,
    malwareScore: 11,
    phishingScore: 18,
    dataCenters: [
      { name: 'True IDC', location: 'Bangkok', coordinates: { lat: 13.7563, lng: 100.5018 }, tier: 'III' }
    ],
    submarineCables: ['APG', 'SJC', 'AAG'],
    ixps: [
      { name: 'THIX', location: 'Bangkok', portSpeed: '10G', ipv4Peers: 95, ipv6Peers: 55 }
    ],
    lastUpdated: new Date().toISOString(),
    alertCount: 3
  },
  {
    id: 'isp-th-003',
    name: 'CAT Telecom',
    asn: 'AS9931',
    asnNumber: 9931,
    country: 'Thailand',
    countryCode: 'TH',
    type: 'tier1',
    website: 'www.cattelecom.com',
    peeringPolicy: 'selective',
    ipv4Prefixes: ['122.155.0.0/16', '203.113.0.0/16'],
    ipv6Prefixes: ['2405:1d00::/32'],
    totalIPv4Addresses: 262144,
    bgpPeers: 98,
    upstreams: ['AS2914', 'AS1299'],
    downstreams: [],
    reputation: 'fair',
    spamScore: 22,
    malwareScore: 15,
    phishingScore: 25,
    dataCenters: [
      { name: 'CAT IDC', location: 'Bangkok', coordinates: { lat: 13.7563, lng: 100.5018 }, tier: 'III' }
    ],
    submarineCables: ['SEA-ME-WE 3', 'APG'],
    ixps: [
      { name: 'THIX', location: 'Bangkok', portSpeed: '10G', ipv4Peers: 95, ipv6Peers: 55 }
    ],
    lastUpdated: new Date().toISOString(),
    alertCount: 7
  },
  
  // Philippines
  {
    id: 'isp-ph-001',
    name: 'PLDT Inc.',
    asn: 'AS9299',
    asnNumber: 9299,
    country: 'Philippines',
    countryCode: 'PH',
    type: 'tier1',
    website: 'www.pldt.com',
    peeringPolicy: 'selective',
    ipv4Prefixes: ['49.144.0.0/13', '112.198.0.0/16', '124.104.0.0/16', '210.213.0.0/16'],
    ipv6Prefixes: ['2404:8c00::/32'],
    totalIPv4Addresses: 1572864,
    bgpPeers: 128,
    upstreams: ['AS2914', 'AS1299', 'AS6453'],
    downstreams: ['AS132199'],
    reputation: 'fair',
    spamScore: 19,
    malwareScore: 14,
    phishingScore: 22,
    dataCenters: [
      { name: 'PLDT VITRO', location: 'Makati', coordinates: { lat: 14.5547, lng: 121.0244 }, tier: 'III' }
    ],
    submarineCables: ['SEA-ME-WE 3', 'APG', 'SJC', 'EAC-C2C'],
    ixps: [
      { name: 'PHOpenIX', location: 'Makati', portSpeed: '10G', ipv4Peers: 85, ipv6Peers: 45 }
    ],
    lastUpdated: new Date().toISOString(),
    alertCount: 6
  },
  {
    id: 'isp-ph-002',
    name: 'Globe Telecom',
    asn: 'AS4775',
    asnNumber: 4775,
    country: 'Philippines',
    countryCode: 'PH',
    type: 'tier1',
    website: 'www.globe.com.ph',
    peeringPolicy: 'selective',
    ipv4Prefixes: ['112.198.0.0/16', '120.28.0.0/16', '203.177.0.0/16'],
    ipv6Prefixes: ['2404:c800::/32'],
    totalIPv4Addresses: 786432,
    bgpPeers: 112,
    upstreams: ['AS2914', 'AS1299'],
    downstreams: [],
    reputation: 'good',
    spamScore: 15,
    malwareScore: 10,
    phishingScore: 17,
    dataCenters: [],
    submarineCables: ['SJC', 'SEA-US'],
    ixps: [
      { name: 'PHOpenIX', location: 'Makati', portSpeed: '10G', ipv4Peers: 85, ipv6Peers: 45 }
    ],
    lastUpdated: new Date().toISOString(),
    alertCount: 3
  },
  
  // Vietnam
  {
    id: 'isp-vn-001',
    name: 'Viettel Group',
    asn: 'AS24086',
    asnNumber: 24086,
    country: 'Vietnam',
    countryCode: 'VN',
    type: 'tier1',
    website: 'www.viettel.com.vn',
    peeringPolicy: 'selective',
    ipv4Prefixes: ['27.64.0.0/12', '117.0.0.0/13', '171.224.0.0/12'],
    ipv6Prefixes: ['2402:8000::/32'],
    totalIPv4Addresses: 2097152,
    bgpPeers: 98,
    upstreams: ['AS2914', 'AS1299', 'AS6453'],
    downstreams: [],
    reputation: 'good',
    spamScore: 17,
    malwareScore: 12,
    phishingScore: 19,
    dataCenters: [
      { name: 'Viettel DC', location: 'Hanoi', coordinates: { lat: 21.0278, lng: 105.8342 }, tier: 'III' }
    ],
    submarineCables: ['APG', 'AAG', 'IA'],
    ixps: [
      { name: 'VNIX', location: 'Hanoi', portSpeed: '10G', ipv4Peers: 65, ipv6Peers: 35 }
    ],
    lastUpdated: new Date().toISOString(),
    alertCount: 4
  },
  {
    id: 'isp-vn-002',
    name: 'VNPT (Vietnam Posts and Telecommunications)',
    asn: 'AS45899',
    asnNumber: 45899,
    country: 'Vietnam',
    countryCode: 'VN',
    type: 'tier1',
    website: 'www.vnpt.com.vn',
    peeringPolicy: 'selective',
    ipv4Prefixes: ['14.160.0.0/11', '113.160.0.0/11', '123.16.0.0/12'],
    ipv6Prefixes: ['2401:d800::/32'],
    totalIPv4Addresses: 3145728,
    bgpPeers: 124,
    upstreams: ['AS2914', 'AS1299', 'AS6453'],
    downstreams: [],
    reputation: 'fair',
    spamScore: 21,
    malwareScore: 16,
    phishingScore: 24,
    dataCenters: [
      { name: 'VNPT DC', location: 'Hanoi', coordinates: { lat: 21.0278, lng: 105.8342 }, tier: 'III' }
    ],
    submarineCables: ['APG', 'AAG', 'IA'],
    ixps: [
      { name: 'VNIX', location: 'Hanoi', portSpeed: '10G', ipv4Peers: 65, ipv6Peers: 35 }
    ],
    lastUpdated: new Date().toISOString(),
    alertCount: 8
  },
  {
    id: 'isp-vn-003',
    name: 'FPT Telecom',
    asn: 'AS18403',
    asnNumber: 18403,
    country: 'Vietnam',
    countryCode: 'VN',
    type: 'tier2',
    website: 'www.fpt.com.vn',
    peeringPolicy: 'open',
    ipv4Prefixes: ['1.52.0.0/14', '118.68.0.0/14', '210.245.0.0/16'],
    ipv6Prefixes: ['2402:9e00::/32'],
    totalIPv4Addresses: 524288,
    bgpPeers: 87,
    upstreams: ['AS24086', 'AS45899'],
    downstreams: [],
    reputation: 'good',
    spamScore: 12,
    malwareScore: 8,
    phishingScore: 14,
    dataCenters: [
      { name: 'FPT DC', location: 'Hanoi', coordinates: { lat: 21.0278, lng: 105.8342 }, tier: 'III' }
    ],
    submarineCables: ['APG'],
    ixps: [
      { name: 'VNIX', location: 'Hanoi', portSpeed: '10G', ipv4Peers: 65, ipv6Peers: 35 }
    ],
    lastUpdated: new Date().toISOString(),
    alertCount: 2
  }
];

// Helper functions
export const getISPsByCountry = (countryCode: string) => {
  return ispData.filter(isp => isp.countryCode === countryCode);
};

export const getISPsByType = (type: ISP['type']) => {
  return ispData.filter(isp => isp.type === type);
};

export const getISPsByReputation = (reputation: ISP['reputation']) => {
  return ispData.filter(isp => isp.reputation === reputation);
};

export const getTotalIPv4ByCountry = () => {
  const result: Record<string, number> = {};
  ispData.forEach(isp => {
    if (!result[isp.countryCode]) {
      result[isp.countryCode] = 0;
    }
    result[isp.countryCode] += isp.totalIPv4Addresses;
  });
  return result;
};

export const getISPStats = () => {
  return {
    totalISPs: ispData.length,
    byCountry: {
      ID: ispData.filter(i => i.countryCode === 'ID').length,
      SG: ispData.filter(i => i.countryCode === 'SG').length,
      MY: ispData.filter(i => i.countryCode === 'MY').length,
      TH: ispData.filter(i => i.countryCode === 'TH').length,
      PH: ispData.filter(i => i.countryCode === 'PH').length,
      VN: ispData.filter(i => i.countryCode === 'VN').length,
    },
    byType: {
      tier1: ispData.filter(i => i.type === 'tier1').length,
      tier2: ispData.filter(i => i.type === 'tier2').length,
      tier3: ispData.filter(i => i.type === 'tier3').length,
      enterprise: ispData.filter(i => i.type === 'enterprise').length,
      government: ispData.filter(i => i.type === 'government').length,
    },
    totalIPv4: ispData.reduce((sum, isp) => sum + isp.totalIPv4Addresses, 0),
    totalBGPPeers: ispData.reduce((sum, isp) => sum + isp.bgpPeers, 0),
    totalAlerts: ispData.reduce((sum, isp) => sum + isp.alertCount, 0),
    avgSpamScore: Math.round(ispData.reduce((sum, isp) => sum + isp.spamScore, 0) / ispData.length),
  };
};

export const getIXPStats = () => {
  const allIXPs = ispData.flatMap(isp => isp.ixps);
  const uniqueIXPs = [...new Set(allIXPs.map(ixp => ixp.name))];
  
  return {
    totalIXPs: uniqueIXPs.length,
    totalConnections: allIXPs.length,
    totalIPv4Peers: allIXPs.reduce((sum, ixp) => sum + ixp.ipv4Peers, 0),
    totalIPv6Peers: allIXPs.reduce((sum, ixp) => sum + ixp.ipv6Peers, 0),
  };
};

export const getSubmarineCableStats = () => {
  const allCables = ispData.flatMap(isp => isp.submarineCables);
  const cableCounts: Record<string, number> = {};
  
  allCables.forEach(cable => {
    cableCounts[cable] = (cableCounts[cable] || 0) + 1;
  });
  
  return Object.entries(cableCounts)
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({ name, count }));
};
