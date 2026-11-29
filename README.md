# Flow Pulse — Bharat Edition 🎙️🇮🇳
### Autonomous Tri-Layer Voice Commerce OS for Indian Retailers

[![Next.js 15](https://img.shields.io/badge/Next.js-15.0-black?style=flat&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![Docker Ready](https://img.shields.io/badge/Docker-Ready-2496ED?style=flat&logo=docker)](https://www.docker.com/)
[![Hackathon](https://img.shields.io/badge/Scaler%20×%20Wispr%20Flow-National%20Hackathon-FF5722?style=flat)](https://scaler.com/)
[![Track](https://img.shields.io/badge/Track%2004-Small%20Business%20(Retail%20OS)-4CAF50?style=flat)]()
[![Zero Secret Keys](https://img.shields.io/badge/Evaluation-Zero%20Secret%20Keys%20Required-success?style=flat)]()

---

> **Built for the Scaler × Wispr Flow National Hackathon ("India Runs on Voice")**  
> **Track 04: Small Business (Retail OS for Bharat)**  
> **Pitch Deck PDF:** [Flow_Pulse_Pitch_Deck.pdf](./public/Flow_Pulse_Pitch_Deck.pdf)  
> **Live Demo Link:** [https://flow-pulse-bharat.vercel.app](https://flow-pulse-bharat.vercel.app) *(or test locally on `localhost:3000`)*

---

## ⚡ The Problem: Real Counter Economics in Bharat

India has over **12 million micro and small physical retail merchants** (hardware, electrical, kirana, sanitaryware, paint stores). Counter retail in India is governed by 5 structural operational leakages that drain **₹35,000 to ₹50,000 every single month** per store:

1. **Mental Margin Discounting & Wholesale Price Drift (₹18,000/mo leakage):** Wholesale replacement costs fluctuate weekly. Contractors haggle aggressively (*"Bhaiya ₹360 lagao"*). Shopkeepers calculate margins in their heads during customer rush, accidentally selling below the replacement cost or giving away 40% of their net profit.
2. **The "Hands-Busy" Phone Call Crisis (₹15,000/mo lost sales):** Contractors order materials over phone calls from construction sites. But the shopkeeper's hands are physically dirty cutting 90m wire coils or loading cement bags. Unanswered calls ring out, and the contractor calls a competitor.
3. **Awkward Khata Debt Recovery (₹1,00,000+ stuck in aging credit):** 65% of Bharat commerce runs on credit (udhaar). But calling a loyal customer feels socially awkward. Harsh automated SMS messages offend customers. Credit ages past 30 days and turns into bad debt.
4. **The Chaotic Night Cash Drawer (*Galla*) Discrepancy:** Petty cash constantly leaves the drawer for tea (₹60), tempo loading (₹150), or helper advances (₹500). In rush hour, writing these in a diary is impossible. At 9:30 PM closing, the drawer cash never matches sales receipts.
5. **Godown Shelf Hunting in 3,000+ SKU Stores:** Items are scattered across lofts (*taad*) and dusty back godowns. Finding a specific SKU takes 5–10 minutes while the customer waits and leaves.

---

## 🚀 The Solution: Tri-Layer Voice Commerce OS

Flow Pulse transforms the retailer's pocket into an intelligent commerce cockpit using a **Tri-Layer Voice Engine**:

```
                       ┌─────────────────────────────────────────────────────────────┐
                       │                     FLOW PULSE ENGINE                       │
                       └──────────────────────────────┬──────────────────────────────┘
                                                      │
         ┌────────────────────────────────────────────┼────────────────────────────────────────────┐
         │                                            │                                            │
         ▼                                            ▼                                            ▼
┌─────────────────────────────────┐   ┌─────────────────────────────────┐   ┌─────────────────────────────────┐
│            LAYER 1              │   │            LAYER 2              │   │            LAYER 3              │
│    4-Sec Pocket Counter &       │   │    24/7 Cloud Telephony         │   │    Specialized Bharat Retail    │
│      Margin Guard Floor         │   │      Inbound Call Closer        │   │          Voice Agents           │
├─────────────────────────────────┤   ├─────────────────────────────────┤   ├─────────────────────────────────┤
│ • Multilingual Hinglish slang   │   │ • Answers customer calls in the │   │ • Polite Khata Voice Collector  │
│   ("bori", "taar", "lachhi")    │   │   cloud when counter is busy    │   │   (Respectful audio + UPI link) │
│ • Non-hallucinatory Math Floor  │   │ • Substitute upselling (Finolex │   │ • Voice Galla Ledger & Night    │
│   price clamping (100% margin)  │   │   low stock -> Polycab pitch)   │   │   Cash Tally (Closing debrief)  │
│ • 1-tap WhatsApp voice invoice  │   │ • Bank loan spam auto-hangup    │   │ • Voice Godown & Shelf Locator  │
│   with margin health indicator  │   │ • Autonomous Store Voice Debrief│   │ • 1-Shot Paper Bill Vision OCR  │
└─────────────────────────────────┘   └─────────────────────────────────┘   └─────────────────────────────────┘
```

---

## 🌟 Key Features Tour

### 1. 🎙️ 4-Second Pocket Voice Counter with Margin Guard
- Speak naturally in Hinglish: *"Ravi ko 10 bori cement aur do bundle finolex taar bhejo"*.
- Parses customer, item aliases, and quantities in under 500ms.
- **Deterministic Margin Guard:** If a discount breaches the minimum wholesale floor (e.g. ₹360 vs floor ₹365), Margin Guard auto-clamps the quote to floor price and shows an amber shield alert. Zero hallucination.
- 1-tap WhatsApp invoice dispatch with direct UPI payment link.

### 2. 📞 24/7 Cloud Inbound Telephony Call Closer
- Answers incoming customer calls via cloud telephony webhook (`/api/telephony-webhook`) while the shopkeeper's phone stays locked in their pocket.
- **Smart Substitute Upselling:** When Finolex wire is out of stock (<= 2 bundles), pitches available alternatives: *"Finolex abhi sirf 2 bundle hai, par Polycab 2.5 same copper quality me ₹40 sasta padega. Wo confirm kar doon?"*
- **Spam Shield:** Auto-screens telemarketer calls (credit cards, loans) and hangs up politely.

### 3. 🪙 Polite Khata Voice Collector (विनम्र उधारी वसूली)
- Solves the awkwardness of calling customers for debt recovery without damaging personal relationships.
- Generates culturally respectful Hindi voice audio reminders maintaining social dignity (*"Sharma ji, Ram-Ram! Aapka ₹12,400 ka hisab 20 dino se pending hai..."*).
- 1-tap WhatsApp voice draft with pre-formatted UPI link (`upi://pay`).

### 4. 👛 Voice Galla Ledger & Night Cash Tally (गल्ला मिलान)
- Speak petty cash expenses in 2 seconds: *"Galla se 150 rupaye tempo wale ko diye"* or *"₹60 chai nashta"*.
- **Night Cash Tally:** At 9:30 PM closing, 1-tap Voice Tally reconciles drawer cash in Hindi audio:
  $$\text{Expected Drawer Cash} = \text{Opening Cash (₹5,000)} + \text{Cash Sales (₹8,400)} - \text{Petty Expenses (₹710)} = \mathbf{₹12,690}$$

### 5. 📍 Voice Shelf & Godown Finder (दुकान व गोदाम लोकेटर)
- Speak colloquial item names: *"Finolex 2.5 wire kidhar hai?"* or *"Birla cement ka stack kahan hai?"*.
- AI speaks exact bay/rack coordinates (*"Aisle 1, Rack A, Middle Shelf"*) and highlights the zone on a visual physical store blueprint.

### 6. 🎧 Autonomous Store Voice Debrief
- Top header button for the owner returning to the shop after an errand.
- Speaks a verbal Hindi debrief summarizing all orders, inbound calls handled, and petty cash spent during their absence.

### 7. 📷 1-Shot Distributor Paper Bill OCR
- Solves the cold-start problem. Snaps one photo of a crumpled paper supplier invoice using Gemini Vision to auto-detect price surges (+₹15 on cement) and adjust retail price targets.

---

## 🛠️ Tech Stack & Architecture

| Layer | Technologies Used |
|---|---|
| **Front-End & Mobile** | Next.js 15 (App Router, Server Actions), TypeScript, Tailwind CSS, PWA Offline Service Worker |
| **Voice & Speech Engine** | Web Speech API (`hi-IN`), Native SpeechSynthesisUtterance, Wispr Flow / Groq Whisper bridge |
| **Intelligence** | Gemini 2.5 Flash, Gemini Vision (OCR), Pure Mathematical Price Floor Clamp Engine |
| **Telephony & Messaging** | Cloud PBX Webhook (`/api/telephony-webhook`), WhatsApp Business Deep-Links, UPI Payment Intents |
| **Containerization** | Multi-stage Docker build (Alpine Linux), `docker-compose.yml` |

---

## ⚡ Quick Start (Starts with One Command & Zero Secret Keys)

Flow Pulse is engineered for **resilient hackathon evaluation**. It runs completely out of the box with embedded mock catalogs, customer ledgers, and browser-native voice synthesis—**no paid API keys required**.

### Option A: Using Docker (Recommended for Judges)

```bash
# 1. Clone the repository
git clone https://github.com/your-team/flow-pulse.git
cd flow-pulse

# 2. Start with single command (zero configuration needed)
docker compose up
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

---

### Option B: Local Node.js Development

```bash
# 1. Clone & install dependencies
git clone https://github.com/your-team/flow-pulse.git
cd flow-pulse
npm install

# 2. Run the development server
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

> **Hackathon Judge Fast-Pass:** When you open the app, tap the **"Launch Demo ⚡"** button on the setup modal to instantly pre-load Sharma Hardware & Electricals with real Indian inventory, active alerts, and customer debts.

---

## 📂 Repository Structure

```
flow-pulse/
├── app/
│   ├── api/
│   │   ├── telephony-webhook/     # Inbound cloud phone call closer engine
│   │   ├── voice-order/           # Pocket voice parsing & Margin Guard engine
│   │   ├── scan-bill/             # 1-Shot paper invoice OCR
│   │   └── whatsapp-webhook/      # WhatsApp message dispatch
│   ├── globals.css                # Warm Cognac luxury theme variables
│   ├── layout.tsx                 # Root layout with PWA metadata
│   └── page.tsx                   # Main Counter Cockpit with all 8 voice features
├── lib/
│   ├── mock-db.ts                 # Realistic Bharat inventory, khata, & galla expenses
│   └── pdf-service.ts             # jsPDF invoice generation engine
├── public/
│   ├── Flow_Pulse_Pitch_Deck.pdf  # 6-Page Official Hackathon Pitch Deck
│   ├── icon.svg                   # Soundwave + Rupee Flow brand mark
│   ├── manifest.json              # PWA manifest
│   └── sw.js                      # Service Worker
├── scripts/
│   └── generate_pitch_deck.js     # Programmatic PDF deck generator
├── Dockerfile                     # Multi-stage production Dockerfile
├── docker-compose.yml             # Single-command Docker compose file
└── README.md
```

---

## 👥 Hackathon Team & Acknowledgements

- **Event:** Scaler × Wispr Flow National Hackathon ("India Runs on Voice")
- **Track:** Track 04 — Small Business (Retail OS for Bharat)
- **Built for:** The millions of hardworking shopkeepers across Bharat who keep India running.
