# Socarium-CTI

<p align="center">
  <img src="https://img.shields.io/badge/ASEAN-CTI-6366f1?style=for-the-badge&logo=shield&logoColor=white" alt="ASEAN CTI">
  <img src="https://img.shields.io/badge/Version-2.4.1-8b5cf6?style=for-the-badge" alt="Version">
  <img src="https://img.shields.io/badge/License-MIT-10b981?style=for-the-badge" alt="License">
  <img src="https://img.shields.io/badge/React-18-61dafb?style=for-the-badge&logo=react" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-5.0-3178c6?style=for-the-badge&logo=typescript" alt="TypeScript">
</p>

<p align="center">
  <strong>National-Level Cyber Threat Intelligence Platform for ASEAN</strong><br>
  Real-time monitoring, predictive analytics, and comprehensive threat intelligence for cybersecurity defense.
</p>

---

## Table of Contents

- [Overview](#overview)
- [Core Features](#core-features)
- [Architecture](#architecture)
- [Technology Stack](#technology-stack)
- [Quick Start](#quick-start)
- [Production Recommendations](#production-recommendations)
- [Contributing](#contributing)
- [Security](#security)
- [License](#license)
- [Contact](#contact)

---

## Overview

**Socarium-CTI** is a comprehensive Cyber Threat Intelligence (CTI) platform designed for national-level cybersecurity operations across ASEAN countries. The platform integrates multiple intelligence sources to provide real-time threat monitoring, incident response capabilities, and predictive analytics for government agencies, critical infrastructure operators, and security teams.

### Mission

To strengthen ASEAN cybersecurity resilience through collaborative threat intelligence sharing, advanced analytics, and unified situational awareness.

### Key Capabilities

- **Multi-Level Dashboard Views**: Executive, Management, and Technical perspectives
- **ASEAN-Wide Coverage**: Monitoring across all 10 ASEAN member states
- **Real-Time Intelligence**: Live IOC feeds, threat actor tracking, vulnerability management
- **Predictive Analytics**: AI-powered threat prediction and risk scoring
- **Incident Response**: Full lifecycle management with playbooks and automation

---

## Core Features

### 1. National Dashboard

Unified command center providing three distinct views:

| View | Purpose | Key Metrics |
|------|---------|-------------|
| **Executive** | C-level decision making | Risk posture, compliance grades, strategic threats |
| **Management** | Operational oversight | Incident trends, resource allocation, KPIs |
| **Technical** | Analyst operations | IOCs, detections, vulnerabilities, TTPs |

**Features:**
- Country-level drill-down with detailed threat landscapes
- AI-powered threat predictions (7-day, 30-day, 90-day forecasts)
- Compliance posture tracking (NIST, ISO 27001, PDPA)
- Critical infrastructure risk assessment

### 2. Threat Intelligence Dashboard

Real-time monitoring of cyber threats across ASEAN targets:

- **Target Intelligence**: Company profiles with digital footprint analysis
- **IOC Repository**: Searchable database of indicators (IPs, domains, hashes, URLs)
- **Threat Actor Tracking**: APT profiles with MITRE ATT&CK mapping
- **Vulnerability Management**: CVE tracking with exploit availability

### 3. Incident Response Module

Full incident lifecycle management:

- Incident creation and classification
- Automated playbook execution
- Evidence collection and chain of custody
- Timeline reconstruction
- Post-incident analysis and reporting

### 4. OSINT Sources

Integrated intelligence feeds from 16+ sources:

- Dark web monitoring
- Social media intelligence
- Technical threat feeds
- Government advisories
- Industry sharing communities

### 5. Monitoring & Detection

Real-time security monitoring:

- Active alert management
- Sensor network status
- Detection rule engine
- Correlation and enrichment

### 6. Directory Services

Comprehensive entity database:

- **Companies by Industry**: Critical infrastructure categorization
- **ISP/ASN Directory**: Network information including BGP, IXPs, submarine cables

---

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Presentation Layer                        │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────────────────┐   │
│  │  React UI   │ │  Dashboard  │ │   Real-time Charts      │   │
│  │  Components │ │  Views      │ │   & Visualizations      │   │
│  └─────────────┘ └─────────────┘ └─────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────────────────────────────────────────┐
│                      Application Layer                           │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────────────────┐   │
│  │  Auth       │ │  State      │ │   API Integration       │   │
│  │  Service    │ │  Management │ │   Layer                 │   │
│  └─────────────┘ └─────────────┘ └─────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────────────────────────────────────────┐
│                        Data Layer                                │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────────────────┐   │
│  │  Threat     │ │  Incident   │ │   OSINT Feeds           │   │
│  │  Intelligence│ │  Database   │ │   & Indicators          │   │
│  └─────────────┘ └─────────────┘ └─────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────────────────────────────────────────┐
│                    External Integrations                         │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────────────────┐   │
│  │  STIX/TAXII │ │  MITRE      │ │   Threat Intel APIs     │   │
│  │  Feeds      │ │  ATT&CK     │ │   (MISP, VirusTotal)    │   │
│  └─────────────┘ └─────────────┘ └─────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

### Component Architecture

```
src/
├── components/
│   ├── LoginPage.tsx          # Authentication & human verification
│   ├── NationalDashboard.tsx  # National-level intelligence views
│   ├── Sidebar.tsx            # Navigation component
│   └── [View Components]      # Module-specific views
├── data/
│   ├── intelligence.ts        # Threat intelligence data structures
│   ├── incidents.ts           # Incident response data
│   ├── ispData.ts             # ISP/ASN directory data
│   ├── monitoring.ts          # Monitoring & alerts data
│   └── osintSources.ts        # OSINT feed configurations
├── hooks/
│   └── [Custom Hooks]         # React hooks for data fetching
├── utils/
│   └── [Utilities]            # Helper functions
└── App.tsx                    # Main application entry
```

### Data Flow

1. **Ingestion**: External threat feeds → Data normalization → Storage
2. **Processing**: Correlation engine → Enrichment → Risk scoring
3. **Analysis**: Pattern detection → Threat actor attribution → Predictive modeling
4. **Dissemination**: Dashboard updates → Alerts → Reports → API responses

---

## Technology Stack

### Frontend

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 18.x | UI framework |
| **TypeScript** | 5.x | Type-safe development |
| **Tailwind CSS** | 3.x | Utility-first styling |
| **Framer Motion** | 11.x | Animations & transitions |
| **Recharts** | 2.x | Data visualizations |
| **Lucide React** | Latest | Icon library |

### Build Tools

| Tool | Purpose |
|------|---------|
| **Vite** | Fast development & production builds |
| **ESLint** | Code quality & linting |
| **PostCSS** | CSS processing |

### Data Formats

- **STIX 2.1**: Structured Threat Information Expression
- **TAXII 2.1**: Trusted Automated Exchange of Intelligence Information
- **MITRE ATT&CK**: Adversary tactics and techniques framework
- **MISP Format**: Malware Information Sharing Platform format

---

## Quick Start

### Prerequisites

- Node.js 18+ 
- npm 9+ or yarn 1.22+
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/socarium-foundation/socarium-cti.git
cd socarium-cti

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
# Create optimized production build
npm run build

# Preview production build locally
npm run preview
```

### Demo Login

For demonstration purposes, use any email/password combination. The human verification step requires reproducing this pattern:

```
0 → 4 → 8 → 5 → 2
(Top-left → Center → Bottom-right → Middle-right → Top-right)
```

---

## Production Recommendations

> ⚠️ **IMPORTANT**: This repository contains a **prototype/proof-of-concept** implementation. The following recommendations must be implemented before deploying to production environments.

### Security Hardening

#### 1. Authentication & Authorization

**Current State**: Mock authentication with client-side verification

**Production Requirements**:
- Implement OAuth 2.0 / OpenID Connect with PKCE
- Integrate with enterprise identity providers (Active Directory, LDAP)
- Implement Multi-Factor Authentication (MFA) with hardware tokens
- Add session management with JWT tokens and refresh token rotation
- Implement role-based access control (RBAC) with granular permissions

```typescript
// Recommended: Use established auth libraries
// - Auth0, Keycloak, or AWS Cognito for identity
// - CASL or Oso for authorization
```

#### 2. API Security

**Current State**: Static data, no backend API

**Production Requirements**:
- Implement secure REST/GraphQL API with authentication middleware
- Add rate limiting (e.g., 100 requests/minute per user)
- Implement API request signing and validation
- Add CORS policies restricted to known origins
- Use API gateways (Kong, AWS API Gateway) for traffic management

#### 3. Data Protection

**Current State**: Client-side static data

**Production Requirements**:
- Encrypt sensitive data at rest (AES-256)
- Use TLS 1.3 for all data in transit
- Implement database-level encryption for PII and threat data
- Add field-level encryption for highly sensitive indicators
- Implement secure key management (AWS KMS, HashiCorp Vault)

#### 4. Human Verification

**Current State**: Simple pattern recognition (client-side only)

**Production Requirements**:
- Replace with server-side CAPTCHA (hCaptcha, reCAPTCHA v3)
- Implement behavioral analysis for bot detection
- Add device fingerprinting
- Implement risk-based authentication challenges

### Infrastructure

#### 1. Backend Services

**Required Services**:
- **API Server**: Node.js/Express or Python/FastAPI
- **Database**: PostgreSQL (relational) + MongoDB (document store for IOCs)
- **Cache**: Redis for session storage and API response caching
- **Message Queue**: RabbitMQ or Apache Kafka for feed ingestion
- **Search**: Elasticsearch for IOC and incident search
- **Time-Series**: InfluxDB or TimescaleDB for metrics

#### 2. Threat Feed Integration

**Recommended Feeds**:
```yaml
Commercial:
  - Mandiant Advantage
  - Recorded Future
  - CrowdStrike Intelligence
  - FireEye/iSIGHT

Government:
  - CISA AIS (Automated Indicator Sharing)
  - CERT-EU
  - National CERT feeds (ASEAN countries)

Open Source:
  - MISP Community Feeds
  - Abuse.ch (URLhaus, MalwareBazaar)
  - AlienVault OTX
  - VirusTotal Intelligence
```

#### 3. Deployment Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        CDN (CloudFront/CloudFlare)          │
└─────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────────────────────────────────────┐
│                    Load Balancer (ALB/NGINX)                │
└─────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────────────────────────────────────┐
│              Kubernetes Cluster (EKS/GKE/AKS)               │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐ │
│  │  Frontend   │  │  API        │  │  Feed Ingestion     │ │
│  │  Pods       │  │  Pods       │  │  Workers            │ │
│  └─────────────┘  └─────────────┘  └─────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────────────────────────────────────┐
│              Data Layer                                     │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐ │
│  │  PostgreSQL │  │  Redis      │  │  Elasticsearch      │ │
│  │  (Primary)  │  │  (Cache)    │  │  (Search)           │ │
│  └─────────────┘  └─────────────┘  └─────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

### Monitoring & Observability

**Required Tools**:
- **APM**: Datadog, New Relic, or Dynatrace
- **Logging**: ELK Stack (Elasticsearch, Logstash, Kibana) or Splunk
- **Metrics**: Prometheus + Grafana
- **Alerting**: PagerDuty or Opsgenie integration
- **Uptime**: Pingdom or UptimeRobot

### Compliance

**ASEAN Region**:
- PDPA (Personal Data Protection Act) - Singapore, Thailand, Malaysia
- Data Sovereignty requirements for classified threat data
- National cybersecurity framework alignment

**International**:
- GDPR (if handling EU citizen data)
- ISO 27001 certification
- SOC 2 Type II compliance

### Performance Optimization

1. **Frontend**:
   - Implement code splitting and lazy loading
   - Add service workers for offline capability
   - Use CDN for static assets
   - Implement virtual scrolling for large tables

2. **Backend**:
   - Database query optimization with proper indexing
   - Implement caching strategies (Redis)
   - Use connection pooling
   - Add database read replicas

3. **Data**:
   - Implement data retention policies
   - Archive old incidents to cold storage
   - Use data compression for historical data

### Backup & Disaster Recovery

- **RPO**: 1 hour (database backups)
- **RTO**: 4 hours (full system recovery)
- Multi-region deployment for critical components
- Automated backup testing and validation

---

## Contributing

We welcome contributions from the cybersecurity community! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Workflow

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Standards

- Follow TypeScript strict mode guidelines
- Write unit tests for new features
- Maintain 80%+ code coverage
- Follow conventional commit messages

---

## Security

For security concerns, please see [SECURITY.md](SECURITY.md).

### Reporting Vulnerabilities

Please report security vulnerabilities to **security@socarium.org**. Do not open public issues for security bugs.

---

## License

This project is licensed under the MIT License - see [LICENSE.md](LICENSE.md) for details.

---

## Contact

- **Website**: [https://socarium.org](https://socarium.org)
- **Email**: contact@socarium.org
- **Security**: security@socarium.org
- **Twitter**: [@SocariumCTI](https://twitter.com/SocariumCTI)

---

## Acknowledgments

- ASEAN Cybersecurity Cooperation Committee
- National CERTs across ASEAN member states
- MITRE ATT&CK Framework
- The open-source threat intelligence community

---

<p align="center">
  <strong>Securing ASEAN, Together.</strong><br>
  <sub>© 2024 Socarium Foundation. All rights reserved.</sub>
</p>
