# Security Policy

## Scope

This is a static portfolio site with no backend, no database, and no user authentication. The attack surface is minimal. However, the following areas are in scope:

- Client-side XSS vulnerabilities
- Dependency vulnerabilities (npm packages)
- Exposed sensitive data in source code
- Misconfigured PWA / service worker behavior
- Third-party script risks (Smartlook, Google Fonts)

## Reporting a Vulnerability

If you discover a security issue, please **do not open a public GitHub issue**.

Contact the maintainer directly:
- Email: listed in `src/data/personal.ts`
- GitHub: [@Mostafa-SAID7](https://github.com/Mostafa-SAID7)

Please include:
- Description of the vulnerability
- Steps to reproduce
- Potential impact
- Suggested fix (if any)

You will receive a response within 72 hours.

## Dependency Auditing

Run a dependency audit at any time:

```bash
npm audit
```

To auto-fix non-breaking issues:

```bash
npm audit fix
```

## Known Accepted Risks

| Risk | Reason Accepted |
|------|----------------|
| `npm audit` high severity warnings | Caused by React 19 peer dep conflicts in dev dependencies — not exploitable in a static build |
| Smartlook third-party script | Session recording tool — no PII is collected beyond interaction data |
| Google Fonts external request | Standard CDN usage — no user data sent |

## Content Security Policy

For production deployments, consider adding a CSP header via your hosting provider:

```
Content-Security-Policy:
  default-src 'self';
  script-src 'self' 'unsafe-inline' https://web-sdk.smartlook.com;
  style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
  font-src 'self' https://fonts.gstatic.com;
  img-src 'self' data: https:;
  connect-src 'self' https://web-sdk.smartlook.com;
```
