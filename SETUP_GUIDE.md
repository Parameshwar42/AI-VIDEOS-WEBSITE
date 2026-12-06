# ReelForge Kit — Setup & Launch Guide (₹99 AI Skill ZIP Website)

This website is a 100% original, fast, zero-dependency static site designed to sell your **AI Video Editing Skill ZIP Kit** for **₹99** using **Razorpay** or **Cashfree Payments**.

---

## 1. Customize Your Brand & ZIP Files (`config.js`)
Open `config.js` and edit:
- `brandName`, `handle`, `instagramUrl`, `supportEmail`
- `priceLabel` (`"₹99"`), `memberCount`
- `zipPackages`: update the exact filenames, sizes, descriptions, and paths for your `.zip` archives.

Then place your actual `.zip` files inside the `zips/` folder!

*(Optional)* If you want real 9:16 video clips playing in the top reel marquee, drop `.mp4` files into a `media/` folder and add their paths to `videoSrc` inside `app.js`.

---

## 2. Connect Razorpay or Cashfree (Takes 3 Minutes)

### Option A: Razorpay Payment Page / Cashfree Payment Link (Recommended — Zero Backend)
1. Log into your **Razorpay** or **Cashfree** dashboard.
2. Create a **Payment Page** (Razorpay) or **Payment Form / Link** (Cashfree) priced at **₹99**.
3. In the gateway's **After Payment / Redirect URL** setting, enter your live delivery page URL:
   `https://yourdomain.com/delivery.html`
   *(Tip: If your ZIP files are hosted on Google Drive / Cloudflare R2 / Gumroad, you can also redirect directly to that link or update `path` in `config.js`.)*
4. Copy your payment link (e.g. `https://rzp.io/l/your-kit`) and paste it into `paymentLinkUrl` inside `config.js`.

### Option B: Razorpay Standard Popup Checkout
If you prefer the on-page Razorpay popup modal, paste your `rzp_live_...` Key ID into `razorpayKeyId` inside `config.js` (and keep `paymentLinkUrl` empty). Note that for production security, verifying Razorpay signatures via a webhook/backend is recommended before exposing sensitive assets.

---

## 3. Compliance Pages (Included for Razorpay / Cashfree KYC)
Razorpay and Cashfree require clear policy pages for merchant approval. These are already built and linked in the footer:
- `refund.html` — Digital ZIP No-Refund Policy + duplicate payment resolution
- `terms.html` — Single-user commercial license & anti-redistribution terms
- `privacy.html` — UPI/Card privacy disclosure

---

## 4. Free Hosting Deployment
You can deploy this entire folder for free in under 2 minutes on:
- **Cloudflare Pages** (drag-and-drop folder upload or GitHub repo)
- **Vercel** or **Netlify** (static site deploy)
