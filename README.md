# Thai Ghar Buff Meatballs

A production-ready Next.js Cash on Delivery sales funnel: product landing page, checkout, thank-you page, Google Sheets order capture, and Gmail SMTP notifications.

## Recommended stack and order flow

Next.js App Router powers the frontend and secure server API route. The browser sends the form only to `POST /api/order`; the server validates product pricing, creates a unique order ID, appends the order to Google Sheets, then sends both the business and customer emails. It returns success only after all three actions finish. The checkout redirects to `/thank-you` only after that success response.

All credentials remain server-side in environment variables. No online payment integration is included—every order uses Cash on Delivery.

## Run locally

1. Install Node.js 20 or newer.
2. Copy `.env.example` to `.env.local` and fill every required value.
3. Run `npm install`.
4. Run `npm run dev`, then open `http://localhost:3000`.

Test with a real email address. A successful test order must appear in the sheet and create two emails. If the sheet or either email fails, the checkout stays on-screen and shows an error. This intentionally prevents a customer from seeing a false successful order.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `GOOGLE_SHEET_ID` | ID from the spreadsheet URL between `/d/` and `/edit` |
| `GOOGLE_SHEET_TAB_NAME` | Exact sheet tab name; use `sheet 1` for your current tab |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | Google Cloud service-account email shared with the spreadsheet |
| `GOOGLE_PRIVATE_KEY` | Service-account private key; retain `\\n` in `.env.local` |
| `BUSINESS_EMAIL` | Where new-order notifications are sent (`dineshdrai09@gmail.com`) |
| `EMAIL_FROM` | Verified sender, such as `Thai Ghar Buff Meatballs <your@gmail.com>` |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | SMTP login values; Gmail uses host `smtp.gmail.com`, port `587`, and a Google App Password |
| `BRAND_NAME` | Brand shown on emails |
| `NEXT_PUBLIC_SITE_URL`, `FRONTEND_URL` | Public production URL, e.g. `https://your-site.vercel.app` |

`EMAIL_SERVICE_API_KEY` is included for a future Resend/Brevo integration, but the current implementation uses SMTP values.

## Google Spreadsheet setup

1. Create a Google Sheet and name its tab exactly `sheet 1` (or change `GOOGLE_SHEET_TAB_NAME`).
2. Add this header row in columns A–M:

   `Order ID | Date & Time | Customer Name | Phone Number | Email Address | Exact Location | Product Name | Quantity | Price Per Piece | Total Price | Payment Method | Order Status | Notes`

3. In Google Cloud Console, create a project, enable **Google Sheets API**, then create a Service Account and JSON key.
4. Copy the service account `client_email` and `private_key` to `.env.local`. Convert literal new lines in the key to `\\n`.
5. Share the spreadsheet with the service-account email as **Editor**.
6. In the sheet select the **Order Status** column, choose **Data → Data validation → Dropdown**, and add: `New Order`, `Order Confirmed`, `Order Ongoing`, `Delivered`, `Cancelled`.
7. Select the full header row and choose **Data → Create a filter** for fast order filtering.

## Gmail setup

For Gmail SMTP, enable 2-Step Verification for the sending Google account and create an **App Password**. Put that App Password—not your normal Gmail password—in `SMTP_PASS`. `EMAIL_FROM` must be an address Gmail accepts for that SMTP account.

## Deploy to Vercel

1. Push this repository to GitHub and import it at [Vercel](https://vercel.com/new).
2. Add every `.env.example` value in **Project Settings → Environment Variables**. Never upload `.env.local`.
3. Deploy, set `NEXT_PUBLIC_SITE_URL` and `FRONTEND_URL` to the deployed URL, then redeploy.
4. Submit one live test order and confirm the sheet row plus both messages before sharing the site.

## Notes

The supplied product images are already high-quality PNGs and are preserved in `public/images`. The optional reels section is deliberately omitted because no reel links were provided. Product pricing is verified again on the server; modified browser values cannot change the submitted price.
