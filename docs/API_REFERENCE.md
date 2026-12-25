# API Reference: Church Management System (ChMS)
## Version 0.1.0

## Authentication

### POST /api/auth/login
Login to platform or church.

**Request body:**
```json
{
  "email": "admin@church.com",
  "password": "SecurePass123!",
  "tenant": "church-subdomain"  // optional
}
```

**Responses:**
```json
// Success
{
  "user": {
    "id": "uuid",
    "email": "admin@church.com",
    "role": "SUPER_ADMIN",
    "tenantId": "tenant-id"
  },
  "tenantId": "tenant-id",
  "accessToken": "jwt-token"
}

// Validation errors
{
  "error": "Invalid email or password"
}
```

### POST /api/auth/register
Register new church tenant.

**Request body:**
```json
{
  "name": "Church Name",
  "subdomain": "church-name",
  "email": "admin@church.com",
  "password": "SecurePass123!",
  "licenseId": "license-id"
}
```

### POST /api/auth/logout
Logout current user.

---

## Super Admin API

### POST /api/super-admin/generate-license
Generate license key.

**Request body:**
```json
{
  "churchName": "Grace Chapel",
  "planType": "STARTER",
  "validityDays": 365,
  "maxBranches": 1,
  "maxUsers": 50,
  "maxMembers": 500,
  "internalNotes": "New church startup"
}
```

**Response:**
```json
{
  "success": true,
  "licenseKey": "CHMS-XXXX-XXXX-XXXX-XXXX",
  "licenseId": "license-uuid",
  "tenantId": ""
}
```

### POST /api/super-admin/activate-license
Activate license for church registration.

---

### GET /api/super-admin/tenants
List all registered tenants.

**Query params:**
- `status`: all|active|suspended|expired
- `plan`: STARTER|GROWTH|ENTERPRISE
- `page`: page number
- `limit`: items per page

**Response:**
```json
{
  "tenants": [{...tenant data}],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 50,
    "pages": 3
  }
}
```

### GET /api/super-admin/tenants/:id
Get specific tenant details.

### DELETE /api/super-admin/tenants/:id
Suspend/expire tenant.

### GET /api/super-admin/licenses
List all licenses.

### POST /api/super-admin/licenses/:id/extend
Extend license validity.

### POST /api/super-admin/licenses/:id/suspend
Suspend license.

### POST /api/super-admin/licenses/:id/reactivate
Reactivate suspended license.

### POST /api/super-admin/licenses/:id/revoke
Revoke license permanently.

### GET /api/super-admin/audit-logs
View platform audit logs.

---

## Church Admin API

### GET /api/dashboard/stats
Get dashboard statistics.

### GET /api/members?search=&branch=&department=&page=&limit=
List members with filtering.

### POST /api/members
Create new member.

### GET /api/members/:id
Get member details.

### PUT /api/members/:id
Update member.

### DELETE /api/members/:id
Delete member (soft delete).

### GET /api/attendance/today?date=
Get today's attendance.

### GET /api/finance/today?date=
Get today's financial summary.

### POST /api/events
Create new event.

### GET /api/events/:id
Get event details.

### POST /api/events/:id/register
Register for event.

### GET /api/departments
List departments.

### POST /api/departments
Create department.

### GET /api/prayer-requests
List prayer requests.

### POST /api/prayer-requests
Create prayer request.

### GET /api/notification-templates
List notification templates.

### POST /api/notification-templates
Create template.

---

## Payment API

### POST /api/payments/webhook
Payment provider webhook.

**Headers:**
- `x-provider`: "paystack" or "flutterwave"
- `x-signature`: webhook signature

**Body:**
```json
{
  "reference": "ref-12345",
  "amount": 500000,  // in kobo/paye
  "status": "success",
  "transaction_id": "tx-1234"
}
```

### GET /api/payments/history?date=
Payment transaction history.

### POST /api/payments/refund
Process refund.

### GET /api/payments/methods
List payment methods.

---

## API Error Responses

**Format:**
```json
{
  "error": "Error message",
  "code": "ERROR_CODE",
  "details": { ... }
}
```

**Status Codes:**
- `400`: Bad request
- `401`: Unauthorized
- `403`: Forbidden (cross-tenant)
- `404`: Not found
- `422`: Validation error
- `429`: Rate limited
- `500`: Server error

**Example Error:**
```json
{
  "error": "Subdomain already taken",
  "code": "SUBDOMAIN_CONFLICT",
  "details": { "subdomain": "existing-name" }
}
```

---

## Rate Limiting

**Global:** 100 requests/minute per IP  
**Auth:** 10 requests/minute per user  
**Tenant:** 50 requests/minute per tenant  
**Export:** 5 requests/hour per user

Headers include:
- `X-RateLimit-Limit`
- `X-RateLimit-Remaining`
- `X-RateLimit-Reset`

---

## Webhook Security

**Paystack**
- Verify `x-signature` header
- Check timestamp (within 5 min)
- Validate event type
- Respond within 5 seconds

**Flutterwave**
- Check `x-flw-signature` header
- Verify hash
- Validate against secret key
- Log all events

---

## Client SDK (Optional)

**JavaScript:**
```javascript
import { ChMSClient } from '@church-management/client';

const client = new ChMSClient({
  baseUrl: 'https://api.chms.com',
  token: 'jwt-token',
});

// Usage
await client.auth.login({ email, password });
await client.tenants.list();
await client.members.search({ name });
```

---

## Deprecation Policy

**Minimum 90 days notice** before API changes.  
**Semantic versioning:** Major.Minor.Patch  
**Breaking changes:** Only in major versions  
**Deprecation:** Minor versions only  
**Documentation:** Always updated
