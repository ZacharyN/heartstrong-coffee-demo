# 1Password Staff Demo — Claude Code Prompt

## Objective
Build a lightweight demo website to show 1Password's autofill capabilities to staff on Monday. The site needs to look like a real SaaS product, but there is zero backend or authentication — it's purely a visual/form demo.

## Pages Required

### 1. Sign Up Screen
- Fields: **Email**, **Password** (with confirmation)
- No validation beyond matching passwords. On submit, show a success message or redirect to login.
- Goal: trigger 1Password's "Save Login" prompt.

### 2. Login Screen
- Fields: **Email**, **Password**
- No actual auth. On submit, accept any input and redirect to the Profile page.
- Goal: trigger 1Password's autofill of stored credentials.

### 3. Profile Page
- Fields: **Full Name**, **Street Address**, **City**, **State**, **ZIP Code**
- On submit, show a success/confirmation message.
- Goal: trigger 1Password's identity/autofill for addresses.

### 4. Order Form (Credit Card)
- Fields: **Credit Card Number**, **Expiration Date (MM/YY)**, **Security Code / CVC**
- On submit, show an order confirmation.
- Goal: trigger 1Password's credit card fill feature.

## Design Requirements
- Modern SaaS aesthetic: clean layout, maybe a simple sidebar or top nav, neutral color scheme (blues/grays/whites).
- Responsive — should look good on a laptop projected on screen.
- Include a fake company name/logo placeholder (e.g., "LumenEx" or "DemoApp") so it feels like a real product.
- Use standard `autocomplete` attributes on all fields so 1Password recognizes them:
  - `autocomplete="email"`, `autocomplete="new-password"`, `autocomplete="current-password"`
  - `autocomplete="name"`, `autocomplete="street-address"`, `autocomplete="address-level2"` (city), `autocomplete="address-level1"` (state), `autocomplete="postal-code"`
  - `autocomplete="cc-number"`, `autocomplete="cc-exp"`, `autocomplete="cc-csc"`
- Use proper `<input type="email">`, `<input type="password">`, `<input type="text" inputmode="numeric">` etc.

## Technical Constraints
- **No backend.** No database, no API, no auth.
- **No dependencies** beyond vanilla HTML/CSS/JS unless you want minimal Tailwind via CDN.
- All form submissions can just redirect or swap DOM content.
- Keep it to a single HTML file or a small multi-file site. Staff will open it locally (`file://` or `python -m http.server`).

## Deliverable
Complete, self-contained files ready to open in a browser and demo 1Password's save/login/identity/credit-card features.
