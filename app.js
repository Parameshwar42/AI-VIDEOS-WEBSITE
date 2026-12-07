(function () {
  const cfg = window.SITE_CONFIG || {};

  // 1. Hydrate config values across the DOM
  function setAll(selector, value) {
    document.querySelectorAll(selector).forEach((el) => {
      el.textContent = value;
    });
  }

  if (cfg.brandName) {
    setAll("[data-brand-name]", cfg.brandName);
    setAll("[data-brand-upper]", cfg.brandName.toUpperCase());
  }
  if (cfg.priceLabel) setAll("[data-price]", cfg.priceLabel);
  if (cfg.originalPriceLabel) setAll("[data-original-price]", cfg.originalPriceLabel);
  if (cfg.memberCount) setAll("[data-member-count]", String(cfg.memberCount));
  if (cfg.zipCountLabel) setAll("[data-zip-count]", cfg.zipCountLabel + " Included");
  if (cfg.guideCountLabel) setAll("[data-guide-count]", cfg.guideCountLabel);
  if (cfg.handle) setAll("[data-handle]", cfg.handle);

  document.querySelectorAll("[data-instagram-link]").forEach((el) => {
    if (cfg.instagramUrl) el.href = cfg.instagramUrl;
  });

  const gatewayBadge = document.getElementById("gatewayBadge");
  if (gatewayBadge && cfg.paymentGateway) {
    const label = cfg.paymentGateway.toLowerCase() === "cashfree" ? "Cashfree Payments" : "Razorpay";
    gatewayBadge.textContent = "Secured by " + label;
  }

  const yearEl = document.getElementById("yearNow");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // 2. Render Reels Showcase Marquee (Real @param.edit reels + Antigravity showcase cards)
  const agLogoSvg = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="agGrad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#60A5FA"/>
        <stop offset="50%" stop-color="#A78BFA"/>
        <stop offset="100%" stop-color="#F87171"/>
      </linearGradient>
    </defs>
    <path d="M12 2L19.5 20.5L15.8 20.5L12 11.2L8.2 20.5L4.5 20.5L12 2Z" fill="url(#agGrad)"/>
    <path d="M8.8 15.2C10.8 14.1 13.2 14.1 15.2 15.2" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`;

  const reelItems = [
    {
      type: "video",
      videoSrc: "media/edit-1.mp4"
    },
    {
      type: "showcase-light",
      mainVideo: "media/edit-2.mp4",
      rawVideo: "media/edit-2.mp4",
      caption: `Follow <strong>@param.edit</strong><br/>for the full guide`
    },
    {
      type: "video",
      videoSrc: "media/edit-3.mp4"
    },
    {
      type: "showcase-light",
      mainVideo: "media/edit-1.mp4",
      rawVideo: "media/edit-1.mp4",
      caption: `Follow <strong>@param.edit</strong><br/>for the AI Skill ZIP`
    },
    {
      type: "video",
      videoSrc: "media/edit-4.mp4"
    },
    {
      type: "showcase-light",
      mainVideo: "media/edit-3.mp4",
      rawVideo: "media/edit-3.mp4",
      caption: `Follow <strong>@param.edit</strong><br/>for the full guide`
    },
    {
      type: "video",
      videoSrc: "media/edit-5.mp4"
    },
    {
      type: "showcase-light",
      mainVideo: "media/edit-4.mp4",
      rawVideo: "media/edit-4.mp4",
      caption: `Follow <strong>@param.edit</strong><br/>for the AI Skill ZIP`
    },
    {
      type: "video",
      videoSrc: "media/edit-2.mp4"
    },
    {
      type: "showcase-light",
      mainVideo: "media/edit-5.mp4",
      rawVideo: "media/edit-5.mp4",
      caption: `Follow <strong>@param.edit</strong><br/>for the full guide`
    }
  ];

  const marqueeEl = document.getElementById("reelMarquee");
  if (marqueeEl) {
    const buildCard = (item) => {
      if (item.type === "video") {
        return `
          <figure class="reel-card reel-video-card">
            <video src="${item.videoSrc}" autoplay muted loop playsinline preload="metadata"></video>
          </figure>
        `;
      }

      if (item.type === "showcase-light") {
        return `
          <figure class="reel-card reel-showcase-light">
            <div class="reel-showcase-stage">
              <div class="ag-pill reel-showcase-ag">${agLogoSvg}<span>Antigravity</span></div>
              <span class="reel-showcase-raw-badge">Raw footage</span>
              <div class="reel-showcase-raw">
                <video src="${item.rawVideo}" autoplay muted loop playsinline preload="metadata"></video>
              </div>
              <div class="reel-showcase-main">
                <video src="${item.mainVideo}" autoplay muted loop playsinline preload="metadata"></video>
              </div>
            </div>
            <figcaption class="reel-showcase-cap">${item.caption}</figcaption>
          </figure>
        `;
      }

      const innerVisual = item.mode === "captions"
        ? `<div class="caption-bars">${item.words
            .map((w, idx) => `<span class="caption-pill ${idx === 1 ? "hot" : ""}">${w}</span>`)
            .join("")}</div>`
        : `<div class="pulse-ring"><span class="mono" style="font-size:12px;font-weight:700;">${item.icon}</span></div>`;

      return `
        <figure class="reel-card ${item.theme}">
          <span class="reel-badge">${item.badge}</span>
          <div class="reel-visual">${innerVisual}</div>
          <figcaption class="reel-footer">
            <div class="reel-title">${item.title}</div>
            <div class="reel-zip mono">${item.zip}</div>
          </figcaption>
        </figure>
      `;
    };

    const htmlOnce = reelItems.map(buildCard).join("");
    marqueeEl.innerHTML = htmlOnce + htmlOnce; // duplicate for seamless infinite loop
  }

  // 3. Render 9 Original Objection-Framed Creator Reviews
  const reviews = [
    {
      q: "Will it actually improve my pacing?",
      quote: "Dropped the minimal-short-form-editing skill into Claude with my raw talking-head clip. The sentence-by-sentence scene plan nailed the exact pacing without guesswork.",
      name: "Aarav Mehta",
      role: "Freelance Reel Editor · Mumbai",
      initials: "AM",
      color: "#111827",
      dmTime: "Verified Buyer · ₹99 Kit"
    },
    {
      q: "Short on time?",
      quote: "Planning a client reel used to take me 3 hours of trial and error. With the R01–R11 profiles and rulebook, my entire storyboard is ready in 20 minutes.",
      name: "Rohan Verma",
      role: "Content Creator · Bengaluru",
      initials: "RV",
      color: "#d90000",
      dmTime: "Verified Buyer · ₹99 Kit"
    },
    {
      q: "Not good with complex motion design?",
      quote: "The 30fps timing recipes in measured-motion.md made everything click—4–6 frame fades and 6–9 frame settles immediately made my edits look clean.",
      name: "Sneha Kulkarni",
      role: "Instagram Coach · Pune",
      initials: "SK",
      color: "#0f766e",
      dmTime: "Verified Buyer · ₹99 Kit"
    },
    {
      q: "Worried about generic AI output?",
      quote: "Before this I kept getting bloated, messy AI edits. The rulebook forces one dominant idea per clause and clean negative space.",
      name: "Karthik Nair",
      role: "Video Marketer · Kochi",
      initials: "KN",
      color: "#4338ca",
      dmTime: "Verified Buyer · ₹99 Kit"
    },
    {
      q: "Using an older laptop?",
      quote: "It's super lightweight markdown, JSON, and contact sheets—opens instantly on my old laptop and works inside Claude, Codex, or Cursor.",
      name: "Vikram Joshi",
      role: "YouTube Shorts Editor · Jaipur",
      initials: "VJ",
      color: "#b45309",
      dmTime: "Verified Buyer · ₹99 Kit"
    },
    {
      q: "Are the ZIP files actually organized?",
      quote: "Super clean structure. Unzipped 01_Minimal_Editing_AI_Skill_Kit.zip, read START-HERE.txt, and had all 11 reference breakdowns in front of me.",
      name: "Ananya Roy",
      role: "Agency Founder · Kolkata",
      initials: "AR",
      color: "#be123c",
      dmTime: "Verified Buyer · ₹99 Kit"
    },
    {
      q: "Is it really just ₹99?",
      quote: "Expected a massive 2 GB download or hidden upsell, honestly loved that both clean ZIPs downloaded in 3 seconds right after UPI checkout.",
      name: "Siddharth Jain",
      role: "SaaS Maker · Delhi",
      initials: "SJ",
      color: "#1d4ed8",
      dmTime: "Verified Buyer · ₹99 Kit"
    },
    {
      q: "Can I use it for client retainers?",
      quote: "The 11 visual contact sheets and reference profiles make it effortless to show clients an exact look before cutting a single frame.",
      name: "Harsh Patel",
      role: "Social Media Freelancer · Ahmedabad",
      initials: "HP",
      color: "#15803d",
      dmTime: "Verified Buyer · ₹99 Kit"
    },
    {
      q: "Do I still control the final look?",
      quote: "Yes—you pick one finish like the cream & peach editorial style or R03 perspective planes instead of blending random styles together.",
      name: "Meera Krishnan",
      role: "Educator & Creator · Chennai",
      initials: "MK",
      color: "#7e22ce",
      dmTime: "Verified Buyer · ₹99 Kit"
    }
  ];

  const reviewsGrid = document.getElementById("reviewsGrid");
  if (reviewsGrid) {
    reviewsGrid.innerHTML = reviews
      .map(
        (r, i) => `
        <button type="button" class="review-card" data-review-index="${i}">
          <div>
            <div class="review-q">${r.q}</div>
            <p class="review-quote">“${r.quote}”</p>
          </div>
          <div class="review-foot">
            <div class="review-author">
              <span class="review-avatar" style="background:${r.color};">${r.initials}</span>
              <div>
                <div class="review-name">${r.name}</div>
                <div class="review-meta">${r.role}</div>
              </div>
            </div>
            <span class="view-link">View ↗</span>
          </div>
        </button>
      `
      )
      .join("");

    reviewsGrid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-review-index]");
      if (!card) return;
      const r = reviews[Number(card.dataset.reviewIndex)];
      openModal(
        `${r.name} · Creator Feedback`,
        `
          <div class="modal-dm-card">
            <div class="modal-dm-meta">${r.dmTime} · ${r.role}</div>
            <div style="font-size:12.5px; font-weight:700; color:#d90000; margin-bottom:6px;">${r.q}</div>
            <p class="modal-dm-msg">“${r.quote}”</p>
          </div>
          <p style="margin-top:14px; font-size:12.5px; color:#6b6b6b;">
            Tip: Replace these sample review cards in <code class="mono">app.js</code> with your own customer screenshots or DMs once you launch.
          </p>
        `
      );
    });
  }

  // 4. Render ZIP Vault List
  const zipVaultList = document.getElementById("zipVaultList");
  if (zipVaultList && Array.isArray(cfg.zipPackages)) {
    zipVaultList.innerHTML = cfg.zipPackages
      .map(
        (z) => `
        <div class="zip-row">
          <div class="zip-row-left">
            <span class="zip-icon mono">ZIP</span>
            <div>
              <div class="zip-name mono">${z.filename}</div>
              <div class="zip-items">${z.items}</div>
            </div>
          </div>
          <span class="zip-size mono">${z.size}</span>
        </div>
      `
      )
      .join("");
  }

  // 5. Render 6-Part Kit Breakdown Carousel & Scroll Buttons
  const modules = [
    {
      part: "Part 1 of 6",
      cat: "AI Skill & Rulebook",
      lessons: [
        "START-HERE.txt quickstart setup",
        "SKILL.md master editing workflow",
        "rulebook.md composition grammar",
        "agents/openai.yaml skill manifest",
        "Selecting one coherent finish"
      ]
    },
    {
      part: "Part 2 of 6",
      cat: "11 Style Profiles (R01–R11)",
      lessons: [
        "reference-profiles.md (R01–R11)",
        "Cream & peach editorial finish",
        "Lower-third vs. body emphasis",
        "R03 perspective planes & R06 glitch",
        "R04 & R10 fast photo-run style"
      ]
    },
    {
      part: "Part 3 of 6",
      cat: "Measured Motion & Timing",
      lessons: [
        "measured-motion.md 30fps recipes",
        "4–6 frame fades & 6–9 frame settles",
        "96% → 100% scale & staggers",
        "motion-evidence.md onset/exit order",
        "provenance.md research & limits"
      ]
    },
    {
      part: "Part 4 of 6",
      cat: "11 Reference Breakdowns",
      lessons: [
        "R01–R04 frame-by-frame reports",
        "R05–R08 scene & transition logs",
        "R09–R11 typography & pacing notes",
        "verification-report.md audit",
        "Visual lane selection rules"
      ]
    },
    {
      part: "Part 5 of 6",
      cat: "Contact Sheets & Transcripts",
      lessons: [
        "11 visual contact sheets (R01–R11)",
        "Timed JSON word transcripts",
        "source-index.csv scene mapping",
        "build-board.js layout generator",
        "build-script-lab.js script helper"
      ]
    },
    {
      part: "Part 6 of 6",
      cat: "Production & Quality Checks",
      lessons: [
        "production.md footage & timing rules",
        "Keeping speech continuous across cuts",
        "Phone-size hierarchy & face clearance",
        "Local darkening & blur behind type",
        "Final audio & frame-by-frame QA"
      ]
    }
  ];

  const track = document.getElementById("curriculumTrack");
  const prevBtn = document.getElementById("prevLessons");
  const nextBtn = document.getElementById("nextLessons");

  if (track) {
    track.innerHTML = modules
      .map(
        (m) => `
        <article class="part-card">
          <div>
            <div class="part-tag mono">${m.part}</div>
            <div class="part-cat mono">${m.cat}</div>
          </div>
          <ul class="lesson-list">
            ${m.lessons
              .map(
                (l) => `
                <li>
                  <span>${l}</span>
                  <span class="lesson-dot" aria-hidden="true">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                  </span>
                </li>
              `
              )
              .join("")}
          </ul>
        </article>
      `
      )
      .join("");

    const syncButtons = () => {
      if (!prevBtn || !nextBtn) return;
      prevBtn.disabled = track.scrollLeft <= 8;
      nextBtn.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
    };

    prevBtn?.addEventListener("click", () => {
      track.scrollBy({ left: -340, behavior: "smooth" });
    });

    nextBtn?.addEventListener("click", () => {
      track.scrollBy({ left: 340, behavior: "smooth" });
    });

    track.addEventListener("scroll", syncButtons, { passive: true });
    window.addEventListener("resize", syncButtons);
    syncButtons();
  }

  // 6. Modal Helpers
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");

  function openModal(title, html) {
    if (!modalBackdrop || !modalTitle || !modalBody) return;
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modalBackdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("open");
    document.body.style.overflow = "";
  }

  modalClose?.addEventListener("click", closeModal);
  modalBackdrop?.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // 7. Razorpay / Cashfree ₹99 Checkout Handler
  const payNowBtn = document.getElementById("payNowBtn");
  if (payNowBtn) {
    payNowBtn.addEventListener("click", () => {
      // Option A: Hosted Razorpay Payment Page or Cashfree Payment Link (easiest, zero backend!)
      if (cfg.paymentLinkUrl && cfg.paymentLinkUrl.trim() !== "") {
        window.location.href = cfg.paymentLinkUrl.trim();
        return;
      }

      // Option B: Razorpay Standard Checkout JS Modal (if user adds razorpayKeyId in config.js)
      if (cfg.razorpayKeyId && cfg.razorpayKeyId.trim() !== "") {
        const launchRazorpay = () => {
          const rzp = new window.Razorpay({
            key: cfg.razorpayKeyId.trim(),
            amount: (cfg.price || 99) * 100, // in paise (9900 = ₹99)
            currency: "INR",
            name: cfg.brandName || "godthings.ai",
            description: "Lifetime AI Video Editing Skill ZIP Bundle",
            handler: function (response) {
              const pid = encodeURIComponent(response.razorpay_payment_id || "paid");
              window.location.href = `delivery.html?pid=${pid}`;
            },
            theme: { color: "#D90000" }
          });
          rzp.open();
        };

        if (window.Razorpay) {
          launchRazorpay();
        } else {
          const script = document.createElement("script");
          script.src = "https://checkout.razorpay.com/v1/checkout.js";
          script.onload = launchRazorpay;
          document.body.appendChild(script);
        }
        return;
      }

      // Option C: Local Preview / Not Yet Configured Modal
      openModal(
        "Connect Your Razorpay / Cashfree Link",
        `
          <div class="modal-dm-card">
            <p class="modal-dm-msg" style="font-size:14px;">
              Checkout is currently in <strong>preview mode</strong>. To accept live <strong>${cfg.priceLabel || "₹99"}</strong> UPI &amp; Card payments:
            </p>
            <ol style="margin:12px 0 0; padding-left:18px; font-size:13.5px; color:#374151; line-height:1.6;">
              <li>Create a ₹99 Payment Link / Payment Page in <strong>Razorpay</strong> or <strong>Cashfree</strong>.</li>
              <li>Set its post-payment redirect URL to <code class="mono">delivery.html</code>.</li>
              <li>Paste your payment link into <code class="mono">paymentLinkUrl</code> inside <code class="mono">config.js</code>.</li>
            </ol>
          </div>
          <div style="margin-top:16px; display:flex; flex-direction:column; gap:10px;">
            <a href="delivery.html?demo=1" class="btn-primary" style="width:100%; font-size:14.5px; padding:13px 18px;">
              Preview Post-Payment ZIP Download Page →
            </a>
          </div>
        `
      );
    });
  }

  // 8. Checkout Urgency Countdown Timer (15-min persistent window)
  const offerTimerEl = document.getElementById("offerTimer");
  if (offerTimerEl) {
    const STORAGE_KEY = "godthings_offer_end_ts";
    const WINDOW_MS = 15 * 60 * 1000;

    function getDeadline() {
      const now = Date.now();
      let saved = Number(localStorage.getItem(STORAGE_KEY) || "0");
      if (!saved || saved <= now) {
        saved = now + WINDOW_MS;
        localStorage.setItem(STORAGE_KEY, String(saved));
      }
      return saved;
    }

    let deadline = getDeadline();
    const renderTimer = () => {
      const remaining = Math.max(0, deadline - Date.now());
      if (remaining === 0) {
        deadline = Date.now() + WINDOW_MS;
        localStorage.setItem(STORAGE_KEY, String(deadline));
      }
      const totalSec = Math.floor(remaining / 1000);
      const mins = String(Math.floor(totalSec / 60)).padStart(2, "0");
      const secs = String(totalSec % 60).padStart(2, "0");
      offerTimerEl.textContent = `${mins}:${secs}`;
    };

    renderTimer();
    setInterval(renderTimer, 1000);
  }

  // 9. Sticky Mobile Bottom Bar Reveal on Scroll
  const mobileBar = document.getElementById("mobileBar");
  if (mobileBar) {
    const onScroll = () => {
      if (window.scrollY > 380) {
        mobileBar.classList.add("show");
      } else {
        mobileBar.classList.remove("show");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
})();
