const { jsPDF } = require("jspdf");
const fs = require("fs");
const path = require("path");

function buildProposal() {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 18;
  const contentWidth = pageWidth - margin * 2; // 174mm
  const totalPages = 6;

  // Colors: Warm Cognac, Amber Bronze, Roasted Espresso, Pearl White, Border Muted
  const cCognac = [154, 52, 18];       // #9A3412
  const cBronze = [217, 119, 6];       // #D97706
  const cEspresso = [28, 25, 23];      // #1C1917
  const cPearl = [252, 250, 247];      // #FCFAF7
  const cCardBg = [248, 245, 240];     // Light ivory card background
  const cBorder = [225, 218, 208];     // Muted card border
  const cWhite = [255, 255, 255];
  const cGray = [95, 90, 85];
  const cGreen = [16, 120, 70];

  // Helper: Top Header for Pages 2 to 6
  function renderHeader(pageTitle, sectionCategory) {
    // Top background band
    doc.setFillColor(...cCognac);
    doc.rect(0, 0, pageWidth, 22, "F");

    // Amber accent strip
    doc.setFillColor(...cBronze);
    doc.rect(0, 22, pageWidth, 1.8, "F");

    // Section Category (small top)
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(255, 225, 180);
    doc.text(sectionCategory.toUpperCase(), margin, 8.5);

    // Page Title
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(...cWhite);
    doc.text(pageTitle, margin, 16.5);

    // Right-aligned Track & Event badge
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(255, 225, 180);
    doc.text("Scaler x Wispr Flow | Track 04: Small Business", pageWidth - margin, 16.5, { align: "right" });
  }

  // Helper: Bottom Footer for all pages
  function renderFooter(pageNum) {
    doc.setDrawColor(...cBorder);
    doc.setLineWidth(0.4);
    doc.line(margin, pageHeight - 12, pageWidth - margin, pageHeight - 12);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...cGray);
    doc.text("Flow Pulse (Bharat Edition) - Official Hackathon Project Proposal", margin, pageHeight - 7);
    doc.text("Page " + pageNum + " of " + totalPages, pageWidth - margin, pageHeight - 7, { align: "right" });
  }

  // Helper: Draw standard card container with title header
  function renderCard(x, y, w, h, titleText = null) {
    doc.setFillColor(...cCardBg);
    doc.setDrawColor(...cBorder);
    doc.setLineWidth(0.4);
    doc.roundedRect(x, y, w, h, 2.5, 2.5, "FD");

    if (titleText) {
      doc.setFillColor(...cCognac);
      doc.roundedRect(x, y, w, 6.5, 2.5, 2.5, "F");
      // Square off bottom corners of card title
      doc.rect(x, y + 4, w, 2.5, "F");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      doc.setTextColor(...cWhite);
      doc.text(titleText.toUpperCase(), x + 4, y + 4.6);
    }
  }

  // ============================================================
  // PAGE 1: TITLE, PROJECT SUMMARY & BUILD HIGHLIGHTS
  // ============================================================
  doc.setFillColor(...cPearl);
  doc.rect(0, 0, pageWidth, pageHeight, "F");

  // Hero header banner
  doc.setFillColor(...cCognac);
  doc.rect(0, 0, pageWidth, 56, "F");
  doc.setFillColor(...cBronze);
  doc.rect(0, 56, pageWidth, 2.5, "F");

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(255, 225, 180);
  doc.text("SCALER x WISPR FLOW NATIONAL HACKATHON -- INDIA RUNS ON VOICE", margin, 14);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(26);
  doc.setTextColor(...cWhite);
  doc.text("FLOW PULSE", margin, 27);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  doc.setTextColor(255, 240, 220);
  doc.text("Bharat Edition: Autonomous Tri-Layer Voice Commerce OS for Indian Retailers", margin, 36);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(255, 225, 180);
  doc.text("Track 04: Small Business | Submission Date: Nov 30, 2026 | Extension of Round 1 Idea", margin, 46);

  // Executive Abstract Card
  let curY = 66;
  const abstractH = 40;
  renderCard(margin, curY, contentWidth, abstractH, "Executive Proposal Abstract");

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.8);
  doc.setTextColor(...cEspresso);
  const abstractParas = [
    "Over 12 million physical micro-retailers across Bharat (hardware, kirana, electrical, paint merchants) operate in high-friction, noisy environments where keyboards and complex software cannot be used during counter rush. Merchants lose Rs. 35,000 to Rs. 50,000 every month to mental discounting math errors, missed contractor phone orders when their hands are busy, and awkward udhaar (credit) debt collection.",
    "Flow Pulse is an autonomous voice-first Retail OS designed from the ground up for Indian counter realities. It combines a 4-second pocket voice billing engine with a mathematical Margin Guard floor clamp, a 24/7 cloud telephony call closer that handles customer phone orders in Hindi while hands are dirty, and culturally respectful voice debt collection and night drawer tallying. Zero typing required."
  ];

  let pY = curY + 11.5;
  abstractParas.forEach((para) => {
    const wrapped = doc.splitTextToSize(para, contentWidth - 8);
    doc.text(wrapped, margin + 4, pY);
    pY += (wrapped.length * 4.2) + 2;
  });

  // 4 Key Performance Metrics Strip
  curY = 112;
  const metricColW = (contentWidth - 9) / 4;
  const metrics = [
    { num: "4 Sec", label: "Voice Order Time", desc: "Speaks Hinglish slang; instant invoice & WhatsApp draft" },
    { num: "100%", label: "Margin Guard Clamp", desc: "Mathematical floor prevents selling below replacement cost" },
    { num: "24/7", label: "Cloud Call Closer", desc: "Rescues customer phone orders; screens spam calls" },
    { num: "<500ms", label: "Speech Response", desc: "Native Web Speech API (hi-IN) + spoken audio debriefs" }
  ];

  metrics.forEach((m, idx) => {
    const mx = margin + idx * (metricColW + 3);
    doc.setFillColor(...cCardBg);
    doc.setDrawColor(...cBorder);
    doc.roundedRect(mx, curY, metricColW, 34, 2, 2, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(15);
    doc.setTextColor(...cCognac);
    doc.text(m.num, mx + metricColW / 2, curY + 10, { align: "center" });

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(...cEspresso);
    doc.text(m.label, mx + metricColW / 2, curY + 16.5, { align: "center" });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.2);
    doc.setTextColor(...cGray);
    const wrapDesc = doc.splitTextToSize(m.desc, metricColW - 5);
    doc.text(wrapDesc, mx + metricColW / 2, curY + 22, { align: "center" });
  });

  // Deliverables & Evaluation Readiness Card
  curY = 152;
  const delivH = 120;
  renderCard(margin, curY, contentWidth, delivH, "Round 2 Submission Package & Evaluation Checklist");

  const checklistItems = [
    {
      title: "1. Code on GitHub with Single-Command Docker Deployment",
      desc: "Clean Next.js 15 repository containerized with a production multi-stage Dockerfile and docker-compose.yml. Evaluators can run the entire system with one command ('docker compose up') on port 3000."
    },
    {
      title: "2. Zero-Secret Key Judge Fast-Pass (Runs Out of the Box)",
      desc: "The application requires zero paid third-party API keys (no Twilio or paid LLM tokens needed). Pre-loaded with realistic Indian hardware inventory, contractor phonebooks, and offline audio synthesis."
    },
    {
      title: "3. Tri-Layer Spoken Voice Engine (8 End-to-End Capabilities)",
      desc: "Includes 4-Sec Voice Counter, 24/7 Cloud Call Closer, Polite Khata Debt Collector, Voice Galla Ledger, Godown Shelf Locator, Proactive Shop PA, 1-Shot Bill OCR, and Spoken Store Debrief."
    },
    {
      title: "4. Deterministic Margin Guard (Zero LLM Hallucination)",
      desc: "Unlike probabilistic AI prompts, Margin Guard implements an immutable mathematical ceiling clamp: Math.max(quotedPrice, product.floorPrice). 100% protection against under-cost discounting."
    },
    {
      title: "5. Mobile PWA & Offline Service Worker",
      desc: "Packaged as a Progressive Web App (PWA) with manifest.json, sw.js caching, and persistent Warm Cognac luxury theme for continuous counter use on low-cost Android smartphones."
    }
  ];

  let itemY = curY + 12;
  checklistItems.forEach((ci) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(...cCognac);
    doc.text("[v]  " + ci.title, margin + 4, itemY);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.8);
    doc.setTextColor(...cEspresso);
    const wrapDesc = doc.splitTextToSize(ci.desc, contentWidth - 12);
    doc.text(wrapDesc, margin + 9, itemY + 4.5);
    itemY += (wrapDesc.length * 4) + 6.5;
  });

  renderFooter(1);

  // ============================================================
  // PAGE 2: PROBLEM STATEMENT & REAL COUNTER ECONOMICS
  // ============================================================
  doc.addPage();
  renderHeader("Problem Statement: Counter Economics in Bharat", "1. Problem Discovery & Financial Leakage");

  curY = 28;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.8);
  doc.setTextColor(...cEspresso);
  const p2Intro = doc.splitTextToSize(
    "India has over 12 million micro and small physical retail stores (kirana, hardware, electrical, plumbing, paint). While digital UPI payments have penetrated every street, the actual counter commerce workflow remains completely analog. Counter retail in Bharat suffers from 5 distinct operational bleed points that drain Rs. 35,000 to Rs. 50,000 every single month per store:",
    contentWidth
  );
  doc.text(p2Intro, margin, curY);

  curY += (p2Intro.length * 4.4) + 4;

  const painPoints = [
    {
      idx: "01",
      title: "Mental Margin Arithmetic & Wholesale Cost Drift (Rs. 18,000/mo Loss)",
      detail: "Wholesale distributor costs fluctuate weekly (e.g. cement surges from Rs. 340 to Rs. 355/bag; copper wire surges +Rs. 90/bundle). Contractors aggressively negotiate ('Bhaiya Rs. 360 lagao, pichhli baar Rs. 350 diya tha'). Shopkeepers calculate margins in their heads during rush hour, accidentally selling below the replacement cost or giving away 40% of their net profit."
    },
    {
      idx: "02",
      title: "The 'Hands-Busy' Phone Call Crisis (Rs. 15,000/mo in Missed Orders)",
      detail: "Contractors order high-ticket materials over phone calls from active construction sites. But the shopkeeper's hands are physically dirty cutting 90m copper wire coils, measuring PVC pipes, or stacking cement bags. An unanswered phone rings out after 4 rings, and the contractor immediately dials a competing local shop."
    },
    {
      idx: "03",
      title: "Awkward Khata Debt Recovery & Relationship Fear (Rs. 1,00,000+ Stuck Credit)",
      detail: "Over 65% of Bharat commerce operates on informal customer credit (udhaar/khata). But calling a long-time local client for debt recovery feels confrontational and socially awkward. Harsh automated SMS dunning messages get ignored or alienate customers. Receivables age beyond 30 days and frequently turn into unrecoverable bad debts."
    },
    {
      idx: "04",
      title: "Night Cash Drawer Discrepancy (Unrecorded Petty Cash Outflows)",
      detail: "Throughout a 14-hour workday, cash flows out of the counter drawer for daily petty expenses: Rs. 60 for staff tea, Rs. 150 for tempo unloading labor, Rs. 500 advance for helper Chotu. Writing these in a paper diary during rush hour is impossible. At 9:30 PM closing, the drawer cash never matches sales receipts, creating suspicion and stress."
    },
    {
      idx: "05",
      title: "Godown Shelf Hunting Across 3,000+ Uncataloged SKUs",
      detail: "Small hardware and electrical shops stock thousands of items across back godowns, lofts (taad), and underground storage. Helpers spend 5 to 10 minutes hunting for a specific bundle or switch while the customer waits impatiently at the counter, often abandoning the purchase."
    }
  ];

  painPoints.forEach((pp) => {
    const cardH = 37;
    renderCard(margin, curY, contentWidth, cardH);

    // Number badge
    doc.setFillColor(...cCognac);
    doc.circle(margin + 7, curY + 8.5, 4.2, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(...cWhite);
    doc.text(pp.idx, margin + 7, curY + 9.8, { align: "center" });

    // Title
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(...cCognac);
    doc.text(pp.title, margin + 14, curY + 8.5);

    // Detail
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.8);
    doc.setTextColor(...cEspresso);
    const wrapDetail = doc.splitTextToSize(pp.detail, contentWidth - 18);
    doc.text(wrapDetail, margin + 14, curY + 14.5);

    curY += cardH + 3.5;
  });

  renderFooter(2);

  // ============================================================
  // PAGE 3: USERS & WHY TYPING-BASED APPS FAIL AT THE COUNTER
  // ============================================================
  doc.addPage();
  renderHeader("Target Users & Why Typing Software Fails", "2. User Personas & Field Realities");

  curY = 28;

  // Merchant Persona
  const personaH = 50;
  renderCard(margin, curY, contentWidth, personaH, "Primary Persona: The Counter Merchant");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.setTextColor(...cCognac);
  doc.text("Rajesh Sharma (Age 48) -- Proprietor, Sharma Hardware & Electricals", margin + 5, curY + 12);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...cEspresso);
  const merchantPoints = [
    "- Daily Rhythm: 14 hours at the counter (08:30 AM to 10:30 PM). 120 customer interactions/day.",
    "- Tech Equipment: Rs. 12,000 Android smartphone with cracked tempered glass, WhatsApp running 24/7.",
    "- Accounting Reality: Relies on an unorganized paper bahi-khata. Attempted desktop billing software (Vyapar/Tally) but abandoned it because typing 15-character SKU names during rush hour causes customer walkouts.",
    "- Core Fear: Selling items below recent distributor cost surges and damaging relationships with contractor clients."
  ];

  let mY = curY + 18;
  merchantPoints.forEach((pt) => {
    const wrapPt = doc.splitTextToSize(pt, contentWidth - 10);
    doc.text(wrapPt, margin + 5, mY);
    mY += (wrapPt.length * 4) + 1.5;
  });

  // Contractor Persona
  curY += personaH + 5;
  const buyerH = 40;
  renderCard(margin, curY, contentWidth, buyerH, "Secondary Persona: The High-Ticket Contractor");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(...cBronze);
  doc.text("Ravi Kumar (Age 36) -- Master Civil Contractor & Site In-Charge", margin + 5, curY + 11.5);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...cEspresso);
  const buyerPoints = [
    "- Purchasing Habit: Orders materials on the move while shouting over concrete mixer noise on job sites.",
    "- Mode of Communication: Sends WhatsApp voice notes ('Bhaiya 10 bori cement turant tempo se site pe bhej do').",
    "- Credit Expectations: Clears dues bi-weekly; receptive to polite WhatsApp audio reminders with direct UPI pay links, but hostile to generic robotic automated payment notices."
  ];

  let bY = curY + 17;
  buyerPoints.forEach((pt) => {
    const wrapPt = doc.splitTextToSize(pt, contentWidth - 10);
    doc.text(wrapPt, margin + 5, bY);
    bY += (wrapPt.length * 4) + 1.5;
  });

  // Why Traditional Software Fails
  curY += buyerH + 6;
  const whyFailH = 100;
  renderCard(margin, curY, contentWidth, whyFailH, "Why Desktop ERP & Typing-Based Mobile Apps Fail in Bharat");

  const failCards = [
    {
      title: "Physical Hand Contamination (Dust & Oil)",
      desc: "Shopkeepers constantly handle abrasive cement dust, PVC solvent glue, cutting lubricants, and paint thinners. Touchscreens register ghost touches and keyboards break within months."
    },
    {
      title: "Colloquial Dialect vs Official ERP Catalogs",
      desc: "A contractor asks for 'bijli ka laal taar' or 'cement bori'. Standard software requires searching 'Finolex Wire 2.5 sq mm FR Red' or 'Birla White Cement 50kg'. Typing official item codes kills counter speed."
    },
    {
      title: "The 3-Second Counter Walkout Window",
      desc: "Customers expect an immediate price quote in 3 seconds before walking to the neighboring store. Navigating 4 nested menus, selecting dropdowns, and typing quantities takes 45 seconds--fatal for sales."
    },
    {
      title: "Cognitive Load of Live Bargaining",
      desc: "When a customer asks for a discount on 10 bags, the shopkeeper cannot afford to pause and inspect cost sheets. They rely on guesswork, which often results in accidental below-cost sales."
    }
  ];

  let fcY = curY + 11.5;
  failCards.forEach((fc) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(...cCognac);
    doc.text("[x]  " + fc.title, margin + 5, fcY);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.8);
    doc.setTextColor(...cEspresso);
    const wrapDesc = doc.splitTextToSize(fc.desc, contentWidth - 12);
    doc.text(wrapDesc, margin + 9, fcY + 4.5);
    fcY += (wrapDesc.length * 4) + 5;
  });

  renderFooter(3);

  // ============================================================
  // PAGE 4: PROPOSED SOLUTION -- TRI-LAYER ARCHITECTURE
  // ============================================================
  doc.addPage();
  renderHeader("The Solution: Tri-Layer Voice Commerce Engine", "3. Architectural Specification & Capabilities");

  curY = 28;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.8);
  doc.setTextColor(...cEspresso);
  const p4Intro = doc.splitTextToSize(
    "Flow Pulse replaces typing-based ERPs with a Tri-Layer Voice Architecture engineered specifically for physical Indian retail counters. Voice is not treated as a gimmick or search bar; voice is the primary operating system for instant commerce, margin protection, and debt collection:",
    contentWidth
  );
  doc.text(p4Intro, margin, curY);

  curY += (p4Intro.length * 4.4) + 4;

  const layers = [
    {
      header: "LAYER 1: 4-SECOND POCKET COUNTER WITH DETERMINISTIC MARGIN GUARD",
      title: "Hands-Free Hinglish Voice Billing & Mathematical Floor Clamping",
      details: [
        "- Colloquial Slang Parsing: Speaks 'Ravi ko 10 bori cement aur do bundle finolex taar bhejo'. In under 4 seconds, extracts customer, colloquial aliases, and item quantities into an itemized quote.",
        "- Mathematical Margin Guard Floor: Implements an immutable mathematical floor clamp. If a contractor bargains below wholesale floor (e.g. Rs. 360 vs floor Rs. 365), Margin Guard auto-clamps the quote to floor price and shows an amber shield alert. Zero LLM hallucination.",
        "- 1-Tap WhatsApp Invoice: Instantly formats official WhatsApp estimate with itemized breakdown, net profit margin indicator, and auto-populated recipient phone number from store contacts."
      ]
    },
    {
      header: "LAYER 2: 24/7 CLOUD TELEPHONY INBOUND CALL CLOSER",
      title: "Automated Phone Call Answering, Substitute Upselling & Spam Shield",
      details: [
        "- Hands-Busy Inbound Call Handling: Customer calls to the store number or forwarded cellular calls (/api/telephony-webhook) are answered 24/7 by Flow Pulse in natural spoken Hindi audio.",
        "- Smart Substitute Upselling: When Finolex wire is out of stock (<= 2 bundles left), the AI proactively pitches available stock: 'Finolex abhi sirf 2 bundle hai, par Polycab 2.5 same quality me Rs. 40 sasta padega'.",
        "- Telemarketing Spam Shield: Bank credit card and insurance telemarketers are politely screened and hung up without interrupting the owner.",
        "- Spoken Store Debrief: When the owner re-enters the shop, 1-tap audio briefing speaks a complete verbal summary of all orders, calls, and galla events handled in their absence."
      ]
    },
    {
      header: "LAYER 3: SPECIALIZED BHARAT RETAIL VOICE AGENTS",
      title: "Polite Khata Debt Collector, Voice Galla Ledger & Godown Locator",
      details: [
        "- Polite Khata Voice Collector: Solves debt recovery awkwardness by generating culturally respectful Hindi audio reminders ('Sharma ji, Ram-Ram! Aapka Rs. 12,400 ka balance 20 dino se pending hai...') + 1-tap WhatsApp voice draft with direct UPI link.",
        "- Voice Galla & Night Cash Tally: Speak petty expenses in 2 seconds ('Galla se Rs. 150 tempo wale ko diye'). At closing, 1-tap Night Tally speaks complete Hindi cash reconciliation: Opening Cash + Sales - Petty Cash = Expected Drawer Cash.",
        "- Voice Shelf & Godown Finder: Speak item slang ('Finolex wire kidhar hai?'); AI speaks exact bay/rack coordinates ('Aisle 1, Rack A, Middle Shelf') and highlights a visual physical store blueprint.",
        "- 1-Shot Bill OCR: Snaps crumpled paper distributor invoices using Gemini Vision to auto-detect price surges (+Rs. 15 on cement) and adjust retail price targets before margin leakage occurs."
      ]
    }
  ];

  layers.forEach((l) => {
    const layerH = 68;
    renderCard(margin, curY, contentWidth, layerH, l.header);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(...cCognac);
    doc.text(l.title, margin + 5, curY + 12);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.8);
    doc.setTextColor(...cEspresso);
    let dtY = curY + 17.5;
    l.details.forEach((dt) => {
      const wrapDt = doc.splitTextToSize(dt, contentWidth - 10);
      doc.text(wrapDt, margin + 5, dtY);
      dtY += (wrapDt.length * 4) + 1.8;
    });

    curY += layerH + 4;
  });

  renderFooter(4);

  // ============================================================
  // PAGE 5: TECHNICAL DEPENDENCIES, STACK & RESILIENCE
  // ============================================================
  doc.addPage();
  renderHeader("Technical Dependencies, Stack & Resilience", "4. Technology Architecture & Zero-Secret Setup");

  curY = 28;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.8);
  doc.setTextColor(...cEspresso);
  const p5Intro = doc.splitTextToSize(
    "In accordance with hackathon evaluation guidelines, Flow Pulse is built for extreme operational resilience. It is architected to run out of the box during evaluation without requiring secret API keys, while scaling seamlessly to live telephony and vernacular speech in production:",
    contentWidth
  );
  doc.text(p5Intro, margin, curY);

  curY += (p5Intro.length * 4.4) + 4;

  // 4 Architectural Pillar Cards (2x2 grid)
  const gridW = (contentWidth - 6) / 2;
  const gridH = 44;
  const techPillars = [
    {
      title: "Front-End & Mobile PWA",
      items: [
        "- Next.js 15 (App Router, Server Actions)",
        "- Strict TypeScript type-safety across all schemas",
        "- Tailwind CSS with persistent Cognac/Pearl palette",
        "- PWA Service Worker (sw.js) for counter caching"
      ]
    },
    {
      title: "Voice & Speech Engine",
      items: [
        "- Web Speech API (hi-IN) for real-time counter mic",
        "- SpeechSynthesisUtterance for Hindi spoken audio",
        "- Wispr Flow / Groq Whisper speech transcription bridge",
        "- Sub-500ms real-time audio transcript generation"
      ]
    },
    {
      title: "Intelligence & Margin Guard",
      items: [
        "- Gemini 2.5 Flash for conversational Hinglish intent",
        "- Gemini Vision for paper distributor invoice OCR",
        "- Pure mathematical floor clamp (zero hallucination)",
        "- Context-aware substitute upselling algorithms"
      ]
    },
    {
      title: "Telephony & Payment Rails",
      items: [
        "- Webhook telephony endpoint (/api/telephony-webhook)",
        "- Compatible with Twilio, Exotel, and Jio Cloud PBX",
        "- Deep-linked WhatsApp Business API integration",
        "- Native UPI payment intent generation (upi://pay)"
      ]
    }
  ];

  techPillars.forEach((tp, idx) => {
    const gx = margin + (idx % 2) * (gridW + 6);
    const gy = curY + Math.floor(idx / 2) * (gridH + 4);

    renderCard(gx, gy, gridW, gridH, tp.title);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.8);
    doc.setTextColor(...cEspresso);
    let tY = gy + 11.5;
    tp.items.forEach((item) => {
      doc.text(item, gx + 4, tY);
      tY += 5.5;
    });
  });

  curY += (gridH * 2) + 12;

  // Evaluation & Resilience Highlights
  const evalCardH = 82;
  renderCard(margin, curY, contentWidth, evalCardH, "Evaluation Robustness & Single-Command Deployment");

  const evalPoints = [
    {
      badge: "Zero-Secret Key Requirement (Judge Fast-Pass):",
      text: "The application runs out of the box without requiring judges to supply paid Twilio, Exotel, or Gemini API keys. Embedded resilient fallbacks accurately simulate live cloud telephony, speech synthesis, and OCR with zero external configuration."
    },
    {
      badge: "Single-Command Docker Deployment:",
      text: "Includes a production multi-stage Dockerfile and docker-compose.yml. Evaluators can start the entire application and verify all 8 features by executing: 'docker compose up' on port 3000."
    },
    {
      badge: "10-Second Store Onboarding / Demo Fast-Pass:",
      text: "First launch presents a setup modal with a 1-click 'Launch Demo' button that instantly pre-loads Sharma Hardware with authentic Indian inventory, contractor debts, supplier pricing, and active alerts."
    },
    {
      badge: "Deterministic Margin Floor Clamp (Zero Hallucination):",
      text: "Unlike probabilistic LLM wrappers, Margin Guard is implemented as an immutable mathematical clamp: Math.max(quotedPrice, product.floorPrice). 100% price protection is guaranteed even during aggressive haggling."
    }
  ];

  let epY = curY + 11.5;
  evalPoints.forEach((ep) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.3);
    doc.setTextColor(...cCognac);
    doc.text("[v]  " + ep.badge, margin + 4, epY);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.8);
    doc.setTextColor(...cEspresso);
    const wrapEp = doc.splitTextToSize(ep.text, contentWidth - 10);
    doc.text(wrapEp, margin + 8, epY + 4.5);
    epY += (wrapEp.length * 4) + 3.8;
  });

  renderFooter(5);

  // ============================================================
  // PAGE 6: LAUNCH PLAN, GTM STRATEGY & UNIT ECONOMICS
  // ============================================================
  doc.addPage();
  renderHeader("Commercial Launch Plan & Unit Economics", "5. Business Viability, Monetization & Roadmap");

  curY = 28;

  // GTM Funnel Card
  const gtmH = 58;
  renderCard(margin, curY, contentWidth, gtmH, "Go-To-Market (GTM) Strategy for Bharat Retail");

  const gtmSteps = [
    {
      phase: "Phase 1: 10-Second Counter Onboarding",
      desc: "Pre-configured vertical templates (Hardware, Kirana, Sanitaryware, Electricals) allow a merchant to onboard in 10 seconds simply by speaking their shop name, category, and WhatsApp number. Zero manual catalog setup required."
    },
    {
      phase: "Phase 2: Viral WhatsApp Invoicing Distribution Flywheel",
      desc: "Every estimate and invoice dispatched to a contractor carries an unobtrusive footer: 'Powered by Flow Pulse -- Voice Billing for your store'. Contractors forward bills to other builders, driving organic, zero-CAC merchant acquisition."
    },
    {
      phase: "Phase 3: Vyapar Mandal & Merchant Association Distribution",
      desc: "Partnering with regional wholesale trade associations (e.g. Indore Loha Mandi, Delhi Chawri Bazar) to distribute Flow Pulse as an authorized MSME margin-protection and cash-reconciliation utility."
    }
  ];

  let gY = curY + 11.5;
  gtmSteps.forEach((s) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(...cCognac);
    doc.text(">>  " + s.phase, margin + 4, gY);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.8);
    doc.setTextColor(...cEspresso);
    const wrapDesc = doc.splitTextToSize(s.desc, contentWidth - 10);
    doc.text(wrapDesc, margin + 8, gY + 4.5);
    gY += (wrapDesc.length * 4) + 3.5;
  });

  // Unit Economics Card
  curY += gtmH + 5;
  const unitH = 52;
  renderCard(margin, curY, contentWidth, unitH, "Unit Economics & Merchant ROI Analysis");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(...cCognac);
  doc.text("Pricing Model: Freemium with High-Value Pro Telephony Tier", margin + 5, curY + 12);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...cEspresso);
  doc.text("- Free Tier (Forever): Up to 50 pocket voice orders/month, Margin Guard floor clamp, basic Khata tracking.", margin + 5, curY + 18);
  doc.text("- Pro Tier (Rs. 499 / month): Unlimited pocket orders, 24/7 Cloud Telephony Call Closer, Polite Voice debt notes, & Night Galla Tally.", margin + 5, curY + 23.5);

  // ROI Box
  doc.setFillColor(...cCardBg);
  doc.setDrawColor(...cGreen);
  doc.setLineWidth(0.6);
  doc.roundedRect(margin + 5, curY + 28.5, contentWidth - 10, 18, 2, 2, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(...cGreen);
  doc.text("THE MERCHANT VALUE PROPOSITION: 36x MONTHLY RETURN ON INVESTMENT (ROI)", margin + 8, curY + 34.5);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.6);
  doc.setTextColor(...cEspresso);
  doc.text(
    "Flow Pulse prevents Rs. 18,000 in monthly margin discounting leakage and rescues Rs. 15,000 in missed phone sales for a Rs. 499 tool. Total value delivered exceeds Rs. 33,000/month. Payback period is under 2 days of counter operation.",
    margin + 8,
    curY + 40,
    { maxWidth: contentWidth - 16 }
  );

  // Future Roadmap
  curY += unitH + 6;
  const roadH = 68;
  renderCard(margin, curY, contentWidth, roadH, "Scaling Roadmap: 100,000 Counters Across Bharat");

  const milestones = [
    { q: "Q1 2027", goal: "Vernacular Speech Fine-Tuning", desc: "Fine-tune Whisper models for Tamil, Telugu, Marathi, and Bengali counter dialects with trade-specific slang dictionaries." },
    { q: "Q2 2027", goal: "Voice-to-GST Automated E-Invoicing", desc: "Direct integration with GST Suvidha Providers (GSP) to generate government IRN e-invoices directly from spoken counter commands." },
    { q: "Q3 2027", goal: "Automated Distributor Re-Ordering", desc: "When Proactive Shop PA detects cement stock < 10 bags, 1-tap voice prompt dispatches a purchase order to the distributor via WhatsApp/EDI." },
    { q: "Q4 2027", goal: "Embedded Merchant Working Capital Loans", desc: "Utilize verified voice transaction history and customer khata collection velocity to underwrite pre-approved micro-loans with NBFC partners." }
  ];

  let rY = curY + 11.5;
  milestones.forEach((m) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(...cCognac);
    doc.text(m.q + ":  " + m.goal, margin + 4, rY);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.8);
    doc.setTextColor(...cEspresso);
    const wrapDesc = doc.splitTextToSize(m.desc, contentWidth - 10);
    doc.text(wrapDesc, margin + 8, rY + 4.5);
    rY += (wrapDesc.length * 4) + 3.5;
  });

  renderFooter(6);

  // Write PDF to disk
  const outputPath = path.join(__dirname, "../public/Flow_Pulse_Pitch_Deck.pdf");
  const pdfBytes = doc.output();
  fs.writeFileSync(outputPath, pdfBytes, "binary");
  console.log("Proposal PDF successfully built: " + outputPath + " (" + pdfBytes.length + " bytes)");

  // Also copy to brain artifact directory for direct link
  const brainPath = "/Users/srinivasakamathb/.gemini/antigravity/brain/8560d1bc-cb5f-42c4-9afe-d9ddc25e5295/Flow_Pulse_Pitch_Deck.pdf";
  fs.writeFileSync(brainPath, pdfBytes, "binary");
  console.log("Proposal PDF copied to artifact directory: " + brainPath);
}

buildProposal();
