# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.1.x   | :white_check_mark: |
| 1.0.x   | :white_check_mark: |
| < 1.0   | :x:                |

## Reporting a Vulnerability

We take security seriously. If you discover a security vulnerability, please follow these steps:

### 1. **Do Not** Open a Public Issue

Please do not report security vulnerabilities through public GitHub issues.

### 2. Report Privately

Send an email to: **security@seazonstudio.com** (or create a private security advisory on GitHub)

Include:
- Description of the vulnerability
- Steps to reproduce
- Potential impact
- Suggested fix (if any)

### 3. Response Time

- **Initial Response**: Within 48 hours
- **Status Update**: Within 7 days
- **Fix Timeline**: Depends on severity

### 4. Disclosure Policy

- We will acknowledge your report within 48 hours
- We will provide a detailed response within 7 days
- We will work on a fix and keep you updated
- Once fixed, we will publicly disclose the vulnerability
- You will be credited (unless you prefer to remain anonymous)

## Security Best Practices

### For Deployment

1. **Environment Variables**
   - Never commit `.env` files
   - Use strong, unique secrets
   - Rotate credentials regularly
   - Use environment-specific configs

2. **JWT Secret**
   - Minimum 32 characters
   - Use cryptographically random string
   - Never reuse across environments
   ```bash
   # Generate secure secret
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

3. **Admin Password**
   - Change default password immediately
   - Use strong password (12+ characters)
   - Include uppercase, lowercase, numbers, symbols
   - Never share admin credentials

4. **Database**
   - Use Turso for production (encrypted at rest)
   - Enable SSL/TLS for connections
   - Regular backups
   - Limit access to authorized users only

5. **API Security**
   - Enable rate limiting
   - Use HTTPS only in production
   - Validate all inputs
   - Sanitize user data
   - Implement CORS properly

6. **File Uploads**
   - Validate file types
   - Limit file sizes
   - Scan for malware
   - Use Cloudinary for storage (not local)

### For Development

1. **Dependencies**
   ```bash
   # Check for vulnerabilities
   npm audit
   
   # Fix vulnerabilities
   npm audit fix
   ```

2. **Code Review**
   - Review all PRs for security issues
   - Check for exposed secrets
   - Validate input handling
   - Test authentication flows

3. **Testing**
   - Test authentication bypass attempts
   - Test SQL injection vulnerabilities
   - Test XSS vulnerabilities
   - Test file upload exploits

## Known Security Considerations

### Authentication
- JWT tokens expire after 24 hours
- Passwords hashed with bcrypt (10 rounds)
- No password reset without email verification

### Authorization
- Admin routes protected with middleware
- User-specific data isolated
- IP-based download/view tracking

### Data Protection
- Passwords never stored in plain text
- Sensitive data encrypted in transit (HTTPS)
- Database credentials in environment variables

### Rate Limiting
- API rate limiting enabled (100 requests/15 min)
- Prevents brute force attacks
- Configurable via `RATE_LIMIT` env var

## Security Updates

We regularly update dependencies to patch security vulnerabilities:

```bash
# Update all dependencies
npm update

# Check for outdated packages
npm outdated

# Update specific package
npm update package-name
```

## Compliance

- **GDPR**: User data can be deleted on request
- **Data Retention**: Configurable retention policies
- **Privacy**: No tracking without consent
- **Encryption**: Data encrypted in transit and at rest

## Security Checklist

Before deploying to production:

- [ ] Changed default admin password
- [ ] Set strong JWT_SECRET (32+ chars)
- [ ] Enabled HTTPS
- [ ] Configured CORS properly
- [ ] Set up rate limiting
- [ ] Enabled Cloudinary for file uploads
- [ ] Using Turso for database (not local SQLite)
- [ ] Environment variables secured
- [ ] Regular backups configured
- [ ] Monitoring and logging enabled
- [ ] Dependencies up to date
- [ ] Security headers configured

## Contact

For security concerns:
- Email: security@seazonstudio.com
- GitHub Security Advisories: [Create Advisory](https://github.com/yourusername/seazon-studio/security/advisories/new)

## Acknowledgments

We appreciate security researchers who responsibly disclose vulnerabilities. Contributors will be acknowledged in our security hall of fame (unless they prefer anonymity).

---

**Last Updated**: January 5, 2026
