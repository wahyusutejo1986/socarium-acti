# Security Policy

## Socarium-CTI Security

This document outlines the security policies, supported versions, and procedures for reporting security vulnerabilities for the Socarium-CTI platform.

---

## Supported Versions

The following versions of Socarium-CTI are currently supported with security updates:

| Version | Supported          | End of Support     |
|---------|-------------------|-------------------|
| 2.4.x   | :white_check_mark: | TBD               |
| 2.3.x   | :white_check_mark: | December 2024     |
| 2.2.x   | :x:                | September 2024    |
| < 2.2   | :x:                | June 2024         |

---

## Security Features

### Current Implementation

Socarium-CTI implements the following security measures:

#### Authentication & Access Control
- Multi-step authentication flow with human verification
- SSO integration support (Google, Microsoft, GitHub, Okta)
- Session-based authentication
- Role-based access control (planned for production)

#### Data Protection
- Client-side data masking for sensitive indicators
- Input validation and sanitization
- XSS protection through React's built-in escaping

#### Communication Security
- HTTPS enforcement in production
- Secure cookie attributes
- Content Security Policy headers (recommended for production)

### Production Security Checklist

Before deploying Socarium-CTI to production, ensure the following:

- [ ] Implement proper backend authentication (OAuth 2.0/OIDC)
- [ ] Configure HTTPS with valid TLS certificates
- [ ] Set up Web Application Firewall (WAF)
- [ ] Implement rate limiting on all API endpoints
- [ ] Configure CORS policies
- [ ] Enable security headers (HSTS, CSP, X-Frame-Options)
- [ ] Set up audit logging for all security events
- [ ] Implement database encryption at rest
- [ ] Configure backup and disaster recovery
- [ ] Conduct penetration testing
- [ ] Complete security code review

---

## Reporting a Vulnerability

### Security Contact

**Email**: security@socarium.org

