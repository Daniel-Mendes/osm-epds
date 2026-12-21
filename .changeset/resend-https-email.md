---
'ePDS': minor
---

Email sign-in continues to work on hosting providers that block outbound SMTP.

**Affects:** End users, Operators

**End users:** Sign-in and account email codes are delivered reliably when the operator uses the HTTPS email transport.

**Operators:** Set `EMAIL_PROVIDER=resend` and `RESEND_API_KEY` on the auth service to use Resend’s HTTPS API. `SMTP_HOST`, `SMTP_PORT`, and SMTP credentials are not used in this mode.
