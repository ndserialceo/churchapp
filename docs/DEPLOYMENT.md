# ChMS Deployment Guide

## Vercel Deployment

### Quick Start

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial ChMS commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Sign in and create new project
   - Select "Import from GitHub repository"
   - Choose your repository
   - Set root directory to `/` (default)

3. **Set Environment Variables**
   ```env
   DATABASE_URL="postgresql://postgres:password@localhost:5432/chms"
   NEXTAUTH_URL="https://yourchurchapp.vercel.app"
   NEXT_PUBLIC_SUPABASE_URL=""
   NEXT_PUBLIC_SUPABASE_ANON_KEY=""
   STRIPE_PUBLISHABLE_KEY="pk_test_..."
   WEBHOOK_SECRET="your-secret-key"
   ```

## Database Setup

### PostgreSQL

```sql
-- Create database
drop database if exists chms;
create database chms;
\c chms;

-- Run Prisma migrations
npx prisma db push
npx prisma generate
```

### Supabase Neon

1. Create Neon project at [neon.tech](https://neon.tech)
2. Copy connection string
3. Set as `DATABASE_URL` in Vercel
4. Run migrations

## Subdomain Provisioning

### Automatic Tenant Provisioning

When a new church activates their license:

1. **License Generation**
   - Super Admin creates license key
   - License includes plan details and limits
   - Key is issued to church administrator

2. **Church Registration**
   - Church visits `/register` with license key
   - Selects available subdomain
   - Completes registration form
   - Automatic tenant provisioning

3. **DNS Configuration**
   ```dns
   @    IN  A  <vercel-subdomain>.vercel.app
   @    IN  CNAME  <tenant-subdomain>.yourchurchapp.vercel.app
   ```

### Wildcard Domain Support

For custom domain configuration:

1. **Vercel Dashboard**
   - Go to "Domains"
   - Add your domain (e.g., `yourchurchapp.com`)
   - Configure wildcard (`*.yourchurchapp.com`)

2. **DNS Records**
   ```dns
   @     IN  A  <vercel-ip>
   *     IN  CNAME  <vercel-subdomain>.vercel.app
   ```

## Local Development

### Setup

```bash
# Install dependencies
npm install

# Run database migrations
npx prisma db push
npx prisma generate

# Start development server
npm run dev
```

### Testing

```bash
# Run unit tests
npm run test:unit

# Run integration tests
npm run test:integration

# Run all tests
npm run test:all
```

### Playwright (E2E)

```bash
# Install Playwright
npm install -D @playwright/test
npx playwright install

# Run E2E tests
npm run test:e2e
```

## Production Deployment

### Verifying Your Deployment

1. **Health Check**
   ```bash
   curl -f http://your-app.vercel.app/api/health
   ```

2. **Database Test**
   ```sql
   SELECT 1 + 1;
   ```

3. **API Endpoints**
   ```bash
   curl -X GET http://your-app.vercel.app/api/dashboard
   curl -X POST http://your-app.vercel.app/api/auth/login
   ```

## Backup & Recovery

### Database Backup

```bash
# Create daily backup script
#!/bin/bash
BACKUP_DIR="/path/to/backups"
DATE=$(date +%Y%m%d)
pg_dump -h localhost -U postgres -F t -f $BACKUP_DIR/chms-$DATE.tar chms
```

### Recovery Steps

1. Restore database backup
2. Update environment variables
3. Run Prisma migrations
4. Clear cache/CDN
5. Restart application

## Monitoring & Maintenance

### Key Metrics to Monitor

- **Database performance**: Slow queries, connection pool
- **Application errors**: Error rates, crash detection
- **Payment processing**: Webhook failures, timeouts
- **User authentication**: Failed login attempts
- **API response times**: SLA compliance

### Health Endpoints

```http
GET /api/health
GET /api/status
GET /api/metrics
```

## Custom Domain Setup

### Step 1: Add Domain to Vercel

1. Go to Vercel Dashboard
2. Select your project
3. Go to "Settings" → "Domains"
4. Add domain (e.g., `yourchurchapp.com`)
5. Verify ownership via TXT record

### Step 2: Configure DNS

```dns
# Add to your domain registrar
Type       Value
TXT        "vercel=123456789"
CNAME      yourchurchapp.vercel.app
```

### Step 3: Update Application

Update `next.config.js`:
```js
output: {
  domains: ["*.yourchurchapp.com"],
  edge: true,
}
```

## Migration Guide

### From Previous Version

1. **Backup Current Database**
2. **Update to Latest Schema**
   ```bash
   npx prisma db push
   ```
3. **Update Application Dependencies**
4. **Clear Caches**
5. **Test All Endpoints**

## Troubleshooting

### Common Issues

#### Deployment Failed
```bash
# Check for large files
npm run build
```

#### Database Connection Error
```bash
# Verify DATABASE_URL
# Check PostgreSQL server status
# Update environment variables
```

#### Subdomain Already Exists
```bash
# Retry with different subdomain
# Or use existing subdomain
```

#### License Validation Error
```bash
# Check license status in database
# Verify license key format
# Ensure license not expired
```

## Support & Documentation

### Getting Help

1. **GitHub Issues**: Report bugs at [github.com/yourorg/chms](https://github.com/yourorg/chms)
2. **Slack Community**: Join our Slack workspace for support
3. **Documentation**: https://docs.yourchurchapp.com
4. **Video Tutorials**: Available on our YouTube channel

### Update Documentation

Keep the following files updated:
- `docs/DEPLOYMENT.md` - This file
- `docs/USER_MANUAL.md` - User guide
- `docs/ADMIN_GUIDE.md` - Administrator manual
- `docs/API_REFERENCE.md` - API documentation

## Security Checklist

### Pre-Deployment

- [ ] Environment variables secured
- [ ] Database credentials updated
- [ ] SSL/TLS certificates installed
- [ ] Firewall rules configured
- [ ] Rate limiting enabled
- [ ] Audit logging enabled
- [ ] Backup procedures tested

### Post-Deployment

- [ ] All API endpoints tested
- [ ] Security vulnerabilities scanned
- [ ] Performance benchmarks met
- [ ] Load testing completed
- [ ] Backup and recovery verified
- [ ] User access controls validated
- [ ] Monitoring alerts configured

## Future Enhancements

### Upcoming Features

1. **Mobile App**
   - Native iOS and Android apps
   - Offline capabilities
   - Push notifications

2. **Advanced Analytics**
   - AI-powered insights
   - Predictive attendance
   - Financial forecasting

3. **Integration**
   - Third-party integrations
   - SSO/SAML support
   - Calendar sync

4. **Compliance**
   - GDPR compliance
   - Nigeria Data Protection Act
   - Accessibility standards

## Community Contribution

We welcome contributions! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Write tests
5. Submit a pull request

### Contribution Guidelines

- Follow existing code style
- Write comprehensive tests
- Update documentation
- Maintain backward compatibility
- Add changelog entries

## Contact Information

### Support

- **Email**: support@yourchurchapp.com
- **Phone**: +1-800-CHMS-HELP
- **Hours**: 24/7

### Business Inquiries

- **Email**: business@yourchurchapp.com
- **Website**: https://yourchurchapp.com/contact

### Technical Support

- **GitHub**: https://github.com/yourorg/chms/issues
- **Slack**: https://slack.yourchurchapp.com
- **Support Portal**: https://support.yourchurchapp.com

---

*Last Updated: December 20, 2024*
*Version: 0.1.0*

For enterprise support and customized deployment, contact our sales team at sales@yourchurchapp.com.