**PGP Key**: [Download Public Key](https://socarium.org/security/pgp-key.asc)

```
Fingerprint: A1B2 C3D4 E5F6 7890 1234 5678 90AB CDEF 1234 5678
```

### Reporting Process

We take security vulnerabilities seriously. If you discover a security issue, please follow this process:

#### 1. Do Not Disclose Publicly

- **DO NOT** create a public GitHub issue
- **DO NOT** post on social media or public forums
- **DO NOT** include sensitive information in any public communication

#### 2. Submit a Report

Send an email to **security@socarium.org** with the following information:

**Required Information:**
- Description of the vulnerability
- Steps to reproduce the issue
- Potential impact assessment
- Affected versions
- Any proof-of-concept code (if applicable)

**Optional but Helpful:**
- Suggested fix or mitigation
- Your contact information for follow-up
- Whether you would like public acknowledgment

#### 3. Response Timeline

| Action | Timeline |
|--------|----------|
| Initial acknowledgment | Within 24 hours |
| Vulnerability assessment | Within 72 hours |
| Fix development | Depends on severity (see below) |
| Public disclosure | After fix is deployed |

### Severity Classification

We classify vulnerabilities using the following scale:

| Severity | CVSS Score | Response Time | Fix Timeline |
|----------|------------|---------------|--------------|
| **Critical** | 9.0 - 10.0 | 4 hours | 7 days |
| **High** | 7.0 - 8.9 | 24 hours | 14 days |
| **Medium** | 4.0 - 6.9 | 72 hours | 30 days |
| **Low** | 0.1 - 3.9 | 1 week | 90 days |

### Examples by Severity

#### Critical
- Remote code execution (RCE)
- SQL injection leading to data exfiltration
- Authentication bypass
- Privilege escalation to admin

#### High
- Cross-site scripting (XSS) in authenticated areas
- Sensitive data exposure (API keys, passwords)
- CSRF leading to state-changing operations
- Insecure direct object references

#### Medium
- Information disclosure
- Missing security headers
- Weak password policies
- Session fixation

#### Low
- Verbose error messages
- Missing rate limiting on non-sensitive endpoints
- Outdated dependencies without known exploits

---

## Security Best Practices

### For Administrators

#### Deployment Security

1. **Network Security**
   ```bash
   # Recommended firewall rules
   - Allow HTTPS (443) from anywhere
   - Allow HTTP (80) only for redirect to HTTPS
   - Restrict SSH (22) to admin IPs only
   - Block all other incoming traffic
   ```

2. **Environment Variables**
   ```bash
   # Required environment variables
   NODE_ENV=production
   HTTPS_ENABLED=true
   SESSION_SECRET=<strong-random-secret>
   JWT_SECRET=<strong-random-secret>
   DATABASE_URL=<encrypted-connection-string>
   ```

3. **Docker Security** (if using containers)
   ```dockerfile
   # Run as non-root user
   USER node
   
   # Use specific version tags
   FROM node:18-alpine
   
   # Scan for vulnerabilities
   # docker scan socarium-cti:latest
   ```

#### Monitoring & Alerting

Set up monitoring for:
- Failed login attempts (>5 in 5 minutes)
- Unusual API request patterns
- Error rate spikes
- Database connection anomalies
- File system changes

### For Developers

#### Secure Coding Guidelines

1. **Input Validation**
   ```typescript
   // Always validate and sanitize inputs
   import { z } from 'zod';
   
   const indicatorSchema = z.object({
     type: z.enum(['ip', 'domain', 'hash', 'url']),
     value: z.string().min(1).max(1000),
     severity: z.enum(['low', 'medium', 'high', 'critical'])
   });
   ```

2. **Output Encoding**
   ```typescript
   // React handles XSS protection, but be careful with:
   // - dangerouslySetInnerHTML (avoid if possible)
   // - URL parameters
   // - Dynamic component rendering
   ```

3. **Dependency Management**
   ```bash
   # Regular security audits
   npm audit
   npm audit fix
   
   # Use tools like Snyk or Dependabot
   npx snyk test
   ```

### For Users

#### Account Security

1. **Password Requirements**
   - Minimum 12 characters
   - Mix of uppercase, lowercase, numbers, symbols
   - No dictionary words
   - Unique to this platform

2. **Multi-Factor Authentication**
   - Enable MFA in account settings
   - Use authenticator apps (Google Authenticator, Authy)
   - Store backup codes securely

3. **Session Management**
   - Log out when finished
   - Don't use "Remember Me" on shared devices
   - Report suspicious activity immediately

---

## Known Security Considerations

### Current Prototype Limitations

The following are known limitations in the current prototype that require attention before production deployment:

| Issue | Severity | Mitigation |
|-------|----------|------------|
| Client-side only authentication | Critical | Implement server-side auth with JWT |
| No input validation on API | High | Add Zod/Joi validation middleware |
| Static data (no backend) | Medium | Implement secure API layer |
| Simple pattern verification | Medium | Replace with server-side CAPTCHA |
| No rate limiting | High | Implement Redis-based rate limiting |
| Missing security headers | Medium | Add Helmet.js middleware |

---

## Security Tools & Resources

### Recommended Tools

| Tool | Purpose |
|------|---------|
| **OWASP ZAP** | Web application security scanning |
| **Snyk** | Dependency vulnerability scanning |
| **Trivy** | Container image scanning |
| **SonarQube** | Static code analysis |
| **Burp Suite** | Penetration testing |

### Security Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [CWE/SANS Top 25](https://cwe.mitre.org/top25/)
- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework)
- [MITRE ATT&CK](https://attack.mitre.org/)

---

## Security Changelog

### Version 2.4.1 (Current)
- Added human verification to login flow
- Improved password input masking
- Added security badges to login page

### Version 2.4.0
- Initial security framework implementation
- Added SSO provider integration
- Implemented session management

---

## Contact

For security-related inquiries:

- **Email**: security@socarium.org
- **GPG Key**: [Download](https://socarium.org/security/pgp-key.asc)
- **Bug Bounty**: [socarium.org/security/bounty](https://socarium.org/security/bounty)

---

## Acknowledgments

We thank the following security researchers who have responsibly disclosed vulnerabilities:

| Researcher | Vulnerability | Date |
|------------|---------------|------|
| *Your name could be here* | - | - |

---

<p align="center">
  <strong>Security is a shared responsibility.</strong><br>
  <sub>Thank you for helping keep Socarium-CTI and the ASEAN cybersecurity community safe.</sub>
</p>
