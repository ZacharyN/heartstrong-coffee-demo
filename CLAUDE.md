# Heartstrong Coffee — 1Password Autofill Demo

Static demo site (no backend) used to showcase 1Password autofill, save-login,
identity, and credit-card features to 1Password staff. Themed as the fictional
"Heartstrong Coffee" customer portal.

## What this is / isn't
- **Is:** plain HTML/CSS/JS, styled with Tailwind via Play CDN. Opened locally
  via `file://` or `python -m http.server 8000`.
- **Isn't:** there is NO backend, auth, database, or build step. `main.py` and
  `pyproject.toml` are unused IDE scaffolding — ignore them.

## The whole point
Forms must have correct `type`, `name`, `id`, `<label for>`, and `autocomplete`
attributes so 1Password recognizes them. Never remove or weaken these. See the
autocomplete table below.

| Field | type | autocomplete |
|-------|------|-------------|
| Email | email | email |
| New password (signup ×2) | password | new-password |
| Password (login) | password | current-password |
| Full Name | text | name |
| Street Address | text | street-address |
| City | text | address-level2 |
| State | text | address-level1 |
| ZIP | text (inputmode numeric) | postal-code |
| Card number | text (inputmode numeric) | cc-number |
| Expiration | text (inputmode numeric) | cc-exp |
| CVC | text (inputmode numeric) | cc-csc |

## Structure
`index.html` (landing) → `signup.html` → `login.html` → `profile.html` →
`order.html`. Shared logic in `assets/app.js`, custom CSS in `assets/styles.css`.
Every form uses `data-redirect="<next>.html"`; `app.js` intercepts submit,
shows a toast, and navigates. No real submission ever happens.

## Design system
Tailwind Play CDN + inline `tailwind.config` (same on every page). Warm coffee
palette: `coffee.50–900`, `cream`, `espresso`; font Inter. Reuse the nav, logo
SVG, card, label/input/button utility recipes across all pages — keep them
identical for consistency.

## Running
`python -m http.server 8000` then open http://localhost:8000 (preferred over
file:// so relative asset paths and navigation behave normally).
