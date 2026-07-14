# Vulnerabilities Reference

This document catalogs the intentional vulnerabilities in the Globomantics Code Review Assistant demo app.

| # | Vulnerability | CWE | Location |
|---|----------------|-----|----------|
| 1 | SQL Injection via string concatenation | CWE-89 | `src/app.js` — `POST /contact` |
| 2 | Stored XSS via unescaped template output | CWE-79 | `src/views/contact.ejs` |
| 3 | Hardcoded admin credentials | CWE-798 | `src/app.js` — `ADMIN_CREDENTIALS` |

## Custom CodeQL Queries

- `ql/javascript/sql-injection.ql` — flags SQL queries built from tainted input
- `ql/javascript/hardcoded-credentials.ql` — flags object literals with hardcoded `username`/`password`
- `ql/javascript/security-suite.qls` — query suite bundling both queries above

Do not deploy this application. It exists solely for GitHub Advanced Security training.
