/**
 * ============================================================================
 *  SITE CONFIGURATION — Edit this file to customize your entire website!
 * ============================================================================
 *  All brand details, pricing, Razorpay / Cashfree payment links, and ZIP kit
 *  files are controlled from here so you don't have to hunt through HTML.
 */
window.SITE_CONFIG = {
  // 1. Brand Identity
  brandName: "godthings.ai",
  tagline: "AI Video Editing Skill Kit",
  handle: "@param.edit",
  instagramUrl: "https://instagram.com/param.edit",
  supportEmail: "godthings.ai@gmail.com",
  whatsappOrCommunity: "Private Telegram / Discord Support",

  // 2. Pricing & Offer
  currencySymbol: "₹",
  price: 99,
  priceLabel: "₹99",
  originalPriceLabel: "₹999",
  memberCount: 340,
  zipCountLabel: "11 Style Systems",
  guideCountLabel: "2 Clean ZIP Downloads",

  // 3. Payment Gateway (Razorpay or Cashfree)
  // Paste your Razorpay Payment Page URL (e.g. "https://rzp.io/l/your-kit")
  // OR Cashfree Payment Link URL (e.g. "https://payments.cashfree.com/forms/your-kit")
  // Leave empty ("") during local testing to preview the built-in checkout demo modal.
  paymentGateway: "cashfree", // "razorpay" or "cashfree"
  paymentLinkUrl: "https://payments.cashfree.com/forms/godthings-kit",

  // Optional: If using Razorpay Standard Checkout JS directly instead of a Payment Page URL,
  // set your Key ID here (starts with "rzp_live_" or "rzp_test_").
  razorpayKeyId: "",

  // 4. ZIP Files Included in Your Kit (displayed in ZIP Explorer & delivery.html)
  zipPackages: [
    {
      filename: "01_Minimal_Editing_AI_Skill_Kit.zip",
      size: "0.09 MB",
      items: "SKILL.md, Rulebook, 11 Reference Style Profiles (R01–R11), Measured Motion curves, Production guide & 11 frame-by-frame breakdowns",
      path: "zips/01_Minimal_Editing_AI_Skill_Kit.zip"
    },
    {
      filename: "02_Storyboard_Contact_Sheets_and_Boards.zip",
      size: "4.03 MB",
      items: "11 visual contact sheets (R01–R11), timed JSON transcripts & storyboard generator scripts",
      path: "zips/02_Storyboard_Contact_Sheets_and_Boards.zip"
    }
  ]
};
