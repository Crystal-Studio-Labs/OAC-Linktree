# Security Policy — OAC × CSL Link Hub

## Supported Versions

Only the latest release on the `main` branch is actively supported with security patches and dependency updates.

| Version | Supported | Vulnerability Status |
| :--- | :--- | :--- |
| `v1.2.x` | Yes | Clean static build (`npm audit` verified) |
| `< 1.2` | No | Deprecated |

---

## Security Architecture & Best Practices

1. **Modern Static Stack**:
   - Built with Vite 6, React 18, TypeScript, and Tailwind CSS with zero server-side secret storage.

2. **Cross-Site Scripting (XSS) Prevention**:
   - Zero `dangerouslySetInnerHTML` invocations.
   - Strict protocol validation on outbound card links (`/^(https?:\/\/|mailto:)/i`), allowing only safe internal hash routes (`#sub-divisions`, `#coming-soon`) for in-app navigation.

3. **Tabnabbing & Origin Isolation**:
   - External links enforce `target="_blank"` with `rel="noopener noreferrer"`.
   - `window.open` passes `'noopener,noreferrer'`.
   - Strict referrer policy (`strict-origin-when-cross-origin`) and `X-Content-Type-Options: nosniff`.

4. **Zero Secret Footprint**:
   - No backend credentials, private API keys, or access tokens are stored in this repository.

---

## Reporting a Vulnerability

Send detailed reproduction steps and affected environments to **`info@joinoac.in`** with the subject line `[SECURITY] OAC Link Hub Vulnerability Report`.

Please do not open public GitHub issues for undisclosed security vulnerabilities.
