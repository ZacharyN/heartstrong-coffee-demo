# Heartstrong Coffee — Customer Portal Demo

A small, self-contained customer portal website for **Heartstrong Coffee**, a
fictional company used to demonstrate business and technology principles in a
consulting and training context. The site looks and behaves like a real modern
SaaS product, which makes it a convenient, neutral sandbox for demos, workshops,
and walkthroughs — without exposing any real company's data or branding.

There is **no backend**: it's pure HTML, CSS, and JavaScript. Every form simply
validates lightly, shows a confirmation, and moves on. Nothing is stored or sent
anywhere, so it's safe to run, fork, and modify freely.

## What's inside

A four-screen customer journey, plus a landing page:

| Page | Purpose |
|------|---------|
| `index.html` | Marketing landing page with calls to action |
| `signup.html` | Create an account (email + password) |
| `login.html` | Sign in |
| `profile.html` | Shipping / identity details (name, address, etc.) |
| `order.html` | Checkout with payment details |

Shared styling and behavior live in `assets/styles.css` and `assets/app.js`.
The interface is styled with [Tailwind CSS](https://tailwindcss.com) loaded via
CDN, so there is no build step.

## Running it on another machine

Because it's static, you only need the files and a way to view them in a browser.

### Option 1 — Clone and serve locally (recommended)

A local web server avoids any `file://` quirks and behaves just like the real
thing. Any static server works; Python's built-in one needs no extra install:

```bash
git clone https://github.com/ZacharyN/heartstrong-coffee-demo.git
cd heartstrong-coffee-demo
python -m http.server 8000
```

Then open <http://localhost:8000> in your browser.

> Prefer Node? `npx serve` from the project folder works too.

### Option 2 — Open the files directly

You can also just double-click `index.html` (or any page) to open it in your
browser via `file://`. This works for a quick look, though serving it locally
(Option 1) is more representative of real-world behavior.

### Requirements

- A modern web browser (Chrome, Firefox, Edge, or Safari).
- An internet connection on first load (Tailwind CSS and the web font are
  pulled from a CDN).
- Optional: Python 3 **or** Node.js, only if you want to serve it locally.

## Customizing

The look is driven by a small Tailwind theme block (a warm coffee palette)
defined inline in each page's `<head>`, and the shared form behavior lives in
`assets/app.js`. Both are intentionally simple so the site is easy to adapt for
new scenarios.
