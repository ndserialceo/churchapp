# Super Admin Guide: Church Management System (ChMS)
## Version 0.1.0
**For Platform Administrators**

---

## Table of Contents

1. [Platform Overview](#platform-overview)
2. [Dashboard Setup](#dashboard-setup)
3. [License Management](#license-management)
4. [User Management](#user-management)
5. [Tenant Provisioning](#tenant-provisioning)
6. [Security & Access](#security--access)
7. [Payments & Subscriptions](#payments--subscriptions)
8. [Monitoring & Analytics](#monitoring--analytics)
9. [Support & Troubleshooting](#support--troubleshooting)
10. [Configuration](#configuration)
11. [Advanced Features](#advanced-features)

---

## Platform Overview

The ChMS platform is a multi-tenant SaaS application where:

- **Super Admin** manages the entire platform
- **Church Admins** manage their churches within the platform
- **Members** use church-specific applications
- **Platform users** have no access to church data

**Architecture:**
- Multi-tenant with subdomain isolation
- Separate database per tenant (planned)
- Shared application platform
- Role-based access control
- Automated tenant provisioning

**Key Features:**
- **License-based**: Churches pay for access via license keys
- **Subdomain routing**: Automatic tenant subdomain assignment
- **Unlimited churches**: Platform can host many churches
- **Cross-tenant isolation**: No data leakage between churches
- **Scalable**: Can host thousands of churches

---

## Dashboard Setup

### First-Time Configuration

1. **Initialize Database**
   ```bash
   npx prisma db push
   npx prisma generate
   ```

2. **Create Super Admin**
   - Use platform setup wizard
   - Or create manually via admin dashboard
   - Set email, strong password
   - Assign all admin privileges

3. **Configure Platforms Settings**
   - Upload logo
   - Set default currency
   - Configure time zones
   - Set notification preferences
   - Configure payment providers

4. **Set Up Services**
   - Email service (SendGrid/Mailgun)
   - SMS service (Twilio/SPS)
   - WhatsApp Business API
   - Payment providers (Paystack, Flutterwave)

### Platform Dashboard Features

| Feature | Description | Access |
|---------|-------------|--------|
| Statistics | Platform-wide metrics | Super Admin |
| Churches | All registered churches | Super Admin |
| Licenses | Generate, manage, revoke | Super Admin |
| Users | Platform user management | Super Admin |
| Support | All support tickets | Super Admin |
| Analytics | Platform-wide reports | Super Admin |

---

## License Management

### License Types

**STARTER**
- Maximum 1 church
- Maximum 50 users
- Maximum 500 members
- Basic features
- ₦5,000/month

**GROWTH**
- Maximum 10 churches
- Maximum 200 users
- Maximum 2,000 members
- Advanced features
- ₦15,000/month

**ENTERPRISE**
- Unlimited churches
- Unlimited users
- Unlimited members
- Full feature set
- ₦35,000/month

### License Lifecycle

1. **Creation**
   - Super Admin → License → Generate
   - Select plan type
   - Set validity (30-365 days)
   - Set limits
   - Generate license key

2. **Activation**
   - Church visits `/register` with license key
   - System validates key
   - Tenant provisioning
   - Automated subdomain

3. **Renewal**
   - 30-day before expiry notification
   - Can extend license at any time
   - Auto-reactivation

4. **Suspension**
   - Automatic after expiry (grace period)
   - Manual suspension for violations
   - Restoration possible

5. **Revocation**
   - Permanent
   - All church data retained
   - Church must re-apply

### License Actions

**Generate**
```bash
# Create new license
# Specify plan, validity, limits
# Send key to church
```

**Extend**
```bash
# Extend existing license
# Specify extension period
# Update limits if needed
```

**Suspension**
```bash
# Suspend inactive tenant
# Can reactivate later
```

**Reactivation**
```bash
# Restore suspended tenant
# Charge for extension if applicable
```

---

## User Management

### Platform User Roles

1. **Super Admin**
   - Platform-wide permissions
   - Create/edit all licenses
   - Access to all support tickets
   - System configuration
   - Can suspend/reactivate tenants

2. **Platform Support Admin**
   - Help with church issues
   - Limited access to sensitive data
   - Manage support tickets
   - Can assist church admins

3. **Church Admin**
   - Limited to their church
   - Can create sub-admins
   - Full church management
   - No platform access

### Adding Platform Users

1. **Create Account**
   ```bash
   # Visit platform admin dashboard
   # Click "Add User"
   # Enter email
   # Assign role
   # Send invitation
   ```

2. **First Login**
   - User sets password
   - MFA setup (recommended)
   - Welcome email with setup guide

3. **Profile Setup**
   - Update profile
   - Set preferences
   - Configure notifications

### Managing Users

**Deactivate/Reactivate**
- Suspend accounts for violations
- Reactivate when resolved
- Transfer data to new user

**Role Changes**
- Promote to Super Admin
- Demote to regular user
- Revoke all permissions

### Authentication Security

**Password Policies**
- Minimum 12 characters
- Require uppercase, lowercase, numbers
- No password reuse
- Password expiration (90 days)
- MFA (recommended)

**Access Control**
- IP whitelisting (optional)
- Time-based access
- Session timeout (15 min)
- Failed attempt lockout

---

## Tenant Provisioning

### The Process

1. **License Validated**
   - System checks license
   - Verifies plan and limits
   - Validates not already activated

2. **Subdomain Selection**
   - Extract from license if provided
   - Auto-generate if not
   - Check availability
   - Prevent conflicts

3. **Tenant Creation**
   ```sql
   INSERT INTO tenants (
     id, name, subdomain, slug,
     plan_type, license_id, status
   ) VALUES (
     uuid(), 'Church Name', 'church-name', 'church-name',
     'STARTER', 'license-id', 'ACTIVE'
   )
   ```

4. **Database Initialization**
   - Church settings
   - Default branches
   - Church admin user
   - User permissions

5. **Activation**
   - Update license status to ACTIVATED
   - Create subscription
   - Send welcome email
   - Activate tenant

### Automated Workflow

**API Endpoint:**
```http
POST /api/tenant/provision?license=license-key
```

**Response:**
```json
{
  "success": true,
  "tenantId": "uuid",
  "subdomain": "church-name",
  "licenseKey": "CHMS-...",
  "redirect": "/app/church-name/setup"
}
```

### Manual Provisioning

**When needed:**
- License key activated manually
- Special subdomain assignments
- Emergency tenant creation

**Process:**
1. Access tenant provisioning page
2. Enter license key
3. Specify church details
4. Assign subdomain
5. Create admin credentials
6. Complete setup

---

## Security & Access

### Platform Security

**Tenant Isolation**
```sql
-- All queries include tenant_id check
SELECT * FROM members WHERE tenant_id = ?
-- No cross-tenant access
-- All admin actions tenant-specific
```

**Role-Based Access**
```javascript
// Super Admin: Access to everything
// Church Admin: Access to own tenant only
// Platform Support: Limited access
```

**Authentication**
- JWT-based authentication
- Session management
- Password hashing (bcrypt)
- Rate limiting
- CSRF protection

### Data Protection

**Nigeria Compliance**
- NDPC Act 2023 compliance
- Data encryption (AES-256)
- Privacy policy acceptance
- Data deletion requests
- Audit trails

**Secure Operations**
- Encrypted database connections
- Secure cookie handling
- Input validation
- Output encoding
- HTTPS enforcement

### Monitoring

**Security Events**
- Failed login attempts
- Password changes
- Role changes
- Access denied events
- Data modifications

**Alerting**
- Immediate: Critical security events
- Daily: Unusual activity
- Weekly: Summary reports

---

## Payments & Subscriptions

### Payment Providers

**Paystack**
- Nigerian payment processor
- NGN support
- Mobile money integration
- Bank transfers

**Flutterwave**
- Multiple currencies
- International cards
- Mobile money
- Bank transfers

**Manual**
- Cash payments
- Bank deposits
- Admin manual credit

### Billing Cycle

**Monthly**
- Auto-billing
- Invoice generation
- Payment reminders
- Failed payment handling

**Annual**
- Discount (10%)
- One-time charge
- Renewal reminders

### Payment Processing

**Webhook Security**
- Signature verification
- IP whitelisting
- Retry on failure
- Duplicate prevention

**Webhook Flow**
```
Client → Payment Provider → Webhook → ChMS
```

### Subscription Management

**Features**
- Upgrade/downgrade plans
- Payment method changes
- Invoice access
- Billing history
- Tax receipt generation

**Actions**
- Process payments
- Handle refunds
- Manage failed payments
- Generate invoices

---

## Monitoring & Analytics

### Platform Metrics

**Key Performance Indicators**
- **Active Tenants**: Number of active churches
- **License Revenue**: Monthly recurring revenue
- **New Registrations**: Daily/weekly growth
- **Support Tickets**: Volume and resolution time
- **System Health**: Uptime, error rates

**Dashboard Reports**
- **Daily**: Revenue, new tenants, tickets
- **Weekly**: Growth trends, payment processing
- **Monthly**: Subscription churn, plan mix
- **Annual**: Total growth, retention

### Tenant Health

**Individual Church Metrics**
- Active members
- Attendance rates
- Revenue generated
- User engagement
- Feature usage

**Health Score**
- Calculates overall platform health
- Flags issues requiring attention
- Provides recommendations

### Support Metrics

**Ticket Management**
- Volume by type
- Resolution time
- Customer satisfaction
- Escalation rate

**SLA Tracking**
- Response time targets
- Resolution targets
- Escalation procedures

---

## Support & Troubleshooting

### Common Issues

**License Problems**
- Invalid key format
- Already activated
- Expired
- Suspended

**Tenant Issues**
- Not provisioning
- Subdomain conflicts
- Database errors
- Access denied

**Payment Issues**
- Failed transactions
- Webhook failures
- Billing errors
- Refund processing

### Support Workflow

**Tier 1: Self-Service**
- Knowledge base
- Documentation
- FAQ
- Community forum

**Tier 2: Standard Support**
- Ticketing system
- Response: 24 hours
- Resolution: 72 hours
- Escalation: 48 hours

**Tier 3: Emergency Support**
- Urgent: Payment issues
- Critical: System down
- Life-threatening: Data loss
- Response: 1 hour

### Support Channels

**Web**
- Support portal
- Ticketing system
- Live chat
- Knowledge base

**Email**
- support@chms.com
- tech-support@chms.com
- billing@chms.com

**Phone**
- 24/7 support line
- For emergencies
- English/Igbo

---

## Configuration

### Environment Variables

```env
# Database
DATABASE_URL="postgresql://postgres:password@localhost:5432/chms"

# Authentication
NEXTAUTH_SECRET="your-secret"
NEXTAUTH_URL="https://yourchurchapp.com"

# Email
EMAIL_SERVER="smtp.gmail.com"
EMAIL_USER="your-email"
EMAIL_PASS="your-password"
EMAIL_FROM="noreply@chms.com"

# SMS
TWILIO_ACCOUNT_SID="your-sid"
TWILIO_AUTH_TOKEN="your-token"
TWILIO_PHONE_NUMBER="+1234567890"

# Payment
PAYSTACK_SECRET_KEY="pk_test_..."
FLUTTERWAVE_SECRET_KEY="your-key"

# Security
WEBHOOK_SECRET="your-webhook-secret"
ENCRYPTION_KEY="your-encryption-key"
```

### Configuration Files

**Prisma Schema**
- Database structure
- Security constraints
- Indexes
- Relations

**Next.js Config**
- Domain configuration
- Middleware
- CORS settings
- Cache policies

**Payment Config**
- Provider settings
- Webhook URLs
- Timeouts
- Retry policies

---

## Advanced Features

### API Access

**Platform API**
- REST API endpoints
- WebSocket support
- Rate limiting
- Authentication

**Church API**
- RESTful design
- WebSocket support
- Query filtering
- Pagination

### Integrations

**Third-Party**
- CRM systems
- Accounting software
- Communication platforms
- E-commerce

**Internal**
- Single sign-on
- Role-based access
- Workflow automation
- Reporting engines

### Enterprise Features

**Multi-Platform**
- Can host multiple platforms
- White-label options
- Custom branding
- Reseller support

**Enterprise Security**
- SOC 2 compliance
- GDPR compliance
- PCI DSS for payments
- Regular audits

---

## Emergency Procedures

### System Outage

**Steps**
1. Check all services
2. Verify database status
3. Notify stakeholders
4. Restore from backup
5. Rollback changes
6. Document incident

### Security Breach

**Immediate Actions**
1. Isolate affected systems
2. Containment
3. Investigation
4. Recovery
5. Report

### Payment Failure

**Response**
1. Identify issue
2. Refund affected churches
3. Notify customer
4. Fix payment processing
5. Prevent recurrence

---

## Changelog

### Version 0.1.0
- Initial release
- Core features:
  - Multi-tenant architecture
  - License management
  - User roles
  - Dashboard
  - Member management
  - Attendance tracking
  - Financial management
  - Events
- Planned features:
  - Advanced analytics
  - Mobile app
  - Additional integrations

### Planned Updates
- v0.1.1: Bug fixes
- v0.2.0: Mobile app
- v0.3.0: Advanced features
- v0.4.0: Enterprise features

---

## Contact Information

### Support

**Website:** https://chms.com/support  
**Email:** support@chms.com  
**Slack:** https://slack.chms.com  
**GitHub:** https://github.com/chms/support

### Business

**Sales:** https://chms.com/contact  
**Partnership:** https://chms.com/partnership  
**Enterprise:** https://chms.com/enterprise

### Technical

**Git:** https://github.com/chms  
**Documentation:** https://docs.chms.com  
**API:** https://api.chms.com/docs  
**Status:** https://status.chms.com

---

**Last Updated:** December 20, 2024  
**Version:** 0.1.0  
**Next Release:** v0.2.0

---

*This documentation is for Super Admins managing the ChMS platform. For church administrators, visit the user manual.*

**Super Admin Team**
**ChMS Platform**

---

## Contributing

This documentation is maintained by the Super Admin team. Contributions welcome:

1. Fork the repository
2. Make changes
3. Create pull request
4. Review and merge
5. Update documentation

**Maintainers:** superadmin@chms.com  
**Contributors:** All welcome

---

## Legal

**License:** MIT License  
**Copyright:** 2024 ChMS Team  
**Terms of Service:** https://chms.com/terms  
**Privacy Policy:** https://chms.com/privacy

**Platform Compliance:** NDPC Act 2023, GDPR, PCI DSS

---

For emergency support contact: emergency@chms.com

**End of Super Admin Guide**

---

*This guide is a living document. Updates will be made as features are added and improved.*