# SAVIXO — Shop Smarter. Save More.

SAVIXO is a clean, responsive shopping-discovery and price-comparison project.

## Current foundation
- White and electric-blue responsive interface
- Mandatory sign-in gate (no guest access)
- Sign-in, sign-up, email verification flow and password reset UI using Supabase Auth
- Required Terms acceptance and Privacy Policy acknowledgement during registration
- Demo product catalogue with clearly labelled illustrative prices
- Category filtering and search
- Device-local demo watchlist
- Privacy Policy, Terms & Conditions, Cookie Policy and Affiliate Disclosure pages

## Important status
This is the first frontend foundation, **not a finished live price-comparison service**. Product cards use sample data. No retailer price feeds, price-history database, alert delivery, account deletion workflow or admin dashboard is connected yet. Do not describe sample prices as real prices.

## 1. Create a Supabase project
1. Create a project at https://supabase.com/ (ask a parent/guardian to supervise account setup if needed).
2. In the Supabase dashboard, open **Authentication → Providers → Email** and enable email/password sign-in.
3. Keep email confirmation enabled.
4. In **Authentication → URL Configuration**, add your deployed website URL to Site URL and allowed redirect URLs. For local testing, add your local development URL too.
5. Open **Project Settings → API** and copy the Project URL and anon/public key. Never put a service-role key in browser code.

## 2. Configure the frontend
Open `app.js` and replace:
- `https://YOUR-PROJECT.supabase.co` with your Supabase Project URL
- `YOUR_SUPABASE_ANON_KEY` with the Supabase anon/public key

The anon key is intended for browser use only when your database is protected by correct Row Level Security policies. Never add a service-role key or password to this repository.

## 3. Run locally
You can open `index.html` for the visual preview. For authentication testing, use a local static server (for example, VS Code Live Server) and add that exact origin to Supabase's allowed redirect URLs.

## 4. Free hosting
GitHub Pages can host this static frontend:
1. Open repository **Settings → Pages**.
2. Under Build and deployment, choose **Deploy from a branch**.
3. Choose `main` and `/(root)`, then Save.
4. Wait for GitHub Pages to publish the site.
5. Add the published URL to Supabase's allowed redirect URLs.

A static host does not make private backend secrets safe. Supabase must enforce access rules server-side.

## Before public launch
- Add a verified support/contact email to every legal page.
- Have a parent/guardian review the service, accounts and legal obligations.
- Complete account deletion and data export/request handling.
- Add database tables and Row Level Security policies before storing user data.
- Connect a permitted, reliable product-data source; do not scrape sites against their terms.
- Implement actual price history, alerts, admin controls and error handling.
- Review the Privacy Policy, Terms and cookie disclosures so they match the actual implementation and applicable law.

## Project files
- `index.html` — app shell and mandatory auth UI
- `styles.css` — responsive visual design
- `app.js` — Supabase Auth integration and demo catalogue
- `privacy.html`, `terms.html`, `cookie-policy.html`, `affiliate-disclosure.html` — starter legal pages
