# UW Student Portal – Secure Access Control Lab 07

## 1. Project Introduction
This project demonstrates secure access control in a University Student Portal using Role-Based Access Control (RBAC). It uses Node.js and Express.js to implement authentication, authorization, and ownership checks.

## 2. RBAC Model and Permission Matrix

The system uses four roles:
- Student
- Teacher
- Admin

| Permission | Student | Teacher | Admin |
|---|---|---|---|
| View Own Result | Yes | Yes | Yes |
| View All Results | No | Yes | Yes |
| View Admin Panel | No | No | Yes |
| Update Own Profile | Yes | Yes | Yes |
| Download Reports | No | Yes | Yes |
| Manage Users | No | No | Yes |

## 3. Vulnerabilities V1–V7

- **V1 – Broken Access Control:** Unauthorized access to student results.
- **V2 – IDOR:** Users could access another student's result.
- **V3 – Missing Authorization:** Unauthorized users could access admin routes.
- **V4 – Role Manipulation:** Users could attempt to change their role through request headers.
- **V5 – Mass Assignment:** Users could attempt to update restricted profile fields.
- **V6 – Path Traversal:** Unsafe file paths could expose restricted files.
- **V7 – Unauthorized Deletion:** Users could attempt to delete other accounts.

## 4. Security Fixes

- Authentication middleware verifies bearer tokens.
- Authorization middleware checks user permissions.
- Ownership checks restrict access to personal results.
- Roles are retrieved from server-side user records.
- Profile updates only allow the name field.
- File paths are validated using safe filename handling.
- User deletion requires the manage_users permission.

## 5. Manual Test Results

| Case | Expected Result | Actual Result |
|---|---|---|
| A | 200 OK | Passed |
| B | 200 OK | Passed |
| C | 403 Forbidden | Passed |
| D | 403 Forbidden | Passed |
| E | 401 Unauthorized | Passed |
| F | 403 Forbidden | Passed |
| G | Role unchanged | Passed |
| H | 403 Forbidden | Passed |

## 6. Tools Used
- Node.js
- Express.js
- JavaScript
- Visual Studio Code
- Git and GitHub
- PowerShell
- Jest and Supertest

## 7. Security Limitations
- Demo tokens are hard-coded.
- Password hashing is not implemented.
- Token expiration is not implemented.
- HTTPS is not configured.
- Rate limiting is not implemented.
- Audit logging is not implemented.
- Data is stored in memory.