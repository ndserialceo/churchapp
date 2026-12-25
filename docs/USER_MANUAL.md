# User Manual: Church Management System (ChMS)
## For Church Administrators

**Version:** 0.1.0  
**Published:** December 20, 2024  
**Target Audience:** Church Administrators, Pastors, Finance Officers, Membership Officers

---

## Table of Contents

1. [Getting Started](#getting-started)
2. [Dashboard Overview](#dashboard-overview)
3. [Membership Management](#membership-management)
4. [Attendance Tracking](#attendance-tracking)
5. [Financial Management](#financial-management)
6. [Events & Programmes](#events--programmes)
7. [Departments & Workers](#departments--workers)
8. [Pastoral Care](#pastoral-care)
9. [Reporting & Analytics](#reporting--analytics)
10. [Settings & Configuration](#settings--configuration)
11. [Troubleshooting](#troubleshooting)
12. [FAQ](#faq)

---

## Getting Started

### First-Time Setup

After your administrator completes the onboarding wizard:

1. **Login**: Visit your church's subdomain (e.g., `gracechapel.yourchurchapp.com`)
2. **Password Security**:
   - Use at least 12 characters
   - Mix uppercase, lowercase, numbers, symbols
   - Enable 2FA under Settings → Security
3. **Complete Setup**:
   - Add church logo
   - Configure service schedules
   - Set up departments
   - Import existing members (CSV/Excel)

### Understanding Your Dashboard

The main dashboard shows:

| Metric | Description | Action |
|--------|-------------|--------|
| Total Members | Count of active members | Click to manage |
| Today's Attendance | People present today | Click to view |
| Income | Today's financial inflows | Click to view |
| Events | Upcoming services | Click to view |

---

## Membership Management

### Adding a New Member

**From the menu:** Members → Add Member

**Fields to complete:**
- Full Name
- Date of Birth
- Phone Number (mobile for SMS)
- Email Address
- Residential Address
- Emergency Contact
- Date Joined
- Branch (if multi-branch)
- Department(s)
- Marital Status

**After adding:**
- Member gets a unique ID
- QR code generated for attendance
- Optional: Create family record

### Importing Members from Excel/CSV

1. Download the template from Members → Import
2. Fill in columns:
   - Name, Email, Phone, DOB, Address
3. Upload the file
4. Review duplicates before confirming

**Best practices:**
- Clean data before import
- Use consistent date formats
- Verify phone numbers
- Group by branch/department

### Searching Members

Use the search bar to find by:
- Name (partial match)
- Email
- Phone number
- Member ID

**Filters available:**
- Branch
- Department
- Status (active/inactive)
- Date joined

---

## Attendance Tracking

### Recording Attendance

**Method 1: Manual Entry**
1. Go to Attendance → New Record
2. Select service (Sunday, Fellowship, Children's, etc.)
3. Mark present members
4. Save

**Method 2: QR Code**
1. Members scan their QR at check-in
2. Auto-recorded
3. View real-time attendance

**Method 3: Bulk from Excel**
1. Download attendance template
2. Print for handwritten sign-in
3. Scan and upload
4. Process batch

### Viewing Attendance Reports

**Reports available:**
- Weekly
- Monthly
- Quarterly
- Annual
- By member
- By department
- By branch

**Export options:**
- PDF (printable)
- Excel (spreadsheet)
- CSV (raw data)

### Absentee Management

The system flags:
- Members not present for 4+ consecutive weeks
- New converts not attending
- Workers missing duty
- Children's church absences

**Actions:**
- Assign follow-up (Pastoral → Assign)
- Send SMS/email reminder
- Mark as "traveling" or "on leave"

---

## Financial Management

### Recording Income

**Types of income:**
- Tithes
- Offerings
- Special offerings
- Pledges
- Donations
- Event payments
- Mission contributions

**Recording method:**
1. Finance → Record Income
2. Select category
3. Enter amount
4. Note donor (optional)
5. Select branch (if multi-branch)
6. Save

**Receipt generation:**
- System auto-generates receipt
- Print or email to donor
- Keep for records

### Budgeting

1. Finance → Budgets → New Budget
2. Set annual/quarterly budgets by category
3. Track spending against budget
4. Alert when 80% of budget used

**Example:**
- Operating budget: ₦500,000/month
- Building fund: ₦200,000/month
- Missions: ₦50,000/month

### Expense Tracking

1. Finance → Record Expense
2. Enter amount, vendor, category
3. Attach receipt (photo or scan)
4. Approval workflow if > ₦50,000
5. Track by branch/department

**Approval levels:**
- Under ₦50,000: Finance Officer approves
- ₦50,000 - ₦500,000: Church Admin + Finance
- Over ₦500,000: Church Owner/Pastor

### Financial Reports

**Available reports:**
- Income vs. Expense
- Budget vs. Actual
- Giving trends (by member)
- Restricted fund tracking
- Branch-by-branch breakdown
- Year-end summary

**Export:**
- PDF: For church board
- Excel: For detailed analysis
- CSV: For accountant

---

## Events & Programmes

### Creating an Event

1. Events → New Event
2. Enter details:
   - Title (Conference, Retreat, etc.)
   - Date & time
   - Location
   - Expected attendance
   - Registration fee
   - Budget
3. Save and publish
4. Send announcements

### Event Registration

**Process:**
1. Members register via app/web
2. Payment (if fee required)
3. Confirmation sent
4. Attendance recorded
5. Post-event report

**Event reports:**
- Attendance
- Revenue collected
- Expenses
- Profit/loss
- Participant list

---

## Departments & Workers

### Creating a Department

1. Departments → New Department
2. Name: Choir, Ushering, Media, etc.
3. Assign leader
4. Define members
5. Set meeting time

**Common departments:**
- Choir
- Ushering
- Media/Production
- Children's Ministry
- Evangelism
- Prayer
- Welfare
- Protocol
- Security
- Technical

### Worker Management

**Tracking workers:**
- Role (leader, co-leader, member)
- Assigned shifts
- Duty rosters
- Training completed
- Performance notes

**Duty rosters:**
1. Create weekly schedule
2. Assign specific duties
3. Send notifications
4. Track completion
5. Generate reports

**Examples:**
- Sunday: 8 AM - Choir, 9 AM - Ushering
- Wednesday: 7 PM - Media, 7:30 PM - Prayer
- Saturday: 4 PM - Technical setup

---

## Pastoral Care

### Prayer Requests

**Receiving requests:**
1. Members submit via app
2. Pastor/Counsellor reviews
3. Assign to prayer team
4. Follow up
5. Close when answered

**Confidentiality:**
- Only assigned staff see details
- No admin access to notes
- Respect privacy
- Document follow-ups

### Hospital Visitation

**Process:**
1. Receive hospitalization notification
2. Assign visitation team
3. Schedule visit
4. Document visit notes
5. Follow up with family

**Required information:**
- Patient name
- Hospital
- Visitation times
- Visiting team
- Notes from visit
- Follow-up schedule

### Counselling

**Bookings:**
1. Member requests counselling
2. Pastor/Counsellor sets time
3. Appointment scheduled
4. Session completed
5. Notes documented
6. Follow-up if needed

**Confidential:**
- No one else sees details
- Only counsellor and member
- Stored securely
- Access logged

---

## Reporting & Analytics

### Dashboard Metrics

**Overview:**
- Total members
- Attendance rate
- Income vs. expenses
- New members
- First-time visitors
- Active departments

**Trends:**
- Attendance over time
- Financial growth
- Membership growth
- Event participation
- Giving patterns

### Custom Reports

**Available dimensions:**
- By time period
- By branch
- By department
- By member
- By financial category

**Output formats:**
- PDF (for printing/sharing)
- Excel (for analysis)
- CSV (raw data)
- Chart (visual)

**Examples:**
- Attendance by day
- Income by source
- Giving by member
- Event participation

---

## Settings & Configuration

### Church Profile

**Fields to maintain:**
- Church name
- Logo
- Denomination
- Contact info
- Address
- Service times
- Website/social media

### User Management

**Roles:**
- **Church Owner**: Full access, settings control
- **Church Admin**: Admin everything, manage users
- **Branch Pastor**: Manage branch, view reports
- **Finance Officer**: Manage finance, view income/expenses
- **Membership Officer**: Manage members, track attendance
- **Department Head**: Manage department, assign duties
- **Member**: View own profile, attend events

**Adding users:**
1. Settings → Users → New User
2. Enter email
3. Assign role
4. Invite user
5. User sets password

**Removing users:**
1. Deactivate account
2. Transfer data to another user
3. Do not delete (for audit trail)

### Communication Preferences

**By member:**
- SMS: Yes/No
- Email: Yes/No
- WhatsApp: Yes/No
- Birthday greeting: Yes/No
- Event reminder: Yes/No

**System-wide:**
- Default: Email
- Optional: SMS, WhatsApp
- Announcements: All channels
- Reminders: All channels

---

## Troubleshooting

### Common Issues

**Q: Can't log in**
- Reset password (Settings → Password Reset)
- Check email is correct
- Verify account not suspended
- Contact support

**Q: Attendance not showing**
- Verify service date
- Check branch/department filter
- Clear cache
- Refresh page

**Q: Financial reports wrong**
- Verify category mapping
- Check date range
- Look for unapproved expenses
- Export CSV to verify

**Q: Member not in department**
- Confirm department assignment
- Check status (active/inactive)
- Verify branch

**Q: Event registration failed**
- Check payment details
- Verify event not full
- Confirm user has account

### Contact Support

**If issue persists:**
1. Check FAQ below
2. Contact support: support@yourchurchapp.com
3. Provide:
   - Error message/screenshot
   - What you were doing
   - When it started
   - Your login credentials

---

## FAQ

### General

**Q: How many users can have the app?**
A: Depends on your plan (Starter/Growth/Enterprise). Check Settings → Plan.

**Q: Can I have multiple branches?**
A: Yes, Growth and Enterprise plans. Set up in Settings → Branches.

**Q: Is my data secure?**
A: Yes, encrypted in transit and at rest. Multi-tenant isolation. Regular backups.

**Q: Can I export my data?**
A: Yes, all reports export to PDF/Excel/CSV. Full data export available on request.

**Q: What happens if I cancel?**
A: Data accessible for 30 days after. Then deleted per data policy.

### Membership

**Q: How do I duplicate a member?**
A: Create new entry, copy details manually. No bulk duplicate feature.

**Q: Can I track family relationships?**
A: Yes, use family records. Link spouses/children.

**Q: What's a "membership category"?**
A: Regular, associate, honorary. Set based on your church's rules.

### Finance

**Q: How do I track pledges?**
A: Finance → Pledges → New Pledge. Track progress monthly.

**Q: What's a "restricted fund"?**
A: Funds designated for specific purpose (building, missions, etc.). Tracked separately.

**Q: Can I integrate with my bank?**
A: Not directly yet. Use Paystack/Flutterwave for online payments. Bank transfers recorded manually.

### Events

**Q: Can I sell tickets for events?**
A: Yes, use registration fee. Processed via Paystack/Flutterwave.

**Q: How do I track event expenses?**
A: Finance → Record Expense → Category: Event. Link to specific event.

---

## Data Privacy & Security

### NDPC Compliance

We comply with the Nigeria Data Protection Act 2023:
- Data encrypted at rest
- Consent-based processing
- Data minimization
- Right to deletion
- Audit logs

### Member Privacy

- Members can view/delete their data
- Sensitive fields (counselling, health) access-restricted
- No public APIs expose personal data
- Regular security audits

---

## Quick Reference

### Common URLs

| Action | URL |
|--------|-----|
| Login | `https://[your-church].yourchurchapp.com/login` |
| Dashboard | `/dashboard` |
| Members | `/members` |
| Attendance | `/attendance` |
| Finance | `/finance` |
| Events | `/events` |
| Settings | `/settings` |
| Reports | `/reports` |
| Admin | `/admin` |

### Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| Ctrl + K | Command palette |
| Ctrl + F | Search |
| Ctrl + N | New (context-dependent) |
| Escape | Close modal |
| Tab | Navigate forms |

---

**Need more help?**
- Visit support portal: https://support.yourchurchapp.com
- Check documentation: https://docs.yourchurchapp.com
- Contact: support@yourchurchapp.com

**Version:** 0.1.0  
**Updated:** December 20, 2024
