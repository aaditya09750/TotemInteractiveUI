# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 3.x.x   | :white_check_mark: |
| 2.x.x   | :x:                |

## Reporting a Vulnerability

If you discover a security vulnerability in the Totem Tech web platform, please report it responsibly:

1. **Email**: Send a detailed report to **info@toteminteractive.in**
2. **Do NOT** open a public issue for undisclosed security vulnerabilities
3. Include steps to reproduce the issue and any relevant request/response details
4. Allow reasonable time for triage and remediation before public disclosure

## Security Headers

This project enforces the following response headers via `next.config.mjs`:

| Header                      | Value                                          |
| --------------------------- | ---------------------------------------------- |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` |
| `X-Content-Type-Options`    | `nosniff`                                      |
| `X-Frame-Options`           | `SAMEORIGIN`                                   |
| `Referrer-Policy`           | `strict-origin-when-cross-origin`              |
| `Permissions-Policy`        | `camera=(), microphone=(), geolocation=()`     |

## Dependencies

Run `pnpm audit` regularly to inspect dependencies for known vulnerabilities.
