# Clinical Research Tools — Table1 Generator

A browser-based tool that builds publication-grade "Table 1" (baseline characteristics)
for clinical research papers. All statistics are computed **in the browser** by real R
(WebR / WebAssembly) using the `tableone` package, so the data never leaves the user's
computer. Excel download is gated behind a Stripe payment.

## Structure
- `index.html` — the full app (R/tableone engine + UI)
- `api/checkout.js` — creates a Stripe Checkout session
- `api/verify.js` — verifies the payment server-side before the browser generates the Excel

## Environment variable (set in Vercel)
- `STRIPE_SECRET_KEY` — your Stripe secret key (`sk_test_...` for testing, `sk_live_...` for production)

## Privacy
Patient data is processed entirely client-side. The serverless functions only handle
payment; they never receive the dataset or the generated table.
