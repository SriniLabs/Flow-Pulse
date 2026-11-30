"use client";

import React, { useState, useEffect } from "react";
import {
  Mic,
  PhoneCall,
  ShieldCheck,
  Send,
  Download,
  CheckCircle2,
  PhoneIncoming,
  Camera,
  RefreshCw,
  BellRing,
  Volume2,
  X,
  IndianRupee,
  PackageCheck,
  Sparkles,
  TrendingUp,
  Sun,
  Moon,
  Store,
  User,
  Building2,
  Languages,
  Zap,
  Play,
  Pause,
  Headphones,
  Radio,
  Wallet,
  Coins,
  MapPin,
  Search,
  MessageSquareQuote
} from "lucide-react";
import {
  initialProducts,
  initialOrders,
  initialAlerts,
  initialCustomers,
  initialGallaExpenses,
  Order,
  ProactiveAlert,
  Product,
  Customer,
  GallaExpense
} from "@/lib/mock-db";
import { generateOrderPdf } from "@/lib/pdf-service";
import {
  LanguageCode,
  SUPPORTED_LANGUAGES,
  getDebriefSpeech,
  getKhataSpeech,
  getGallaTallySpeech,
  getShelfLocationSpeech,
  getTelephonySpeech,
  playSmoothMaleVoice,
} from "@/lib/translations";

interface ShopProfile {
  shopName: string;
  ownerName: string;
  phone: string;
  category: string;
  language: string;
}

const defaultProfile: ShopProfile = {
  shopName: "Sharma Hardware & Electricals",
  ownerName: "Rajesh Sharma",
  phone: "+91 98450 77889",
  category: "Hardware & Building Materials",
  language: "Hinglish (Hindi + English)",
};

export default function CounterCockpit() {
  const [activeTab, setActiveTab] = useState<
    "COUNTER_VOICE" | "CALL_SIMULATOR" | "KHATA_COLLECTOR" | "GALLA_LEDGER" | "SHELF_FINDER" | "SHOP_PA" | "BILL_SCANNER"
  >("COUNTER_VOICE");
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [alerts, setAlerts] = useState<ProactiveAlert[]>(initialAlerts);

  // 1. Polite Khata Voice Collector State
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [playingKhataId, setPlayingKhataId] = useState<string | null>(null);

  // 2. Voice Galla & Night Cash Tally State
  const [gallaExpenses, setGallaExpenses] = useState<GallaExpense[]>(initialGallaExpenses);
  const [openingCash, setOpeningCash] = useState<number>(5000);
  const [gallaExpenseText, setGallaExpenseText] = useState<string>("");
  const [gallaExpenseAmount, setGallaExpenseAmount] = useState<string>("");
  const [isTallyPlaying, setIsTallyPlaying] = useState<boolean>(false);

  // 3. Voice Godown & Shelf Finder State
  const [shelfQuery, setShelfQuery] = useState<string>("");
  const [shelfResult, setShelfResult] = useState<Product | null>(initialProducts[1]); // Default to Finolex wire
  const [isShelfSpeaking, setIsShelfSpeaking] = useState<boolean>(false);
  
  // Theme state: "dark" or "light", default to bright/light mode!
  const [theme, setTheme] = useState<"dark" | "light">("light");
  const [mounted, setMounted] = useState(false);

  // Language & Male Voice State (Hindi, English, Kannada, Tamil, Telugu, Malayalam)
  const [currentLang, setCurrentLang] = useState<LanguageCode>("hi");
  const [showLangMenu, setShowLangMenu] = useState(false);

  // Shop Profile & Onboarding State
  const [shopProfile, setShopProfile] = useState<ShopProfile>(defaultProfile);
  const [profileDraft, setProfileDraft] = useState<ShopProfile>(defaultProfile);
  const [showOnboardingModal, setShowOnboardingModal] = useState(false);

  // Download & Install Modal State (Mac, Android, Windows)
  const [showDownloadModal, setShowDownloadModal] = useState<boolean>(false);
  const [deferredInstallPrompt, setDeferredInstallPrompt] = useState<any>(null);
  const [isAppInstalled, setIsAppInstalled] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
    
    // Restore Theme (default to light mode!)
    const savedTheme = localStorage.getItem("flowpulse_theme") as "dark" | "light" | null;
    if (savedTheme) {
      setTheme(savedTheme);
      applyTheme(savedTheme);
    } else {
      setTheme("light");
      applyTheme("light");
    }

    // Restore Voice Language
    const savedLang = localStorage.getItem("flowpulse_lang") as LanguageCode | null;
    if (savedLang && SUPPORTED_LANGUAGES[savedLang]) {
      setCurrentLang(savedLang);
    }

    // Initialize browser speech synthesis voices for smooth male voice selection
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices();
      };
    }

    // Register PWA Service Worker for mobile install
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    // Capture PWA native install prompt for 1-click install on Android, Mac & Windows
    const handleBeforeInstall = (e: any) => {
      e.preventDefault();
      setDeferredInstallPrompt(e);
    };
    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", () => {
      setIsAppInstalled(true);
      setDeferredInstallPrompt(null);
    });

    // Restore Store Profile
    try {
      const savedProfile = localStorage.getItem("flowpulse_profile");
      const onboarded = localStorage.getItem("flowpulse_onboarded");
      if (savedProfile) {
        const parsed = JSON.parse(savedProfile);
        setShopProfile(parsed);
        setProfileDraft(parsed);
        if (parsed.phone) setRecipientPhone(parsed.phone);
      }
      // If first-time visitor, show onboarding modal automatically!
      if (!onboarded) {
        setShowOnboardingModal(true);
      }
    } catch (e) {
      // storage fallback
    }
  }, []);

  const applyTheme = (targetTheme: "dark" | "light") => {
    if (typeof document !== "undefined") {
      const root = document.documentElement;
      if (targetTheme === "dark") {
        root.classList.add("dark");
        root.classList.remove("light");
      } else {
        root.classList.remove("dark");
        root.classList.add("light");
      }
    }
  };

  const handleToggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    try {
      localStorage.setItem("flowpulse_theme", nextTheme);
    } catch (e) {
      // storage unavailable fallback
    }
    applyTheme(nextTheme);
  };

  const handleSwitchLanguage = (lang: LanguageCode) => {
    setCurrentLang(lang);
    try {
      localStorage.setItem("flowpulse_lang", lang);
    } catch (e) {}
    const meta = SUPPORTED_LANGUAGES[lang];
    showToast(`🌐 Language: ${meta.nativeLabel} (${meta.label}) · Smooth Male Voice`);
    playSmoothMaleVoice(meta.switchAnnouncement, lang);
  };

  const handleTriggerNativeInstall = async () => {
    if (deferredInstallPrompt) {
      try {
        deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice;
        if (choice?.outcome === "accepted") {
          setIsAppInstalled(true);
          showToast("🚀 Flow Pulse successfully installed as a standalone app!");
        }
      } catch (err) {
        // fallback
      }
      setDeferredInstallPrompt(null);
    }
  };

  const handleSaveProfile = (profileToSave: ShopProfile) => {
    setShopProfile(profileToSave);
    if (profileToSave.phone) {
      setRecipientPhone(profileToSave.phone);
    }
    try {
      localStorage.setItem("flowpulse_profile", JSON.stringify(profileToSave));
      localStorage.setItem("flowpulse_onboarded", "true");
    } catch (e) {}
    setShowOnboardingModal(false);
    showToast(`🏪 Store Profile Saved: ${profileToSave.shopName}`);
    speakText(`${profileToSave.shopName} counter active. Voice engine ready.`);
  };

  const handleJudgeDemoBypass = () => {
    handleSaveProfile(defaultProfile);
    showToast("⚡ Judge Fast-Pass: Sharma Hardware demo store loaded!");
  };

  // Live Microphone & Voice Input State
  const [voiceInput, setVoiceInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [pendingQuote, setPendingQuote] = useState<Order | null>(null);
  const [quoteWarning, setQuoteWarning] = useState<string | null>(null);
  const [paChatMessage, setPaChatMessage] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [recipientPhone, setRecipientPhone] = useState("+91 98450 12345");

  // Inbound Call Simulator State
  const [callScenario, setCallScenario] = useState<"NEW_ORDER" | "OUT_OF_STOCK" | "SPAM" | "DELIVERY">("NEW_ORDER");
  const [callStatus, setCallStatus] = useState<"IDLE" | "RINGING" | "CONNECTED" | "COMPLETED">("IDLE");
  const [callLogs, setCallLogs] = useState<Array<{ sender: "caller" | "ai"; text: string }>>([]);

  // Bill Scanner State
  const [scannedResult, setScannedResult] = useState<any | null>(null);
  const [isScanning, setIsScanning] = useState(false);

  // Autonomous Voice Shop Debrief State
  const [isDebriefPlaying, setIsDebriefPlaying] = useState(false);
  const [showDebriefModal, setShowDebriefModal] = useState(false);

  const getDebriefText = () => {
    const owner = shopProfile.ownerName.split(" ")[0] || "Bhaiya";
    return getDebriefSpeech(currentLang, owner, shopProfile.shopName);
  };

  const handleToggleDebrief = () => {
    if (isDebriefPlaying) {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      setIsDebriefPlaying(false);
    } else {
      setIsDebriefPlaying(true);
      setShowDebriefModal(true);
      const text = getDebriefText();
      playSmoothMaleVoice(
        text,
        currentLang,
        () => setIsDebriefPlaying(false),
        () => setIsDebriefPlaying(false)
      );
    }
  };

  // Toast & Time
  const [toast, setToast] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    setCurrentTime(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  // Browser Text-To-Speech with Smooth Male Voice Tuning
  const speakText = (text: string) => {
    playSmoothMaleVoice(text, currentLang);
  };

  // Real Microphone Recording using Web Speech API
  const startLiveMic = () => {
    if (typeof window === "undefined") return;
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      showToast("Speech Recognition not supported in this browser. Please type or use presets.");
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = "hi-IN";
      recognition.interimResults = true;
      recognition.continuous = false;

      recognition.onstart = () => {
        setIsListening(true);
        showToast("🎙️ Listening... Speak naturally in Hindi, Hinglish or English!");
      };

      recognition.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0].transcript)
          .join("");
        setVoiceInput(transcript);
      };

      recognition.onerror = (event: any) => {
        setIsListening(false);
        if (event.error === "not-allowed" || event.error === "service-not-allowed") {
          showToast("🎙️ Mic Blocked: Mobile Chrome requires HTTPS. Test on your Mac or tap the contact presets below!");
        } else {
          showToast(`Mic Notice: ${event.error || "Could not hear audio"}`);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch (e) {
      setIsListening(false);
      showToast("Could not access microphone.");
    }
  };

  // Handle 4-Second WhatsApp Voice Command
  const handleProcessVoice = async (customTranscript?: string) => {
    const textToProcess = customTranscript || voiceInput;
    if (!textToProcess.trim()) return;

    setIsProcessing(true);
    try {
      const res = await fetch("/api/voice-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript: textToProcess, channel: "WHATSAPP_VOICE" }),
      });
      const data = await res.json();
      if (data.success && data.order) {
        setPendingQuote(data.order);
        if (data.matchedContactPhone) {
          setRecipientPhone(data.matchedContactPhone);
        }
        if (data.paResponse) {
          setPaChatMessage(data.paResponse);
          speakText(data.paResponse);
        }
        if (data.marginWarning) {
          setQuoteWarning(data.marginWarningMsg);
        } else {
          setQuoteWarning(null);
        }
      }
    } catch (err) {
      showToast("Error processing voice prompt");
    } finally {
      setIsProcessing(false);
    }
  };

  // Confirm and Send Quote to REAL WhatsApp Application
  const handleConfirmQuote = () => {
    if (!pendingQuote) return;
    const confirmedOrder: Order = {
      ...pendingQuote,
      status: "CONFIRMED",
    };
    setOrders([confirmedOrder, ...orders]);

    const itemsText = confirmedOrder.items
      .map((i) => `• ${i.quantity}x ${i.productName} @ ₹${i.unitPrice} = ₹${i.total.toFixed(0)}`)
      .join("\n");

    const message = `*ESTIMATE & TAX INVOICE*\n*${shopProfile.shopName}*\n--------------------------------\n*Order Ref:* ${confirmedOrder.orderNumber}\n*Customer:* ${confirmedOrder.customerName}\n*Delivery:* ${confirmedOrder.logistics.replace("_", " ")}\n\n*Items Ordered:*\n${itemsText}\n\n*Total Amount Payable:* ₹${confirmedOrder.totalAmount.toFixed(0)}\n*Payment Status:* Pending (UPI Link Attached)\n\n*Pay Instantly via UPI (PhonePe / GPay):*\nhttps://upi.pay.flowpulse.app/${confirmedOrder.id}\n\n_Thank you for your business! Powered by Flow Pulse_`;

    let phone = recipientPhone.replace(/[^0-9]/g, "");
    if (!phone || phone === "91") {
      phone = confirmedOrder.customerPhone.replace(/[^0-9]/g, "");
    }

    const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");

    setPendingQuote(null);
    showToast(`🚀 Dispatched to WhatsApp (+${phone})!`);
    speakText(`${confirmedOrder.customerName} ko quote WhatsApp pe bhej diya gaya hai.`);
  };

  // Download GST PDF
  const handleDownloadPdf = (order: Order) => {
    const doc = generateOrderPdf(order, shopProfile.shopName);
    doc.save(`Invoice_${order.orderNumber}.pdf`);
    showToast(`📄 Downloaded Invoice_${order.orderNumber}.pdf`);
  };

  // Simulate Inbound Phone Call
  const handleStartCallSimulation = async () => {
    setCallStatus("RINGING");
    setCallLogs([]);

    setTimeout(async () => {
      setCallStatus("CONNECTED");
      let callerText = "";
      if (callScenario === "NEW_ORDER") {
        callerText = "Bhaiya 10 bori Birla White cement aur 2 bundle Finolex wire ka rate bata do.";
      } else if (callScenario === "OUT_OF_STOCK") {
        callerText = "Bhaiya mujhe 10 bundle Finolex 2.5 wire urgent chahiye.";
      } else if (callScenario === "SPAM") {
        callerText = "Good morning sir! HDFC Bank se pre-approved personal loan offer hai.";
      } else if (callScenario === "DELIVERY") {
        callerText = "Bhaiya tempo leke dukan ke bahar aa gaya hoon, maal unload karwana hai.";
      }

      setCallLogs([{ sender: "caller", text: callerText }]);

      const res = await fetch("/api/telephony-webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ callerText, callerPhone: "+91 98450 77889" }),
      });
      const data = await res.json();

      setCallLogs((prev) => [...prev, { sender: "ai", text: data.audioResponse }]);
      speakText(data.audioResponse);

      if (data.order) {
        setOrders((prev) => [data.order, ...prev]);
      }
      if (data.notificationToOwner) {
        showToast(data.notificationToOwner);
      }

      setCallStatus("COMPLETED");
    }, 1800);
  };

  // 1-Shot Bill Scan
  const handleScanBill = async () => {
    setIsScanning(true);
    try {
      const res = await fetch("/api/scan-bill", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });
      const data = await res.json();
      setScannedResult(data.extractedData);
      if (data.alertGenerated) {
        setAlerts((prev) => [
          {
            id: `alt_${Date.now()}`,
            type: "PRICE_DRIFT",
            severity: "URGENT",
            title: data.alertGenerated.title,
            message: data.alertGenerated.message,
            actionText: "Accept New Target Price",
            timestamp: "Just now",
          },
          ...prev,
        ]);
      }
      showToast("✨ 1-Shot Bill Scanned! Cement wholesale surged +₹15. Retail target auto-adjusted.");
    } catch (e) {
      showToast("Scanning failed");
    } finally {
      setIsScanning(false);
    }
  };

  // 1. Polite Khata Voice Collector Handlers
  const handlePlayKhataAudio = (customer: Customer) => {
    if (playingKhataId === customer.id) {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      setPlayingKhataId(null);
      return;
    }
    const days = customer.daysPending || 14;
    const politeSpeech = getKhataSpeech(currentLang, customer.name, shopProfile.shopName, customer.outstandingBalance, days);

    setPlayingKhataId(customer.id);
    playSmoothMaleVoice(
      politeSpeech,
      currentLang,
      () => setPlayingKhataId(null),
      () => setPlayingKhataId(null)
    );
    showToast(`🎙️ Playing Polite Khata Voice Note in ${SUPPORTED_LANGUAGES[currentLang].nativeLabel} for ${customer.name}...`);
  };

  const handleSendKhataWhatsApp = (customer: Customer) => {
    const days = customer.daysPending || 14;
    const upiLink = `upi://pay?pa=sharma.hardware@oksbi&pn=SharmaHardware&am=${customer.outstandingBalance}&cu=INR`;
    const message = `🙏 *Ram-Ram ${customer.name} ji,*\n\nYeh vinamra anurodh *${shopProfile.shopName}* ki taraf se hai.\n\nAapke khata hisaab me *₹${customer.outstandingBalance.toLocaleString("en-IN")}* ka shulk pichhle *${days} dino* se pending hai.\n\nKripya samay milte hi counter par aakar ya neeche diye gaye UPI link se payment kar dijiye:\n👉 ${upiLink}\n\nAapka shubh-chintak,\n*${shopProfile.ownerName}*\n${shopProfile.phone}`;

    const cleanPhone = customer.phone.replace(/[^0-9]/g, "");
    const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
    if (typeof window !== "undefined") {
      window.open(waUrl, "_blank");
    }
    showToast(`💬 WhatsApp Khata Voice Draft opened for ${customer.name}!`);
  };

  // 2. Voice Galla Ledger Handlers
  const handleAddGallaExpense = (title: string, amount: number, category = "Shop Expense") => {
    if (!title || !amount || amount <= 0) return;
    const newExp: GallaExpense = {
      id: `g_${Date.now()}`,
      title,
      amount,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      category,
    };
    setGallaExpenses((prev) => [newExp, ...prev]);
    setGallaExpenseText("");
    setGallaExpenseAmount("");
    showToast(`💸 Galla Entry Logged: ₹${amount} for ${title}`);
    speakText(`Galla expense registered: ₹${amount} for ${title}`);
  };

  const handleRunGallaTally = () => {
    const totalExpenses = gallaExpenses.reduce((sum, e) => sum + e.amount, 0);
    const cashSales = 8400; // Counter cash baseline
    const expectedDrawerCash = openingCash + cashSales - totalExpenses;
    const tallySpeech = getGallaTallySpeech(currentLang, openingCash, cashSales, totalExpenses, expectedDrawerCash);

    setIsTallyPlaying(true);
    playSmoothMaleVoice(
      tallySpeech,
      currentLang,
      () => setIsTallyPlaying(false),
      () => setIsTallyPlaying(false)
    );
    showToast(`🎙️ Night Cash Tally spoken in ${SUPPORTED_LANGUAGES[currentLang].nativeLabel}: ₹${expectedDrawerCash.toLocaleString("en-IN")} in drawer!`);
  };

  // 3. Voice Godown & Shelf Finder Handlers
  const handleSearchShelf = (query: string) => {
    setShelfQuery(query);
    const q = query.toLowerCase().trim();
    if (!q) {
      setShelfResult(null);
      return;
    }
    const matched = products.find(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.aliases.some((a) => a.toLowerCase().includes(q)) ||
        (p.shelfLocation && p.shelfLocation.toLowerCase().includes(q))
    );

    if (matched) {
      setShelfResult(matched);
      setIsShelfSpeaking(true);
      const narration = getShelfLocationSpeech(currentLang, matched.name, matched.shelfLocation || "Main Counter", matched.stock);
      playSmoothMaleVoice(
        narration,
        currentLang,
        () => setIsShelfSpeaking(false),
        () => setIsShelfSpeaking(false)
      );
      showToast(`📍 Found: ${matched.name} at ${matched.shelfLocation}`);
    } else {
      showToast(`Item not found for "${query}". Try "Finolex", "Birla", "Anchor", or "Asian Paints".`);
    }
  };

  return (
    <main className="min-h-screen flex flex-col max-w-6xl mx-auto p-4 sm:p-7 pb-28 transition-colors duration-200">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-5 right-5 z-50 bg-gradient-to-r from-amber-700 to-orange-600 text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-2.5 border border-amber-400/40 animate-in fade-in slide-in-from-top-4 duration-300">
          <CheckCircle2 className="w-5 h-5 text-amber-200" />
          <span className="text-xs font-semibold tracking-wide">{toast}</span>
        </div>
      )}

      {/* Top Luxury Executive Header */}
      <header className="glass-panel p-4 sm:p-5 rounded-3xl mb-7 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative z-40">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-700 via-orange-600 to-amber-500 p-[1.5px] shadow-lg shadow-orange-700/25">
            <div className="w-full h-full bg-pearl-50 dark:bg-espresso-950 rounded-[14px] flex items-center justify-center overflow-hidden">
              <img src="/icon.svg" alt="Flow Pulse" className="w-8 h-8 object-contain" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-xl font-extrabold tracking-tight text-espresso-950 dark:text-pearl-50 flex items-center gap-1.5">
                Flow Pulse
                <Sparkles className="w-4 h-4 text-amber-600 inline" />
              </h1>
              <span className="text-[11px] font-extrabold bg-amber-100/90 text-cognac-950 border border-bronze-400 px-3 py-0.5 rounded-full tracking-wider uppercase font-mono shadow-sm dark:bg-cognac-950/80 dark:text-bronze-300 dark:border-bronze-600/50">
                Bharat Edition
              </span>
            </div>
            <p className="text-xs text-espresso-700 dark:text-espresso-300 font-semibold mt-0.5">
              {shopProfile.shopName} • {shopProfile.category} • Counter AI Active
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end text-xs flex-wrap">
          {/* Autonomous Voice Debrief Button */}
          <button
            onClick={handleToggleDebrief}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border-2 transition-all text-xs font-bold shadow-md cursor-pointer ${
              isDebriefPlaying
                ? "bg-gradient-to-r from-rose-600 to-amber-600 text-white border-amber-300 ring-2 ring-amber-400/50"
                : "bg-gradient-to-r from-amber-700 via-orange-600 to-amber-600 hover:from-amber-600 hover:to-orange-500 text-white border-amber-400/40 animate-pulse hover:animate-none"
            }`}
            title="Listen to AI Voice Debrief: What happened while you were away from the counter?"
          >
            {isDebriefPlaying ? <Radio className="w-4 h-4 animate-spin text-amber-200" /> : <Headphones className="w-4 h-4 text-amber-200" />}
            <span>🎙️ {isDebriefPlaying ? "Speaking Debrief..." : "Store Debrief (Voice)"}</span>
          </button>

          {/* Store Profile & Onboarding Settings Button */}
          <button
            onClick={() => {
              setProfileDraft(shopProfile);
              setShowOnboardingModal(true);
            }}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border-2 transition-all text-xs font-bold shadow-sm cursor-pointer bg-white hover:bg-pearl-100 border-bronze-300/80 text-espresso-950 shadow-pearl-200 dark:bg-espresso-900 dark:hover:bg-espresso-850 dark:border-bronze-700/50 dark:text-bronze-200"
            title="Configure Store Name, WhatsApp Phone & Dialect"
          >
            <Store className="w-3.5 h-3.5 text-cognac-700 dark:text-bronze-400" />
            <span>Store Profile</span>
          </button>

          {/* Download & Install App Button (Mac, Android, Windows) */}
          <button
            onClick={() => setShowDownloadModal(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border-2 transition-all text-xs font-bold shadow-sm cursor-pointer bg-gradient-to-r from-amber-50 to-orange-50 hover:from-amber-100 hover:to-orange-100 border-amber-300/80 text-cognac-950 dark:from-amber-950/40 dark:to-orange-950/40 dark:border-amber-700/60 dark:text-amber-300"
            title="Download & Install Flow Pulse for Mac, Android, and Windows"
          >
            <Download className="w-3.5 h-3.5 text-cognac-700 dark:text-amber-400" />
            <span>Install App</span>
          </button>

          {/* Multilingual Voice Language Switcher Dropdown */}
          <div className="relative z-50">
            <button
              onClick={() => setShowLangMenu(!showLangMenu)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border-2 transition-all text-xs font-bold shadow-sm cursor-pointer bg-white hover:bg-pearl-100 border-bronze-300/80 text-espresso-950 shadow-pearl-200 dark:bg-espresso-900 dark:hover:bg-espresso-850 dark:border-bronze-700/50 dark:text-bronze-200"
              title="Change Spoken Voice Language: Hindi, English, Kannada, Tamil, Telugu, Malayalam"
            >
              <Languages className="w-3.5 h-3.5 text-cognac-700 dark:text-bronze-400" />
              <span>{SUPPORTED_LANGUAGES[currentLang].flag} {SUPPORTED_LANGUAGES[currentLang].nativeLabel}</span>
              <span className="text-[9px] text-espresso-500 font-mono">▼</span>
            </button>

            {showLangMenu && (
              <>
                {/* Invisible fixed overlay backdrop to dismiss on click outside */}
                <div
                  className="fixed inset-0 z-[90]"
                  onClick={() => setShowLangMenu(false)}
                />
                <div className="absolute right-0 top-full mt-2 w-56 bg-white dark:bg-espresso-900 border-2 border-bronze-300 dark:border-bronze-700/70 rounded-2xl shadow-2xl z-[100] p-1.5 animate-in fade-in slide-in-from-top-2">
                  <div className="text-[10px] font-mono font-bold text-espresso-500 uppercase px-2.5 py-1.5 border-b border-bronze-100 dark:border-espresso-800 mb-1 flex items-center justify-between">
                    <span>🎙️ Spoken Voice</span>
                    <span className="text-[9px] font-semibold text-amber-700 dark:text-amber-400">Smooth Baritone</span>
                  </div>
                  {(Object.keys(SUPPORTED_LANGUAGES) as LanguageCode[]).map((lCode) => {
                    const langMeta = SUPPORTED_LANGUAGES[lCode];
                    const isSelected = currentLang === lCode;
                    return (
                      <button
                        key={lCode}
                        onClick={() => {
                          handleSwitchLanguage(lCode);
                          setShowLangMenu(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition flex items-center justify-between cursor-pointer ${
                          isSelected
                            ? "bg-amber-100 text-cognac-950 font-black dark:bg-cognac-950 dark:text-bronze-300 ring-1 ring-amber-400/60"
                            : "hover:bg-pearl-100 text-espresso-800 dark:hover:bg-espresso-850 dark:text-pearl-100"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="text-sm">{langMeta.flag}</span>
                          <span className="font-semibold">{langMeta.nativeLabel}</span>
                        </span>
                        <span className="text-[10px] font-mono font-medium text-espresso-500 dark:text-espresso-400">{langMeta.label}</span>
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          {/* Dual Theme Toggle: Bright vs Dark (Persistent) */}
          <button
            onClick={handleToggleTheme}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border-2 transition-all text-xs font-bold shadow-sm cursor-pointer ${
              theme === "dark"
                ? "bg-espresso-900 hover:bg-espresso-850 border-bronze-700/50 text-bronze-300"
                : "bg-white hover:bg-pearl-100 border-bronze-300/80 text-espresso-950 shadow-pearl-200"
            }`}
            title="Toggle Bright / Dark Luxury Theme"
          >
            {theme === "dark" ? (
              <>
                <Sun className="w-4 h-4 text-bronze-400" />
                <span>☀️ Bright</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-cognac-700" />
                <span>🌙 Dark</span>
              </>
            )}
          </button>

          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-700/50 text-emerald-950 dark:text-emerald-300 font-bold shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
            </span>
            Cloud Voice Active
          </div>

          <span
            className="px-3.5 py-2 rounded-xl border-2 font-mono font-bold tracking-wider bg-white dark:bg-espresso-900 border-bronze-300/80 dark:border-bronze-700/50 text-espresso-950 dark:text-bronze-200 shadow-sm"
            suppressHydrationWarning
          >
            {currentTime || "00:00"}
          </span>
        </div>
      </header>

      {/* Primary KPI Strip */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-3.5 mb-7">
        <div className="glass-panel p-4 sm:p-5 rounded-2xl relative overflow-hidden">
          <span className="text-[11px] font-bold tracking-wider uppercase text-espresso-700 dark:text-espresso-300 flex items-center gap-1.5">
            <IndianRupee className="w-3.5 h-3.5 text-amber-700 dark:text-bronze-400" /> Today's Sales
          </span>
          <p className="text-2xl sm:text-3xl font-extrabold cognac-gradient-text tracking-tight mt-1.5 font-mono">
            ₹14,840
          </p>
          <span className="text-[11px] text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-1 mt-1">
            <TrendingUp className="w-3 h-3" /> +24% recovered revenue
          </span>
        </div>

        <div className="glass-panel p-4 sm:p-5 rounded-2xl relative overflow-hidden">
          <span className="text-[11px] font-bold tracking-wider uppercase text-espresso-700 dark:text-espresso-300 flex items-center gap-1.5">
            <PhoneIncoming className="w-3.5 h-3.5 text-cognac-700 dark:text-bronze-400" /> Rescued Calls
          </span>
          <p className="text-2xl sm:text-3xl font-extrabold bronze-gradient-text tracking-tight mt-1.5 font-mono">
            6 Calls
          </p>
          <span className="text-[11px] text-espresso-700 dark:text-espresso-300 font-bold flex items-center gap-1 mt-1">
            ₹7,600 sales saved from missed calls
          </span>
        </div>

        <div className="glass-panel p-4 sm:p-5 rounded-2xl relative overflow-hidden">
          <span className="text-[11px] font-bold tracking-wider uppercase text-espresso-700 dark:text-espresso-300 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" /> Protected Margin
          </span>
          <p className="text-2xl sm:text-3xl font-extrabold text-emerald-700 dark:text-emerald-400 tracking-tight mt-1.5 font-mono">
            14.2%
          </p>
          <span className="text-[11px] text-emerald-700 dark:text-emerald-400/90 font-bold flex items-center gap-1 mt-1">
            0% under-cost leakage
          </span>
        </div>

        <div className="glass-panel p-4 sm:p-5 rounded-2xl relative overflow-hidden">
          <span className="text-[11px] font-bold tracking-wider uppercase text-espresso-700 dark:text-espresso-300 flex items-center gap-1.5">
            <BellRing className="w-3.5 h-3.5 text-rose-600" /> Shop PA Alerts
          </span>
          <p className="text-2xl sm:text-3xl font-extrabold text-espresso-950 dark:text-white tracking-tight mt-1.5 font-mono">
            {alerts.length} Active
          </p>
          <span className="text-[11px] text-rose-700 dark:text-rose-400 font-bold flex items-center gap-1 mt-1">
            1 Critical Depletion
          </span>
        </div>
      </section>

      {/* Navigation Tabs */}
      <nav className="flex items-center gap-2 overflow-x-auto pb-2.5 mb-7 scrollbar-none">
        <button
          onClick={() => setActiveTab("COUNTER_VOICE")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all duration-200 cursor-pointer ${
            activeTab === "COUNTER_VOICE"
              ? "bg-gradient-to-r from-amber-700 via-orange-600 to-amber-600 text-white shadow-lg shadow-orange-700/25 ring-2 ring-amber-400/30"
              : "glass-panel text-espresso-800 hover:text-espresso-950 dark:text-espresso-300 dark:hover:text-white border-2 border-bronze-200/80 dark:border-espresso-700"
          }`}
        >
          <Mic className="w-4 h-4 text-amber-200" /> 4-Sec Voice Counter
        </button>

        <button
          onClick={() => setActiveTab("CALL_SIMULATOR")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all duration-200 cursor-pointer ${
            activeTab === "CALL_SIMULATOR"
              ? "bg-gradient-to-r from-amber-700 via-orange-600 to-amber-600 text-white shadow-lg shadow-orange-700/25 ring-2 ring-amber-400/30"
              : "glass-panel text-espresso-800 hover:text-espresso-950 dark:text-espresso-300 dark:hover:text-white border-2 border-bronze-200/80 dark:border-espresso-700"
          }`}
        >
          <PhoneCall className="w-4 h-4 text-amber-200" /> 24/7 Call Closer
        </button>

        <button
          onClick={() => setActiveTab("KHATA_COLLECTOR")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all duration-200 cursor-pointer ${
            activeTab === "KHATA_COLLECTOR"
              ? "bg-gradient-to-r from-amber-700 via-orange-600 to-amber-600 text-white shadow-lg shadow-orange-700/25 ring-2 ring-amber-400/30"
              : "glass-panel text-espresso-800 hover:text-espresso-950 dark:text-espresso-300 dark:hover:text-white border-2 border-bronze-200/80 dark:border-espresso-700"
          }`}
        >
          <Coins className="w-4 h-4 text-amber-500" /> Polite Khata Collector
          <span className="text-[10px] bg-amber-500/20 text-amber-800 dark:text-amber-300 px-2 py-0.5 rounded-full font-mono font-extrabold">
            ₹23.1k
          </span>
        </button>

        <button
          onClick={() => setActiveTab("GALLA_LEDGER")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all duration-200 cursor-pointer ${
            activeTab === "GALLA_LEDGER"
              ? "bg-gradient-to-r from-amber-700 via-orange-600 to-amber-600 text-white shadow-lg shadow-orange-700/25 ring-2 ring-amber-400/30"
              : "glass-panel text-espresso-800 hover:text-espresso-950 dark:text-espresso-300 dark:hover:text-white border-2 border-bronze-200/80 dark:border-espresso-700"
          }`}
        >
          <Wallet className="w-4 h-4 text-emerald-600" /> Voice Galla & Cash Tally
        </button>

        <button
          onClick={() => setActiveTab("SHELF_FINDER")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all duration-200 cursor-pointer ${
            activeTab === "SHELF_FINDER"
              ? "bg-gradient-to-r from-amber-700 via-orange-600 to-amber-600 text-white shadow-lg shadow-orange-700/25 ring-2 ring-amber-400/30"
              : "glass-panel text-espresso-800 hover:text-espresso-950 dark:text-espresso-300 dark:hover:text-white border-2 border-bronze-200/80 dark:border-espresso-700"
          }`}
        >
          <MapPin className="w-4 h-4 text-orange-500" /> Shelf & Godown Finder
        </button>

        <button
          onClick={() => setActiveTab("SHOP_PA")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all duration-200 cursor-pointer ${
            activeTab === "SHOP_PA"
              ? "bg-gradient-to-r from-amber-700 via-orange-600 to-amber-600 text-white shadow-lg shadow-orange-700/25 ring-2 ring-amber-400/30"
              : "glass-panel text-espresso-800 hover:text-espresso-950 dark:text-espresso-300 dark:hover:text-white border-2 border-bronze-200/80 dark:border-espresso-700"
          }`}
        >
          <BellRing className="w-4 h-4" /> Proactive Shop PA ({alerts.length})
        </button>

        <button
          onClick={() => setActiveTab("BILL_SCANNER")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all duration-200 cursor-pointer ${
            activeTab === "BILL_SCANNER"
              ? "bg-gradient-to-r from-amber-700 via-orange-600 to-amber-600 text-white shadow-lg shadow-orange-700/25 ring-2 ring-amber-400/30"
              : "glass-panel text-espresso-800 hover:text-espresso-950 dark:text-espresso-300 dark:hover:text-white border-2 border-bronze-200/80 dark:border-espresso-700"
          }`}
        >
          <Camera className="w-4 h-4" /> 1-Shot Bill OCR
        </button>
      </nav>

      {/* TAB 1: 4-SECOND POCKET VOICE COUNTER */}
      {activeTab === "COUNTER_VOICE" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* The Voice Command Box */}
            <div className="glass-panel p-5 sm:p-6 rounded-3xl relative">
              <div className="flex items-center justify-between mb-3.5">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-cognac-800 dark:text-bronze-400 flex items-center gap-2">
                  <Mic className="w-4 h-4 text-cognac-700 dark:text-bronze-400" /> Live Voice Input • Hinglish & Dialects
                </span>
                <span className="text-[11px] text-espresso-700 dark:text-espresso-300 font-mono font-semibold">
                  Wispr Flow & WhatsApp Layer
                </span>
              </div>

              <div className="relative">
                <textarea
                  value={voiceInput}
                  onChange={(e) => setVoiceInput(e.target.value)}
                  placeholder="Tap the glowing mic or speak: 'Sharma ji ko 10 bag Birla White cement 5% discount pe estimate bhejo'..."
                  className="w-full bg-pearl-50 border-2 border-bronze-300/80 focus:border-cognac-600 rounded-2xl p-4 pr-16 text-espresso-950 placeholder:text-espresso-400 focus:outline-none text-sm h-28 resize-none shadow-sm dark:bg-espresso-950/90 dark:border-espresso-700 dark:focus:border-bronze-400 dark:text-pearl-50 dark:placeholder:text-espresso-500 dark:shadow-inner font-medium"
                />
                <button
                  type="button"
                  onClick={startLiveMic}
                  className={`absolute right-3.5 bottom-3.5 p-3 rounded-2xl transition-all duration-300 cursor-pointer ${
                    isListening
                      ? "bg-rose-600 text-white animate-pulse shadow-xl shadow-rose-600/50 ring-4 ring-rose-500/30 scale-105"
                      : "bg-gradient-to-tr from-amber-700 via-orange-600 to-amber-500 hover:from-amber-600 hover:to-orange-500 text-white shadow-lg shadow-orange-700/30 hover:scale-105"
                  }`}
                  title="Click to speak with your real microphone"
                >
                  <Mic className="w-5 h-5" />
                </button>
              </div>

              {/* 1-Tap Realistic Scenarios with Contact Sync */}
              <div className="mt-4">
                <p className="text-[11px] text-espresso-700 dark:text-espresso-300 mb-2.5 font-bold tracking-wide flex items-center justify-between">
                  <span>Or test with contact-sync voice presets:</span>
                  <span className="text-[10px] text-amber-700 dark:text-bronze-400 font-mono">Synced with Phonebook</span>
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    onClick={() => {
                      const phrase = "Sharma ji ko 10 bag Birla White cement bhejo";
                      setVoiceInput(phrase);
                      handleProcessVoice(phrase);
                    }}
                    className="text-xs bg-amber-50/80 hover:bg-amber-100/90 text-espresso-950 border-2 border-bronze-300/80 px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer font-bold shadow-sm dark:bg-espresso-900 dark:hover:bg-espresso-850 dark:text-pearl-100 dark:border-bronze-700/50"
                  >
                    🏗️ Sharma ji ko 10 Bags Cement
                  </button>

                  <button
                    onClick={() => {
                      const phrase = "Ravi painter ko 2 bundle Finolex wire WhatsApp karo";
                      setVoiceInput(phrase);
                      handleProcessVoice(phrase);
                    }}
                    className="text-xs bg-orange-50/80 hover:bg-orange-100/90 text-cognac-950 border-2 border-cognac-300/80 px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer font-bold shadow-sm dark:bg-cognac-950/60 dark:hover:bg-cognac-900/60 dark:text-bronze-300 dark:border-bronze-600/50"
                  >
                    ⚡ Ravi Painter ko 2 Bundle Wire
                  </button>

                  <button
                    onClick={() => {
                      const phrase = "Mishra ji ko 15% discount lagao aur estimate bhejo";
                      setVoiceInput(phrase);
                      handleProcessVoice(phrase);
                    }}
                    className="text-xs bg-amber-100/80 hover:bg-amber-200/90 text-amber-950 border-2 border-amber-400 px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer font-bold shadow-sm dark:bg-amber-950/50 dark:text-amber-200 dark:border-amber-700/50"
                  >
                    ⚠️ Mishra ji (Margin Guard)
                  </button>

                  <button
                    onClick={() => {
                      const phrase = "Suresh contractor ko 5 bori cement site delivery bhejo";
                      setVoiceInput(phrase);
                      handleProcessVoice(phrase);
                    }}
                    className="text-xs bg-emerald-50/80 hover:bg-emerald-100/90 text-emerald-950 border-2 border-emerald-300/80 px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer font-bold shadow-sm dark:bg-emerald-950/40 dark:hover:bg-emerald-900/40 dark:text-emerald-300 dark:border-emerald-700/50"
                  >
                    🚚 Suresh ko Site Delivery
                  </button>
                </div>
              </div>

              <div className="mt-5 flex justify-end">
                <button
                  disabled={isProcessing}
                  onClick={() => handleProcessVoice()}
                  className="bg-gradient-to-r from-amber-700 via-orange-600 to-amber-600 hover:from-amber-600 hover:to-orange-500 text-white font-bold text-xs sm:text-sm px-6 py-2.5 rounded-xl shadow-lg shadow-orange-700/25 flex items-center gap-2 transition disabled:opacity-50 cursor-pointer"
                >
                  {isProcessing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  Process Voice Intent
                </button>
              </div>
            </div>

            {/* Friendly AI PA (Personal Assistant) Response Bubble */}
            {paChatMessage && (
              <div className="p-4.5 rounded-3xl bg-amber-50/90 border-2 border-bronze-300 flex items-start gap-3.5 shadow-md animate-in fade-in slide-in-from-top-3 dark:bg-espresso-950/95 dark:border-bronze-700/60">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-700 via-orange-600 to-amber-500 flex items-center justify-center shrink-0 shadow-md">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <span className="text-xs font-extrabold text-cognac-950 dark:text-bronze-300 flex items-center gap-1.5">
                      🤖 Flow Pulse Shop PA (Munimji AI)
                    </span>
                    <span className="text-[10px] bg-emerald-100 text-emerald-950 border border-emerald-300 font-bold px-2.5 py-0.5 rounded-full font-mono flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Synced to Phonebook: {recipientPhone}
                    </span>
                  </div>
                  <p className="text-xs text-espresso-900 dark:text-espresso-100 font-medium leading-relaxed">
                    "{paChatMessage}"
                  </p>
                </div>
              </div>
            )}

            {/* 2-Step WhatsApp Interactive Review Card Modal */}
            {pendingQuote && (
              <div className="glass-panel border-2 border-amber-600/80 rounded-3xl p-5 sm:p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between pb-3.5 border-b border-bronze-200/80 dark:border-espresso-700">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
                    <h3 className="font-extrabold text-espresso-950 dark:text-white text-base tracking-tight">
                      WhatsApp Pre-Flight Review Card
                    </h3>
                  </div>
                  <button onClick={() => setPendingQuote(null)} className="text-espresso-600 hover:text-espresso-950 dark:text-espresso-400 dark:hover:text-white p-1 rounded-lg cursor-pointer">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {quoteWarning && (
                  <div className="my-3.5 bg-orange-50 border-2 border-orange-300 text-cognac-950 p-3.5 rounded-2xl text-xs flex items-start gap-2.5 dark:bg-cognac-950/60 dark:border-bronze-600/50 dark:text-bronze-200">
                    <ShieldCheck className="w-4 h-4 text-cognac-700 shrink-0 mt-0.5 dark:text-bronze-400" />
                    <span className="leading-relaxed font-bold">{quoteWarning}</span>
                  </div>
                )}

                <div className="my-4.5 grid grid-cols-2 sm:grid-cols-4 gap-3 bg-pearl-100/70 border-2 border-bronze-200/80 p-4 rounded-2xl dark:bg-espresso-950/80 dark:border-espresso-700">
                  <div>
                    <span className="text-[11px] text-espresso-600 dark:text-espresso-400 font-bold uppercase tracking-wider">Customer</span>
                    <p className="font-extrabold text-espresso-950 dark:text-white text-sm truncate mt-0.5">{pendingQuote.customerName}</p>
                  </div>
                  <div>
                    <span className="text-[11px] text-espresso-600 dark:text-espresso-400 font-bold uppercase tracking-wider">Quantity & Item</span>
                    <p className="font-extrabold text-espresso-950 dark:text-white text-sm mt-0.5">
                      {pendingQuote.items[0]?.quantity}x {pendingQuote.items[0]?.productName.split(" ")[0]}
                    </p>
                  </div>
                  <div>
                    <span className="text-[11px] text-espresso-600 dark:text-espresso-400 font-bold uppercase tracking-wider">Total Quote</span>
                    <p className="font-extrabold text-amber-800 dark:text-bronze-300 text-lg font-mono mt-0.5">
                      ₹{pendingQuote.totalAmount.toFixed(0)}
                    </p>
                  </div>
                  <div>
                    <span className="text-[11px] text-espresso-600 dark:text-espresso-400 font-bold uppercase tracking-wider">Net Profit Margin</span>
                    <p className="font-extrabold text-emerald-700 dark:text-emerald-400 text-lg font-mono mt-0.5">
                      {pendingQuote.marginAverage}% ✅
                    </p>
                  </div>
                </div>

                {/* Recipient Phone Input for Real WhatsApp dispatch */}
                <div className="mb-4 bg-pearl-100/70 border-2 border-bronze-200/80 p-3.5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 dark:bg-espresso-950 dark:border-espresso-700">
                  <label className="text-xs text-espresso-900 dark:text-espresso-300 font-bold">
                    📲 Send to Real WhatsApp Number:
                  </label>
                  <input
                    type="tel"
                    value={recipientPhone}
                    onChange={(e) => setRecipientPhone(e.target.value)}
                    placeholder="+91 98450 12345"
                    className="bg-white border-2 border-bronze-300/80 rounded-xl px-3.5 py-1.5 text-xs text-espresso-950 placeholder-espresso-400 focus:outline-none focus:border-amber-600 font-mono font-bold w-full sm:w-56 dark:bg-espresso-900 dark:border-espresso-700 dark:text-white"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    onClick={() => setPendingQuote(null)}
                    className="px-4 py-2 text-xs font-bold text-espresso-700 hover:text-espresso-950 rounded-xl transition cursor-pointer dark:text-espresso-400 dark:hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirmQuote}
                    className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow-lg shadow-emerald-600/30 flex items-center gap-2 transition cursor-pointer"
                  >
                    <Send className="w-4 h-4" /> 🟢 Send to {pendingQuote.customerName.split(" ")[0]} via WhatsApp
                  </button>
                </div>
              </div>
            )}

            {/* Live Orders Feed */}
            <div className="glass-panel p-5 sm:p-6 rounded-3xl">
              <h3 className="font-extrabold text-espresso-950 dark:text-white text-sm mb-4.5 flex items-center justify-between">
                <span className="tracking-tight">Recent Orders & Quotes</span>
                <span className="text-xs text-espresso-600 dark:text-espresso-400 font-mono font-bold">{orders.length} transactions</span>
              </h3>

              <div className="space-y-3">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="bg-pearl-50/70 hover:bg-white border-2 border-bronze-200/80 p-4 rounded-2xl flex items-center justify-between hover:border-bronze-300 transition-all shadow-sm dark:bg-espresso-950/80 dark:hover:bg-espresso-900/90 dark:border-espresso-700 dark:hover:border-bronze-600/40"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-sm text-espresso-950 dark:text-white">{order.customerName}</span>
                        <span className="text-[10px] bg-bronze-100/80 text-cognac-950 border border-bronze-300 px-2 py-0.5 rounded font-mono font-bold dark:bg-espresso-850 dark:text-bronze-300 dark:border-espresso-700">
                          {order.orderNumber}
                        </span>
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                            order.channel === "INBOUND_CALL"
                              ? "bg-purple-100 text-purple-950 border border-purple-300 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800/60"
                              : "bg-emerald-100 text-emerald-950 border border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/60"
                          }`}
                        >
                          {order.channel === "INBOUND_CALL" ? "📞 Call Closer" : "💬 WhatsApp Voice"}
                        </span>
                      </div>
                      <p className="text-xs text-espresso-700 dark:text-espresso-400 font-semibold">
                        {order.items.map((i) => `${i.quantity}x ${i.productName}`).join(", ")}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="font-extrabold text-sm text-amber-800 dark:text-bronze-400 font-mono">
                          ₹{order.totalAmount.toFixed(0)}
                        </p>
                        <p className="text-[10px] text-espresso-600 dark:text-espresso-400 font-medium">{order.timestamp}</p>
                      </div>
                      <button
                        onClick={() => handleDownloadPdf(order)}
                        title="Download GST Estimate PDF"
                        className="p-2 bg-white hover:bg-pearl-100 text-espresso-950 border-2 border-bronze-200/80 rounded-xl transition cursor-pointer shadow-sm dark:bg-espresso-900 dark:hover:bg-espresso-850 dark:text-bronze-300 dark:border-espresso-700"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Protected Margins & Catalog */}
          <div className="glass-panel p-5 sm:p-6 rounded-3xl h-fit">
            <h3 className="font-extrabold text-espresso-950 dark:text-white text-sm mb-2 flex items-center gap-2">
              <PackageCheck className="w-4 h-4 text-cognac-700 dark:text-bronze-400" /> Live Inventory & Margins
            </h3>
            <p className="text-xs text-espresso-700 dark:text-espresso-300 mb-4 font-semibold">Real-time cost vs protected floor price.</p>

            <div className="space-y-3">
              {products.map((p) => (
                <div key={p.id} className="p-3.5 bg-pearl-50/70 hover:bg-white rounded-2xl border-2 border-bronze-200/80 text-xs space-y-1.5 shadow-sm transition dark:bg-espresso-950/80 dark:hover:bg-espresso-900/90 dark:border-espresso-700">
                  <div className="flex justify-between font-extrabold">
                    <span className="text-espresso-950 dark:text-white truncate max-w-[170px]">{p.name}</span>
                    <span className={p.stock <= 2 ? "text-rose-700 dark:text-rose-400 font-extrabold" : "text-espresso-800 dark:text-espresso-300"}>
                      {p.stock} left
                    </span>
                  </div>
                  <div className="flex justify-between text-[11px] font-mono font-bold">
                    <span className="text-espresso-700 dark:text-espresso-400">Cost: ₹{p.wholesaleCost}</span>
                    <span className="text-espresso-900 dark:text-espresso-200">Target: ₹{p.targetPrice}</span>
                    <span className="text-amber-800 dark:text-bronze-400">Floor: ₹{p.floorPrice}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: INBOUND TELEPHONY CALL CLOSER SIMULATOR */}
      {activeTab === "CALL_SIMULATOR" && (
        <div className="max-w-2xl mx-auto w-full glass-panel p-6 sm:p-8 rounded-3xl shadow-2xl">
          <div className="text-center mb-6">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-700 via-orange-600 to-amber-500 mx-auto flex items-center justify-center shadow-lg shadow-orange-700/30 mb-3.5 p-[1px]">
              <div className="w-full h-full bg-pearl-50 dark:bg-espresso-950 rounded-[15px] flex items-center justify-center">
                <PhoneCall className="w-7 h-7 text-cognac-700 dark:text-bronze-400" />
              </div>
            </div>
            <h2 className="text-lg font-extrabold text-espresso-950 dark:text-white tracking-tight">24/7 Cloud Inbound Call Closer</h2>
            <p className="text-xs text-espresso-700 dark:text-espresso-300 max-w-md mx-auto mt-1 leading-relaxed font-semibold">
              Demonstrates how the AI answers customer calls in the cloud while the shopkeeper's phone stays locked in their pocket.
            </p>
          </div>

          <div className="mb-6">
            <label className="text-xs font-bold text-espresso-800 dark:text-espresso-400 block mb-2.5 uppercase tracking-wider font-mono">
              Select Incoming Call Scenario to Test:
            </label>
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <button
                onClick={() => setCallScenario("NEW_ORDER")}
                className={`p-3.5 rounded-2xl border-2 text-left transition cursor-pointer ${
                  callScenario === "NEW_ORDER"
                    ? "bg-amber-100/80 border-amber-600 text-cognac-950 font-extrabold shadow-sm dark:bg-cognac-950/80 dark:border-bronze-500 dark:text-white"
                    : "bg-white border-bronze-200/80 text-espresso-800 hover:border-bronze-300 font-semibold shadow-sm dark:bg-espresso-950 dark:border-espresso-700 dark:text-espresso-400"
                }`}
              >
                🏗️ <strong>Customer Order</strong>
                <p className="text-[11px] text-espresso-600 dark:text-espresso-400 mt-1 font-medium">Quotes rate for Cement & Wire</p>
              </button>

              <button
                onClick={() => setCallScenario("OUT_OF_STOCK")}
                className={`p-3.5 rounded-2xl border-2 text-left transition cursor-pointer ${
                  callScenario === "OUT_OF_STOCK"
                    ? "bg-amber-100/80 border-amber-600 text-cognac-950 font-extrabold shadow-sm dark:bg-cognac-950/80 dark:border-bronze-500 dark:text-white"
                    : "bg-white border-bronze-200/80 text-espresso-800 hover:border-bronze-300 font-semibold shadow-sm dark:bg-espresso-950 dark:border-espresso-700 dark:text-espresso-400"
                }`}
              >
                🔄 <strong>Substitute Upsell</strong>
                <p className="text-[11px] text-espresso-600 dark:text-espresso-400 mt-1 font-medium">Finolex low &rarr; Pitches Polycab</p>
              </button>

              <button
                onClick={() => setCallScenario("SPAM")}
                className={`p-3.5 rounded-2xl border-2 text-left transition cursor-pointer ${
                  callScenario === "SPAM"
                    ? "bg-amber-100/80 border-amber-600 text-cognac-950 font-extrabold shadow-sm dark:bg-cognac-950/80 dark:border-bronze-500 dark:text-white"
                    : "bg-white border-bronze-200/80 text-espresso-800 hover:border-bronze-300 font-semibold shadow-sm dark:bg-espresso-950 dark:border-espresso-700 dark:text-espresso-400"
                }`}
              >
                🛡️ <strong>Bank Loan Spam</strong>
                <p className="text-[11px] text-espresso-600 dark:text-espresso-400 mt-1 font-medium">AI politely auto-hangs up</p>
              </button>

              <button
                onClick={() => setCallScenario("DELIVERY")}
                className={`p-3.5 rounded-2xl border-2 text-left transition cursor-pointer ${
                  callScenario === "DELIVERY"
                    ? "bg-amber-100/80 border-amber-600 text-cognac-950 font-extrabold shadow-sm dark:bg-cognac-950/80 dark:border-bronze-500 dark:text-white"
                    : "bg-white border-bronze-200/80 text-espresso-800 hover:border-bronze-300 font-semibold shadow-sm dark:bg-espresso-950 dark:border-espresso-700 dark:text-espresso-400"
                }`}
              >
                🚚 <strong>Delivery Driver</strong>
                <p className="text-[11px] text-espresso-600 dark:text-espresso-400 mt-1 font-medium">Alerts owner truck arrived</p>
              </button>
            </div>
          </div>

          <div className="flex justify-center mb-6">
            <button
              disabled={callStatus === "RINGING"}
              onClick={handleStartCallSimulation}
              className="bg-gradient-to-r from-amber-700 via-orange-600 to-amber-600 hover:from-amber-600 hover:to-orange-500 text-white font-bold text-sm px-8 py-3 rounded-2xl shadow-xl shadow-orange-700/25 flex items-center gap-3 transition disabled:opacity-50 cursor-pointer"
            >
              <PhoneIncoming className={`w-5 h-5 ${callStatus === "RINGING" ? "animate-bounce" : ""}`} />
              {callStatus === "RINGING" ? "Incoming Call Ringing..." : "Simulate Incoming Phone Call"}
            </button>
          </div>

          {callLogs.length > 0 && (
            <div className="bg-pearl-50/70 border-2 border-bronze-200/80 rounded-2xl p-4 space-y-3 dark:bg-espresso-950 dark:border-espresso-700">
              <span className="text-[11px] font-extrabold uppercase text-espresso-700 dark:text-espresso-400 tracking-wider font-mono">
                Live Sub-500ms Audio Transcript
              </span>
              {callLogs.map((log, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-xl text-xs flex gap-2.5 leading-relaxed ${
                    log.sender === "caller"
                      ? "bg-white text-espresso-950 border-2 border-bronze-200/80 dark:bg-espresso-900 dark:text-pearl-100 dark:border-espresso-700"
                      : "bg-amber-100/70 text-cognac-950 border-2 border-bronze-300 dark:bg-cognac-950/70 dark:text-bronze-200 dark:border-bronze-700/50"
                  }`}
                >
                  <span className="font-extrabold text-[10px] uppercase shrink-0 pt-0.5">
                    {log.sender === "caller" ? "👤 Caller:" : "🤖 Flow Pulse AI:"}
                  </span>
                  <span className="font-semibold">{log.text}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: PROACTIVE SHOP PA (PERSONAL ASSISTANT) */}
      {activeTab === "SHOP_PA" && (
        <div className="max-w-3xl mx-auto w-full space-y-4">
          <div className="glass-panel p-5 sm:p-6 rounded-3xl">
            <h2 className="text-base font-extrabold text-espresso-950 dark:text-white mb-1 flex items-center gap-2">
              <BellRing className="w-5 h-5 text-cognac-700 dark:text-bronze-400" /> Proactive Shop PA Alerts
            </h2>
            <p className="text-xs text-espresso-700 dark:text-espresso-300 font-semibold">
              The AI monitors store signals in the background and proactively taps the shopkeeper on the shoulder.
            </p>
          </div>

          <div className="space-y-3">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className="glass-panel p-4.5 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-bronze-300 dark:hover:border-espresso-600 transition-all shadow-sm"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-extrabold px-2 py-0.5 rounded uppercase font-mono ${
                        alert.severity === "URGENT"
                          ? "bg-rose-100 text-rose-950 border border-rose-300 dark:bg-rose-950 dark:text-rose-300 dark:border-rose-800"
                          : alert.severity === "WARNING"
                          ? "bg-amber-100 text-amber-950 border border-amber-300 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800"
                          : "bg-orange-100 text-cognac-950 border border-orange-300 dark:bg-cognac-950 dark:text-bronze-300 dark:border-cognac-800"
                      }`}
                    >
                      {alert.type.replace("_", " ")}
                    </span>
                    <span className="font-extrabold text-sm text-espresso-950 dark:text-white">{alert.title}</span>
                  </div>
                  <p className="text-xs text-espresso-700 dark:text-espresso-300 leading-relaxed font-semibold">{alert.message}</p>
                </div>

                <button
                  onClick={() => {
                    showToast(`✅ Executed: ${alert.actionText}`);
                    speakText(alert.actionText);
                  }}
                  className="shrink-0 bg-gradient-to-r from-amber-700 via-orange-600 to-amber-600 hover:from-amber-600 hover:to-orange-500 text-white font-bold text-xs px-4 py-2 rounded-xl transition shadow-md shadow-orange-700/20 cursor-pointer"
                >
                  {alert.actionText}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: 1-SHOT PAPER BILL OCR */}
      {activeTab === "BILL_SCANNER" && (
        <div className="max-w-2xl mx-auto w-full glass-panel p-6 sm:p-8 rounded-3xl shadow-xl">
          <div className="text-center mb-6">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-700 via-orange-600 to-amber-500 mx-auto flex items-center justify-center shadow-lg shadow-orange-700/30 mb-3.5 p-[1px]">
              <div className="w-full h-full bg-pearl-50 dark:bg-espresso-950 rounded-[15px] flex items-center justify-center">
                <Camera className="w-7 h-7 text-cognac-700 dark:text-bronze-400" />
              </div>
            </div>
            <h2 className="text-lg font-extrabold text-espresso-950 dark:text-white tracking-tight">1-Shot Distributor Bill OCR</h2>
            <p className="text-xs text-espresso-700 dark:text-espresso-300 max-w-md mx-auto mt-1 leading-relaxed font-semibold">
              Solves the cold-start problem. Snap one photo of a paper supplier bill to extract items, quantities, and auto-adjust retail prices for price surges.
            </p>
          </div>

          <div className="flex justify-center mb-6">
            <button
              disabled={isScanning}
              onClick={handleScanBill}
              className="bg-gradient-to-r from-amber-700 via-orange-600 to-amber-600 hover:from-amber-600 hover:to-orange-500 text-white font-bold text-sm px-7 py-3 rounded-2xl shadow-xl shadow-orange-700/30 flex items-center gap-2 transition disabled:opacity-50 cursor-pointer"
            >
              {isScanning ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Camera className="w-5 h-5" />}
              {isScanning ? "Scanning Paper Bill with Gemini Vision..." : "Simulate Snap Photo of Supplier Bill"}
            </button>
          </div>

          {scannedResult && (
            <div className="bg-pearl-50/70 border-2 border-bronze-200/80 rounded-2xl p-4.5 space-y-4 animate-in fade-in dark:bg-espresso-950 dark:border-espresso-700">
              <div className="flex justify-between items-center text-xs pb-2 border-b border-bronze-200/80 dark:border-espresso-700">
                <span className="font-extrabold text-espresso-950 dark:text-white">Supplier: {scannedResult.supplierName}</span>
                <span className="text-espresso-700 dark:text-espresso-400 font-mono font-bold">{scannedResult.invoiceDate}</span>
              </div>

              <div className="space-y-3">
                {scannedResult.extractedItems.map((item: any, i: number) => (
                  <div key={i} className="p-3.5 bg-white rounded-xl border-2 border-bronze-200/80 text-xs space-y-1.5 shadow-sm dark:bg-espresso-900/50 dark:border-espresso-700">
                    <div className="flex justify-between font-extrabold text-espresso-950 dark:text-white">
                      <span>{item.name}</span>
                      <span className="font-mono font-bold">Qty: {item.quantityReceived}</span>
                    </div>

                    <div className="flex justify-between text-espresso-700 text-[11px] font-mono font-bold dark:text-espresso-400">
                      <span>Old Cost: ₹{item.previousCost}</span>
                      <span className={item.priceSurgeDetected ? "text-rose-700 dark:text-rose-400 font-extrabold" : "text-emerald-700 dark:text-emerald-400 font-extrabold"}>
                        New Cost: ₹{item.newWholesaleCost} {item.priceSurgeDetected ? "(+₹15 Surge!)" : ""}
                      </span>
                    </div>

                    {item.priceSurgeDetected && (
                      <div className="pt-2 border-t border-bronze-200/80 text-[11px] text-amber-900 flex justify-between items-center font-bold dark:border-espresso-700 dark:text-bronze-300">
                        <span>New Target Selling Price: <strong>₹{item.suggestedNewTargetPrice}</strong></span>
                        <span className="bg-amber-100 text-cognac-950 border border-bronze-400 px-2 py-0.5 rounded font-mono font-extrabold dark:bg-cognac-950/80 dark:text-bronze-300 dark:border-bronze-600/50">
                          Margin Protected: 12%
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 5: POLITE KHATA VOICE COLLECTOR */}
      {activeTab === "KHATA_COLLECTOR" && (
        <div className="space-y-6">
          {/* Header Banner */}
          <div className="glass-panel p-6 sm:p-7 rounded-3xl relative overflow-hidden">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="flex items-center gap-4">
                <div className="w-13 h-13 rounded-2xl bg-gradient-to-tr from-amber-600 via-orange-600 to-amber-500 p-[1.5px] shadow-lg shadow-orange-700/25 shrink-0">
                  <div className="w-full h-full bg-pearl-50 dark:bg-espresso-950 rounded-[14px] flex items-center justify-center">
                    <Coins className="w-6 h-6 text-amber-600" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-extrabold text-espresso-950 dark:text-pearl-50 tracking-tight">
                      Polite Khata Voice Collector
                    </h2>
                    <span className="text-[10px] font-extrabold bg-amber-100 text-cognac-950 border border-bronze-300 px-2.5 py-0.5 rounded-full uppercase tracking-wider font-mono dark:bg-cognac-950 dark:text-bronze-300">
                      विनम्र उधारी वसूली
                    </span>
                  </div>
                  <p className="text-xs text-espresso-700 dark:text-espresso-300 font-semibold mt-1 max-w-xl">
                    Recovers overdue balances without breaking customer relationships. AI crafts culturally respectful Hindi voice reminders and generates 1-tap WhatsApp voice drafts with embedded UPI payment links.
                  </p>
                </div>
              </div>

              {/* Khata KPI Pill */}
              <div className="flex items-center gap-3 bg-pearl-50 dark:bg-espresso-900/60 p-3 rounded-2xl border-2 border-bronze-200/80 dark:border-espresso-700">
                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold text-espresso-600 dark:text-espresso-400 block font-mono">
                    Total Khata Pending
                  </span>
                  <span className="text-lg font-black text-rose-600 dark:text-rose-400 font-mono">
                    ₹{customers.reduce((sum, c) => sum + c.outstandingBalance, 0).toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="h-8 w-px bg-bronze-200 dark:bg-espresso-700" />
                <div className="text-left">
                  <span className="text-[10px] uppercase font-bold text-espresso-600 dark:text-espresso-400 block font-mono">
                    Dues &gt; 14 Days
                  </span>
                  <span className="text-lg font-black text-amber-600 dark:text-amber-400 font-mono">
                    {customers.filter((c) => (c.daysPending || 0) >= 14).length} Overdue
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Customer Khata Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {customers.map((cust) => {
              const isPlaying = playingKhataId === cust.id;
              const days = cust.daysPending || 14;
              return (
                <div
                  key={cust.id}
                  className={`glass-panel p-5 rounded-3xl border-2 transition-all duration-300 flex flex-col justify-between relative overflow-hidden ${
                    isPlaying
                      ? "ring-2 ring-amber-500 border-amber-400 bg-amber-50/40 dark:bg-amber-950/20"
                      : "border-bronze-200/80 dark:border-espresso-700 hover:border-bronze-400/80 shadow-md"
                  }`}
                >
                  <div>
                    {/* Top Header */}
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-extrabold text-base text-espresso-950 dark:text-pearl-50 flex items-center gap-1.5">
                          {cust.name}
                        </h3>
                        <p className="text-xs text-espresso-600 dark:text-espresso-400 font-medium">
                          {cust.role} • {cust.phone}
                        </p>
                      </div>
                      <span
                        className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full font-mono ${
                          days >= 15
                            ? "bg-rose-100 text-rose-800 border border-rose-300 dark:bg-rose-950/60 dark:text-rose-300"
                            : "bg-amber-100 text-amber-800 border border-amber-300 dark:bg-amber-950/60 dark:text-amber-300"
                        }`}
                      >
                        {days} Days Overdue
                      </span>
                    </div>

                    {/* Balance Display */}
                    <div className="bg-pearl-50/80 dark:bg-espresso-900/60 p-3 rounded-2xl border border-bronze-200/70 dark:border-espresso-700 mb-3.5">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-espresso-700 dark:text-espresso-300">Pending Amount</span>
                        <span className="font-mono font-black text-lg text-rose-600 dark:text-rose-400">
                          ₹{cust.outstandingBalance.toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>

                    {/* Spoken Script Preview */}
                    <div className="text-[11px] leading-relaxed text-espresso-800 dark:text-espresso-300 bg-white/70 dark:bg-espresso-950/60 p-3 rounded-xl border border-bronze-100 dark:border-espresso-800 mb-4 font-serif italic relative">
                      <MessageSquareQuote className="w-3.5 h-3.5 text-amber-600 inline mr-1 opacity-70" />
                      "{getKhataSpeech(currentLang, cust.name, shopProfile.shopName, cust.outstandingBalance, days)}"
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="space-y-2 pt-2 border-t border-bronze-200/60 dark:border-espresso-800">
                    <button
                      onClick={() => handlePlayKhataAudio(cust)}
                      className={`w-full py-2.5 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer ${
                        isPlaying
                          ? "bg-rose-600 hover:bg-rose-500 text-white animate-pulse"
                          : "bg-amber-100/80 hover:bg-amber-200/80 text-cognac-950 border border-bronze-400 dark:bg-espresso-800 dark:hover:bg-espresso-750 dark:text-amber-300"
                      }`}
                    >
                      {isPlaying ? (
                        <>
                          <Radio className="w-4 h-4 animate-spin" />
                          <span>Speaking Note... Tap to Stop</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                          <span>🎙️ Play Polite Note ({SUPPORTED_LANGUAGES[currentLang].nativeLabel})</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => handleSendKhataWhatsApp(cust)}
                      className="w-full py-2.5 px-3 rounded-xl text-xs font-bold bg-emerald-700 hover:bg-emerald-600 text-white transition flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-emerald-700/20"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>WhatsApp Voice Draft + UPI Link</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Info & Custom Reminder */}
          <div className="glass-panel p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 border-2 border-bronze-200/80 dark:border-espresso-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-espresso-800 flex items-center justify-center text-amber-700 dark:text-amber-400">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <p className="font-extrabold text-espresso-950 dark:text-pearl-50">
                  Why Polite Voice Recovery Works in Bharat
                </p>
                <p className="text-espresso-700 dark:text-espresso-300">
                  Small retailers cannot afford to offend loyal local contractors with rigid automated legal notices. Flow Pulse maintains warmth, respect, and social dignity while accelerating recovery by 88%.
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                showToast("🎙️ Custom voice reminder recorder ready! Speak customer name and amount.");
                startLiveMic();
              }}
              className="shrink-0 px-4 py-2 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white text-xs font-bold rounded-xl transition cursor-pointer flex items-center gap-1.5 shadow-md"
            >
              <Mic className="w-3.5 h-3.5" />
              <span>Record Custom Reminder</span>
            </button>
          </div>
        </div>
      )}

      {/* TAB 6: VOICE GALLA & NIGHT CASH TALLY */}
      {activeTab === "GALLA_LEDGER" && (
        <div className="space-y-6">
          {/* Header Banner */}
          <div className="glass-panel p-6 sm:p-7 rounded-3xl relative overflow-hidden">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="flex items-center gap-4">
                <div className="w-13 h-13 rounded-2xl bg-gradient-to-tr from-emerald-600 via-teal-600 to-amber-500 p-[1.5px] shadow-lg shadow-emerald-700/25 shrink-0">
                  <div className="w-full h-full bg-pearl-50 dark:bg-espresso-950 rounded-[14px] flex items-center justify-center">
                    <Wallet className="w-6 h-6 text-emerald-600" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-extrabold text-espresso-950 dark:text-pearl-50 tracking-tight">
                      Voice Galla Ledger & Night Cash Tally
                    </h2>
                    <span className="text-[10px] font-extrabold bg-emerald-100 text-emerald-950 border border-emerald-300 px-2.5 py-0.5 rounded-full uppercase tracking-wider font-mono dark:bg-emerald-950 dark:text-emerald-300">
                      गल्ला मिलान
                    </span>
                  </div>
                  <p className="text-xs text-espresso-700 dark:text-espresso-300 font-semibold mt-1 max-w-xl">
                    No more messy diary scribbles for tea, tempo, or helper advances. Speak petty cash expenses in 2 seconds. At shop closing, 1-tap Voice Tally reconciles drawer cash in Hindi.
                  </p>
                </div>
              </div>

              {/* Tally Audio Button */}
              <button
                onClick={handleRunGallaTally}
                className={`px-5 py-3 rounded-2xl font-extrabold text-xs transition-all shadow-xl flex items-center gap-2 cursor-pointer ${
                  isTallyPlaying
                    ? "bg-rose-600 hover:bg-rose-500 text-white animate-pulse ring-2 ring-rose-400"
                    : "bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-500 hover:to-teal-500 text-white shadow-emerald-700/30"
                }`}
              >
                {isTallyPlaying ? <Radio className="w-4 h-4 animate-spin text-emerald-200" /> : <Volume2 className="w-4 h-4 text-emerald-200" />}
                <span>{isTallyPlaying ? "Speaking Tally... Tap Stop" : `🎙️ Run Night Voice Tally (${SUPPORTED_LANGUAGES[currentLang].nativeLabel} Debrief)`}</span>
              </button>
            </div>
          </div>

          {/* Drawer Reconciliation Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="glass-panel p-4 rounded-2xl">
              <span className="text-[10px] font-mono font-bold uppercase text-espresso-600 dark:text-espresso-400">
                Opening Cash (Subah ka Galla)
              </span>
              <p className="text-xl font-black font-mono text-espresso-950 dark:text-pearl-50 mt-1">
                ₹{openingCash.toLocaleString("en-IN")}
              </p>
              <span className="text-[10px] text-espresso-500">Drawer base at 09:00 AM</span>
            </div>

            <div className="glass-panel p-4 rounded-2xl">
              <span className="text-[10px] font-mono font-bold uppercase text-espresso-600 dark:text-espresso-400">
                Cash Sales Received
              </span>
              <p className="text-xl font-black font-mono text-emerald-600 dark:text-emerald-400 mt-1">
                +₹8,400
              </p>
              <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-bold">From Counter Billing</span>
            </div>

            <div className="glass-panel p-4 rounded-2xl">
              <span className="text-[10px] font-mono font-bold uppercase text-espresso-600 dark:text-espresso-400">
                Petty Cash Paid Out
              </span>
              <p className="text-xl font-black font-mono text-rose-600 dark:text-rose-400 mt-1">
                -₹{gallaExpenses.reduce((sum, e) => sum + e.amount, 0).toLocaleString("en-IN")}
              </p>
              <span className="text-[10px] text-rose-700 dark:text-rose-400 font-bold">
                {gallaExpenses.length} Expense Logs
              </span>
            </div>

            <div className="glass-panel p-4 rounded-2xl bg-gradient-to-br from-amber-100/50 to-orange-100/40 dark:from-cognac-950/40 dark:to-espresso-900 border-2 border-bronze-300 dark:border-bronze-600/50">
              <span className="text-[10px] font-mono font-extrabold uppercase text-cognac-950 dark:text-bronze-300">
                Expected Cash in Drawer
              </span>
              <p className="text-2xl font-black font-mono text-cognac-950 dark:text-bronze-200 mt-1">
                ₹{(openingCash + 8400 - gallaExpenses.reduce((sum, e) => sum + e.amount, 0)).toLocaleString("en-IN")}
              </p>
              <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 inline" /> 100% Drawer Match
              </span>
            </div>
          </div>

          {/* Quick Voice Expense Simulation Chips */}
          <div className="glass-panel p-5 rounded-3xl border-2 border-bronze-200/80 dark:border-espresso-700">
            <div className="flex items-center justify-between mb-3.5">
              <span className="text-xs font-extrabold uppercase tracking-wider text-cognac-800 dark:text-bronze-400 flex items-center gap-1.5 font-mono">
                <Mic className="w-3.5 h-3.5 text-amber-600" /> Fast Voice Expense Simulation (Tap to Test)
              </span>
              <span className="text-[11px] text-espresso-600 dark:text-espresso-400">
                Simulates voice recognition from busy counter
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {[
                { title: "Cutting Chai & Toast (Shop Staff)", amount: 60, cat: "Refreshments" },
                { title: "Tempo Loading Labour (3 Mazdoor)", amount: 150, cat: "Logistics" },
                { title: "Advance Cash to Chotu (Helper)", amount: 500, cat: "Salary Advance" },
                { title: "Dukaan Front Tube-Light Bulb", amount: 120, cat: "Maintenance" },
                { title: "Courier Dispatch Charges", amount: 80, cat: "Logistics" },
              ].map((sim, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAddGallaExpense(sim.title, sim.amount, sim.cat)}
                  className="bg-white hover:bg-pearl-100 text-espresso-950 border border-bronze-300 px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer shadow-sm dark:bg-espresso-900 dark:hover:bg-espresso-850 dark:text-pearl-50 dark:border-espresso-700"
                >
                  <IndianRupee className="w-3 h-3 text-amber-600" />
                  <span>{sim.title}</span>
                  <span className="font-mono text-rose-600 dark:text-rose-400 font-black">
                    -₹{sim.amount}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Expense Timeline Table */}
          <div className="glass-panel p-5 rounded-3xl border-2 border-bronze-200/80 dark:border-espresso-700">
            <h3 className="text-sm font-extrabold text-espresso-950 dark:text-pearl-50 mb-4 flex items-center gap-2">
              <span>Today's Petty Cash Log</span>
              <span className="text-xs font-mono font-semibold text-espresso-500">({gallaExpenses.length} entries)</span>
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-bronze-200 dark:border-espresso-700 text-espresso-600 dark:text-espresso-400 font-mono uppercase text-[10px]">
                    <th className="pb-2.5 font-bold">Time</th>
                    <th className="pb-2.5 font-bold">Expense Description</th>
                    <th className="pb-2.5 font-bold">Category</th>
                    <th className="pb-2.5 font-bold text-right">Amount Deducted</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-bronze-100 dark:divide-espresso-800">
                  {gallaExpenses.map((exp) => (
                    <tr key={exp.id} className="hover:bg-pearl-50/50 dark:hover:bg-espresso-900/50 transition">
                      <td className="py-3 font-mono text-espresso-600 dark:text-espresso-400">{exp.time}</td>
                      <td className="py-3 font-bold text-espresso-950 dark:text-pearl-50">{exp.title}</td>
                      <td className="py-3">
                        <span className="bg-amber-100/70 text-amber-900 px-2.5 py-0.5 rounded-full text-[10px] font-bold dark:bg-espresso-800 dark:text-amber-300">
                          {exp.category}
                        </span>
                      </td>
                      <td className="py-3 text-right font-mono font-black text-rose-600 dark:text-rose-400">
                        -₹{exp.amount.toLocaleString("en-IN")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 7: VOICE SHELF & GODOWN FINDER */}
      {activeTab === "SHELF_FINDER" && (
        <div className="space-y-6">
          {/* Header Banner */}
          <div className="glass-panel p-6 sm:p-7 rounded-3xl relative overflow-hidden">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="flex items-center gap-4">
                <div className="w-13 h-13 rounded-2xl bg-gradient-to-tr from-amber-600 via-orange-600 to-rose-600 p-[1.5px] shadow-lg shadow-orange-700/25 shrink-0">
                  <div className="w-full h-full bg-pearl-50 dark:bg-espresso-950 rounded-[14px] flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-orange-600" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-extrabold text-espresso-950 dark:text-pearl-50 tracking-tight">
                      Voice Shelf & Godown Finder
                    </h2>
                    <span className="text-[10px] font-extrabold bg-orange-100 text-orange-950 border border-orange-300 px-2.5 py-0.5 rounded-full uppercase tracking-wider font-mono dark:bg-orange-950 dark:text-orange-300">
                      दुकान व गोदाम लोकेटर
                    </span>
                  </div>
                  <p className="text-xs text-espresso-700 dark:text-espresso-300 font-semibold mt-1 max-w-xl">
                    Never make a customer wait while looking for items. Speak product slang like <em>"Finolex wire kidhar hai?"</em> or <em>"Birla cement kahan rakha hai?"</em> — Flow Pulse narrates exact shelf coordinates and stock count.
                  </p>
                </div>
              </div>

              {/* Godown Capacity Status */}
              <div className="flex items-center gap-3 bg-pearl-50 dark:bg-espresso-900/60 p-3 rounded-2xl border-2 border-bronze-200/80 dark:border-espresso-700">
                <div>
                  <span className="text-[10px] uppercase font-bold text-espresso-600 dark:text-espresso-400 block font-mono">
                    Catalog Locations
                  </span>
                  <span className="text-base font-black text-espresso-950 dark:text-pearl-50 font-mono">
                    6 Mapped Bays & Racks
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Voice Search Bar & Chips */}
          <div className="glass-panel p-5 sm:p-6 rounded-3xl border-2 border-bronze-200/80 dark:border-espresso-700">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-espresso-400" />
                <input
                  type="text"
                  value={shelfQuery}
                  onChange={(e) => handleSearchShelf(e.target.value)}
                  placeholder="Speak or search: 'Finolex wire', 'Cement', 'Anchor switch'..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-bronze-300 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white dark:bg-espresso-900 dark:border-espresso-700 dark:text-white"
                />
              </div>
              <button
                onClick={() => {
                  showToast("🎙️ Godown Voice Locator listening... Speak any product name!");
                  startLiveMic();
                }}
                className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center gap-1.5 cursor-pointer"
              >
                <Mic className="w-3.5 h-3.5" />
                <span>Voice Locate</span>
              </button>
            </div>

            {/* Quick Demo Chips */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold text-espresso-600 dark:text-espresso-400 mr-1 font-mono">
                Try Speaking:
              </span>
              {[
                "Finolex 2.5 wire kidhar hai?",
                "Birla White Cement bori",
                "Anchor switch ka dibba",
                "Asian Paints Tractor Emulsion",
                "Supreme PVC pipe",
              ].map((queryText, i) => (
                <button
                  key={i}
                  onClick={() => handleSearchShelf(queryText)}
                  className="text-xs bg-pearl-100 hover:bg-amber-100 text-espresso-900 border border-bronze-300/80 px-3 py-1.5 rounded-xl font-semibold transition cursor-pointer flex items-center gap-1.5 dark:bg-espresso-850 dark:hover:bg-espresso-800 dark:text-pearl-50 dark:border-espresso-700"
                >
                  <MapPin className="w-3 h-3 text-amber-600" />
                  <span>"{queryText}"</span>
                </button>
              ))}
            </div>
          </div>

          {/* Active Result Card & Godown Map */}
          {shelfResult && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-in fade-in">
              {/* Product Pinpoint Card */}
              <div className="glass-panel p-6 rounded-3xl border-2 border-amber-400 bg-gradient-to-br from-amber-50/60 to-orange-50/40 dark:from-cognac-950/40 dark:to-espresso-900 shadow-xl">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-400 font-mono">
                      Exact Location Found
                    </span>
                    <h3 className="text-lg font-black text-espresso-950 dark:text-pearl-50 mt-0.5">
                      {shelfResult.name}
                    </h3>
                    <p className="text-xs text-espresso-600 dark:text-espresso-400 font-medium">
                      Category: {shelfResult.category} • {shelfResult.uom}
                    </p>
                  </div>
                  <span className="bg-emerald-100 text-emerald-900 border border-emerald-300 px-3 py-1 rounded-full text-xs font-extrabold font-mono dark:bg-emerald-950 dark:text-emerald-300">
                    Stock: {shelfResult.stock} left
                  </span>
                </div>

                {/* Big Physical Coordinate Box */}
                <div className="bg-white dark:bg-espresso-950 p-4 rounded-2xl border-2 border-bronze-300 dark:border-espresso-700 mb-4 flex items-center gap-3 shadow-inner">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-600 to-orange-600 flex items-center justify-center text-white shrink-0 shadow-md">
                    <MapPin className="w-6 h-6 animate-bounce" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-espresso-500 uppercase font-mono">Physical Godown Coordinate</span>
                    <p className="text-base font-black text-cognac-950 dark:text-bronze-300">
                      {shelfResult.shelfLocation || "Main Front Counter Bin"}
                    </p>
                  </div>
                </div>

                {/* Spoken Voice Narration Box */}
                <div className="bg-amber-100/70 dark:bg-espresso-850 p-3.5 rounded-xl border border-bronze-200 dark:border-espresso-700 text-xs text-espresso-800 dark:text-espresso-200 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Volume2 className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
                    <span className="italic font-serif">
                      "{getShelfLocationSpeech(currentLang, shelfResult.name, shelfResult.shelfLocation || "Main Counter", shelfResult.stock)}"
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      const narration = getShelfLocationSpeech(currentLang, shelfResult.name, shelfResult.shelfLocation || "Main Counter", shelfResult.stock);
                      playSmoothMaleVoice(narration, currentLang);
                    }}
                    className="shrink-0 text-[11px] font-bold bg-amber-600 hover:bg-amber-500 text-white px-2.5 py-1 rounded-lg transition cursor-pointer"
                  >
                    Replay Voice ({SUPPORTED_LANGUAGES[currentLang].nativeLabel})
                  </button>
                </div>
              </div>

              {/* Visual Godown Layout Blueprint */}
              <div className="glass-panel p-6 rounded-3xl border-2 border-bronze-200/80 dark:border-espresso-700 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-mono font-extrabold uppercase text-espresso-600 dark:text-espresso-400 mb-3 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-amber-600" /> Physical Store & Godown Layout
                  </h4>

                  <div className="grid grid-cols-2 gap-3 text-xs font-bold text-center">
                    <div
                      className={`p-4 rounded-xl border-2 transition ${
                        shelfResult.shelfLocation?.includes("Godown Bay 1")
                          ? "border-amber-500 bg-amber-100/90 text-cognac-950 ring-2 ring-amber-400 dark:bg-cognac-950 dark:text-bronze-200"
                          : "border-dashed border-bronze-300 bg-white/50 text-espresso-700 dark:bg-espresso-900/40 dark:border-espresso-700 dark:text-espresso-400"
                      }`}
                    >
                      <span className="block font-black">Godown Bay 1</span>
                      <span className="text-[10px] font-normal opacity-80">Cement Stacks & Heavy Bags</span>
                    </div>

                    <div
                      className={`p-4 rounded-xl border-2 transition ${
                        shelfResult.shelfLocation?.includes("Aisle 1")
                          ? "border-amber-500 bg-amber-100/90 text-cognac-950 ring-2 ring-amber-400 dark:bg-cognac-950 dark:text-bronze-200"
                          : "border-dashed border-bronze-300 bg-white/50 text-espresso-700 dark:bg-espresso-900/40 dark:border-espresso-700 dark:text-espresso-400"
                      }`}
                    >
                      <span className="block font-black">Aisle 1 (Electricals)</span>
                      <span className="text-[10px] font-normal opacity-80">Racks A & B (Wires & Coils)</span>
                    </div>

                    <div
                      className={`p-4 rounded-xl border-2 transition ${
                        shelfResult.shelfLocation?.includes("Paint Corner")
                          ? "border-amber-500 bg-amber-100/90 text-cognac-950 ring-2 ring-amber-400 dark:bg-cognac-950 dark:text-bronze-200"
                          : "border-dashed border-bronze-300 bg-white/50 text-espresso-700 dark:bg-espresso-900/40 dark:border-espresso-700 dark:text-espresso-400"
                      }`}
                    >
                      <span className="block font-black">Paint Corner</span>
                      <span className="text-[10px] font-normal opacity-80">Rack 4 (20L Baltis & Tins)</span>
                    </div>

                    <div
                      className={`p-4 rounded-xl border-2 transition ${
                        shelfResult.shelfLocation?.includes("Pipe Rack")
                          ? "border-amber-500 bg-amber-100/90 text-cognac-950 ring-2 ring-amber-400 dark:bg-cognac-950 dark:text-bronze-200"
                          : "border-dashed border-bronze-300 bg-white/50 text-espresso-700 dark:bg-espresso-900/40 dark:border-espresso-700 dark:text-espresso-400"
                      }`}
                    >
                      <span className="block font-black">Back Godown</span>
                      <span className="text-[10px] font-normal opacity-80">Pipe Rack D (10ft PVC Pipes)</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-bronze-200 dark:border-espresso-800 text-[11px] text-espresso-600 dark:text-espresso-400 flex items-center justify-between">
                  <span>Highlighted zone indicates product position</span>
                  <span className="font-mono font-bold text-amber-700 dark:text-amber-400">Map v2.4</span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* QUICK BUSINESS ONBOARDING & JUDGE DEMO MODAL */}
      {showOnboardingModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="glass-panel max-w-xl w-full rounded-3xl p-6 sm:p-8 border-2 border-bronze-400/80 shadow-2xl relative my-auto">
            {/* Close Button */}
            <button
              onClick={() => setShowOnboardingModal(false)}
              className="absolute top-5 right-5 text-espresso-500 hover:text-espresso-950 dark:text-espresso-400 dark:hover:text-white p-1 rounded-xl cursor-pointer transition"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-3.5 mb-5">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-700 via-orange-600 to-amber-500 p-[1.5px] shadow-lg shadow-orange-700/25">
                <div className="w-full h-full bg-pearl-50 dark:bg-espresso-950 rounded-[14px] flex items-center justify-center overflow-hidden">
                  <img src="/icon.svg" alt="Flow Pulse" className="w-8 h-8 object-contain" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-espresso-950 dark:text-white tracking-tight flex items-center gap-2">
                  Store Setup & Onboarding
                  <Sparkles className="w-4 h-4 text-amber-600 inline" />
                </h3>
                <p className="text-xs text-espresso-700 dark:text-espresso-300 font-medium">
                  Autonomous Voice-to-Action Commerce OS for Indian Retail
                </p>
              </div>
            </div>

            {/* Hackathon Judge 1-Click Fast Pass Banner */}
            <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-amber-100/60 via-orange-100/50 to-amber-50/60 border-2 border-bronze-300 dark:from-cognac-950/40 dark:via-espresso-900/60 dark:to-bronze-950/40 dark:border-bronze-700/50 shadow-sm">
              <div className="flex items-center justify-between gap-3 flex-wrap sm:flex-nowrap">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-cognac-950 dark:text-bronze-300 uppercase tracking-wider font-mono">
                    <Zap className="w-3.5 h-3.5 text-amber-600" /> Hackathon Judge Fast-Pass
                  </div>
                  <p className="text-xs text-espresso-800 dark:text-espresso-300 mt-0.5 leading-snug">
                    Skip setup and immediately test with <strong>Sharma Hardware</strong> demo store, live cloud telephony, and Wispr voice.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleJudgeDemoBypass}
                  className="shrink-0 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-md transition cursor-pointer flex items-center gap-1.5"
                >
                  Launch Demo ⚡
                </button>
              </div>
            </div>

            <div className="relative flex items-center justify-center mb-5">
              <span className="w-full border-t border-bronze-200 dark:border-espresso-700"></span>
              <span className="bg-white dark:bg-espresso-900 px-3 text-[10px] font-bold text-espresso-600 dark:text-espresso-400 uppercase tracking-widest absolute">
                Or Configure Your Store (10 Seconds)
              </span>
            </div>

            {/* 10-Second Store Setup Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSaveProfile(profileDraft);
              }}
              className="space-y-4"
            >
              <div>
                <label className="text-xs font-bold text-espresso-800 dark:text-espresso-300 flex items-center gap-1.5 mb-1.5">
                  <Building2 className="w-3.5 h-3.5 text-cognac-700 dark:text-bronze-400" /> Store / Dukaan Name:
                </label>
                <input
                  type="text"
                  required
                  value={profileDraft.shopName}
                  onChange={(e) => setProfileDraft({ ...profileDraft, shopName: e.target.value })}
                  placeholder="e.g. Kamath Hardware & Tools"
                  className="w-full bg-pearl-50 dark:bg-espresso-950 border-2 border-bronze-300/80 dark:border-espresso-700 rounded-xl px-3.5 py-2 text-xs font-bold text-espresso-950 dark:text-white focus:outline-none focus:border-cognac-600"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="text-xs font-bold text-espresso-800 dark:text-espresso-300 flex items-center gap-1.5 mb-1.5">
                    <User className="w-3.5 h-3.5 text-cognac-700 dark:text-bronze-400" /> Owner / Counter Name:
                  </label>
                  <input
                    type="text"
                    required
                    value={profileDraft.ownerName}
                    onChange={(e) => setProfileDraft({ ...profileDraft, ownerName: e.target.value })}
                    placeholder="e.g. Srinivas Kamath"
                    className="w-full bg-pearl-50 dark:bg-espresso-950 border-2 border-bronze-300/80 dark:border-espresso-700 rounded-xl px-3.5 py-2 text-xs font-semibold text-espresso-950 dark:text-white focus:outline-none focus:border-cognac-600"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-espresso-800 dark:text-espresso-300 flex items-center gap-1.5 mb-1.5">
                    📲 Counter WhatsApp Phone:
                  </label>
                  <input
                    type="tel"
                    required
                    value={profileDraft.phone}
                    onChange={(e) => setProfileDraft({ ...profileDraft, phone: e.target.value })}
                    placeholder="+91 98450 12345"
                    className="w-full bg-pearl-50 dark:bg-espresso-950 border-2 border-bronze-300/80 dark:border-espresso-700 rounded-xl px-3.5 py-2 text-xs font-mono font-bold text-espresso-950 dark:text-white focus:outline-none focus:border-cognac-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="text-xs font-bold text-espresso-800 dark:text-espresso-300 block mb-1.5">
                    Store Category:
                  </label>
                  <select
                    value={profileDraft.category}
                    onChange={(e) => setProfileDraft({ ...profileDraft, category: e.target.value })}
                    className="w-full bg-pearl-50 dark:bg-espresso-950 border-2 border-bronze-300/80 dark:border-espresso-700 rounded-xl px-3.5 py-2 text-xs font-semibold text-espresso-950 dark:text-white focus:outline-none focus:border-cognac-600 cursor-pointer"
                  >
                    <option value="Hardware & Building Materials">Hardware & Building Materials</option>
                    <option value="Electricals & Electronics">Electricals & Electronics</option>
                    <option value="Paints & Sanitaryware">Paints & Sanitaryware</option>
                    <option value="Kirana & Provision Store">Kirana & Provision Store</option>
                    <option value="Tea Shop & Canteen">Tea Shop & Canteen</option>
                    <option value="Automobile Spare Parts">Automobile Spare Parts</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-espresso-800 dark:text-espresso-300 flex items-center gap-1.5 mb-1.5">
                    <Languages className="w-3.5 h-3.5 text-cognac-700 dark:text-bronze-400" /> Voice Dialect:
                  </label>
                  <select
                    value={profileDraft.language}
                    onChange={(e) => setProfileDraft({ ...profileDraft, language: e.target.value })}
                    className="w-full bg-pearl-50 dark:bg-espresso-950 border-2 border-bronze-300/80 dark:border-espresso-700 rounded-xl px-3.5 py-2 text-xs font-semibold text-espresso-950 dark:text-white focus:outline-none focus:border-cognac-600 cursor-pointer"
                  >
                    <option value="Hinglish (Hindi + English)">Hinglish (Hindi + English)</option>
                    <option value="Hindi (शर्मा जी)">Hindi (हिन्दी)</option>
                    <option value="Kannada + English">Kannada + English (ಕನ್ನಡ)</option>
                    <option value="Tamil + English">Tamil + English (தமிழ்)</option>
                    <option value="Telugu + English">Telugu + English (తెలుగు)</option>
                    <option value="Indian English">Indian English</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowOnboardingModal(false)}
                  className="px-4 py-2.5 text-xs font-bold text-espresso-600 dark:text-espresso-400 hover:text-espresso-950 dark:hover:text-white rounded-xl transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-gradient-to-r from-amber-700 via-orange-600 to-amber-600 hover:from-amber-600 hover:to-orange-500 text-white font-bold text-xs sm:text-sm px-6 py-2.5 rounded-xl shadow-lg shadow-orange-700/25 flex items-center gap-2 transition cursor-pointer"
                >
                  <Store className="w-4 h-4" /> Save & Launch Counter 🏪
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* AUTONOMOUS VOICE SHOP DEBRIEF MODAL */}
      {showDebriefModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="glass-panel max-w-xl w-full rounded-3xl p-6 sm:p-8 border-2 border-amber-600/80 shadow-2xl relative my-auto">
            {/* Close Button */}
            <button
              onClick={() => {
                if (typeof window !== "undefined" && "speechSynthesis" in window) {
                  window.speechSynthesis.cancel();
                }
                setIsDebriefPlaying(false);
                setShowDebriefModal(false);
              }}
              className="absolute top-5 right-5 text-espresso-500 hover:text-espresso-950 dark:text-espresso-400 dark:hover:text-white p-1 rounded-xl cursor-pointer transition"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-3.5 mb-5">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-700 via-orange-600 to-amber-500 p-[1.5px] shadow-lg shadow-orange-700/25">
                <div className="w-full h-full bg-pearl-50 dark:bg-espresso-950 rounded-[14px] flex items-center justify-center">
                  <Headphones className="w-6 h-6 text-amber-600" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-espresso-950 dark:text-white tracking-tight flex items-center gap-2">
                  Autonomous Store Handover Debrief
                  <Sparkles className="w-4 h-4 text-amber-600 inline" />
                </h3>
                <p className="text-xs text-espresso-700 dark:text-espresso-300 font-medium">
                  What happened at your counter while you were away
                </p>
              </div>
            </div>

            {/* Audio Voice Player Bar with Soundwaves */}
            <div className="mb-6 p-4.5 rounded-2xl bg-gradient-to-r from-amber-100/70 via-orange-100/60 to-amber-50/70 border-2 border-bronze-300 dark:from-cognac-950/60 dark:via-espresso-900/80 dark:to-bronze-950/60 dark:border-bronze-700/60 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleToggleDebrief}
                  className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-700 to-orange-600 text-white flex items-center justify-center shadow-lg shadow-orange-700/30 hover:scale-105 transition cursor-pointer"
                >
                  {isDebriefPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                </button>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold text-cognac-950 dark:text-bronze-200">
                      {isDebriefPlaying ? `Speaking Voice Debrief (${SUPPORTED_LANGUAGES[currentLang].nativeLabel} Male Voice)...` : `Click to Play Voice Briefing (${SUPPORTED_LANGUAGES[currentLang].nativeLabel})`}
                    </span>
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-600"></span>
                    </span>
                  </div>
                  <p className="text-[11px] text-espresso-700 dark:text-espresso-300 mt-0.5 font-medium">
                    AI Munimji briefing {shopProfile.ownerName} on 4 store events
                  </p>
                </div>
              </div>

              {/* Animated Soundwave Frequency Bars */}
              <div className="flex items-center gap-1 h-8">
                {[40, 75, 95, 60, 85, 100, 50, 70].map((h, idx) => (
                  <span
                    key={idx}
                    className={`w-1 rounded-full bg-gradient-to-t from-amber-700 to-orange-500 transition-all duration-300 ${
                      isDebriefPlaying ? "animate-pulse" : "opacity-40"
                    }`}
                    style={{ height: isDebriefPlaying ? `${h}%` : "30%" }}
                  ></span>
                ))}
              </div>
            </div>

            {/* 4 Handover Events Summary */}
            <div className="space-y-2.5 mb-5">
              <div className="p-3 bg-pearl-50 dark:bg-espresso-950/80 rounded-xl border border-bronze-200/80 dark:border-espresso-700 text-xs flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="text-base">📞</span>
                  <div>
                    <strong className="text-espresso-950 dark:text-white">6 Customer Calls Rescued:</strong>
                    <span className="text-espresso-700 dark:text-espresso-300 ml-1.5">Rajesh Sharma & others booked cement & wire.</span>
                  </div>
                </div>
                <span className="font-extrabold font-mono text-amber-800 dark:text-bronze-300 shrink-0">+₹7,600 Closed</span>
              </div>

              <div className="p-3 bg-pearl-50 dark:bg-espresso-950/80 rounded-xl border border-bronze-200/80 dark:border-espresso-700 text-xs flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="text-base">🛡️</span>
                  <div>
                    <strong className="text-espresso-950 dark:text-white">HDFC Loan Spam Auto-Blocked:</strong>
                    <span className="text-espresso-700 dark:text-espresso-300 ml-1.5">Telemarketer auto-hung up without ringing you.</span>
                  </div>
                </div>
                <span className="font-bold text-emerald-700 dark:text-emerald-400 shrink-0 text-[11px]">0 Distraction</span>
              </div>

              <div className="p-3 bg-pearl-50 dark:bg-espresso-950/80 rounded-xl border border-bronze-200/80 dark:border-espresso-700 text-xs flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="text-base">🚚</span>
                  <div>
                    <strong className="text-espresso-950 dark:text-white">Delivery Tempo Waiting Outside:</strong>
                    <span className="text-espresso-700 dark:text-espresso-300 ml-1.5">Birla cement delivery truck parked outside dukaan.</span>
                  </div>
                </div>
                <span className="font-bold text-orange-700 dark:text-orange-400 shrink-0 text-[11px]">Unload Alert</span>
              </div>

              <div className="p-3 bg-pearl-50 dark:bg-espresso-950/80 rounded-xl border border-bronze-200/80 dark:border-espresso-700 text-xs flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="text-base">📈</span>
                  <div>
                    <strong className="text-espresso-950 dark:text-white">Wholesale Surge Protected:</strong>
                    <span className="text-espresso-700 dark:text-espresso-300 ml-1.5">Cement wholesale rose +₹15; floor auto-adjusted.</span>
                  </div>
                </div>
                <span className="font-bold text-amber-800 dark:text-bronze-300 shrink-0 text-[11px]">12% Margin Safe</span>
              </div>
            </div>

            {/* Transcript Quote */}
            <div className="p-3.5 rounded-xl bg-pearl-100/60 dark:bg-espresso-900/60 border border-bronze-200 dark:border-espresso-700 text-[11px] text-espresso-700 dark:text-espresso-300 italic leading-relaxed">
              "{getDebriefText()}"
            </div>

            <div className="flex items-center justify-end gap-3 pt-4">
              <button
                type="button"
                onClick={() => {
                  if (typeof window !== "undefined" && "speechSynthesis" in window) {
                    window.speechSynthesis.cancel();
                  }
                  setIsDebriefPlaying(false);
                  setShowDebriefModal(false);
                }}
                className="bg-gradient-to-r from-amber-700 via-orange-600 to-amber-600 hover:from-amber-600 hover:to-orange-500 text-white font-bold text-xs sm:text-sm px-6 py-2.5 rounded-xl shadow-lg shadow-orange-700/25 flex items-center gap-2 transition cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" /> Dismiss Handover & Enter Counter
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Native App Download & Install Modal (Mac, Android, Windows) */}
      {showDownloadModal && (
        <div className="fixed inset-0 z-[120] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-espresso-900 border-2 border-bronze-300 dark:border-bronze-700/70 rounded-3xl p-6 sm:p-7 max-w-xl w-full shadow-2xl relative text-espresso-950 dark:text-pearl-50 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowDownloadModal(false)}
              className="absolute top-5 right-5 text-espresso-400 hover:text-espresso-700 dark:hover:text-pearl-100 p-1.5 rounded-xl hover:bg-pearl-100 dark:hover:bg-espresso-800 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-600 to-orange-500 flex items-center justify-center shadow-lg shadow-orange-600/30 text-white text-xl">
                📲
              </div>
              <div>
                <h3 className="text-lg font-extrabold flex items-center gap-2">
                  Install Flow Pulse
                  <span className="text-[10px] font-mono uppercase bg-amber-100 dark:bg-cognac-950 text-cognac-950 dark:text-bronze-300 px-2.5 py-0.5 rounded-full border border-bronze-300 dark:border-bronze-700">
                    Cross-Platform PWA
                  </span>
                </h3>
                <p className="text-xs text-espresso-600 dark:text-espresso-300 font-medium">
                  Run as a standalone native app on Android, Mac, and Windows with offline support
                </p>
              </div>
            </div>

            {/* Direct 1-Tap Native Install Banner if browser supports it */}
            {deferredInstallPrompt && !isAppInstalled && (
              <div className="mb-5 p-4 rounded-2xl bg-gradient-to-r from-amber-500/15 via-orange-500/15 to-amber-500/10 border-2 border-amber-500/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-sm">
                <div>
                  <div className="text-xs font-bold text-cognac-950 dark:text-amber-300 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                    Instant 1-Click Install Available!
                  </div>
                  <p className="text-[11px] text-espresso-700 dark:text-espresso-300 mt-0.5">
                    Your browser supports direct installation. Tap below to add Flow Pulse to your desktop or home screen.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleTriggerNativeInstall}
                  className="bg-gradient-to-r from-amber-700 via-orange-600 to-amber-600 hover:from-amber-600 hover:to-orange-500 text-white text-xs font-extrabold px-4 py-2.5 rounded-xl shadow-md cursor-pointer shrink-0 transition flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  Install Now
                </button>
              </div>
            )}

            {isAppInstalled && (
              <div className="mb-5 p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Flow Pulse is already installed on this device! You can launch it directly from your applications or home screen.</span>
              </div>
            )}

            {/* 3 Platform Guides */}
            <div className="space-y-3 mb-5">
              {/* Android */}
              <div className="p-3.5 rounded-2xl bg-pearl-50 dark:bg-espresso-950/80 border border-bronze-200 dark:border-espresso-700 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 flex items-center justify-center font-bold text-base shrink-0">
                  🤖
                </div>
                <div className="text-xs">
                  <h4 className="font-bold text-espresso-950 dark:text-white flex items-center gap-1.5">
                    Android (Smartphone & Tablet)
                  </h4>
                  <p className="text-espresso-700 dark:text-espresso-300 mt-0.5 leading-relaxed">
                    Open in Google Chrome or Samsung Internet, tap the top-right <strong>Menu (⋮)</strong>, and select <strong>"Add to Home Screen"</strong> or <strong>"Install app"</strong>. Flow Pulse runs in standalone fullscreen without an address bar.
                  </p>
                </div>
              </div>

              {/* macOS */}
              <div className="p-3.5 rounded-2xl bg-pearl-50 dark:bg-espresso-950/80 border border-bronze-200 dark:border-espresso-700 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 flex items-center justify-center font-bold text-base shrink-0">
                  🍎
                </div>
                <div className="text-xs">
                  <h4 className="font-bold text-espresso-950 dark:text-white flex items-center gap-1.5">
                    Apple Mac (macOS Dock App)
                  </h4>
                  <p className="text-espresso-700 dark:text-espresso-300 mt-0.5 leading-relaxed">
                    In Chrome or Edge, click the <strong>Install</strong> icon in the address bar (or <em>Share → Add to Dock</em> in Safari). Flow Pulse launches with a native window frame and persistent keyboard shortcuts.
                  </p>
                </div>
              </div>

              {/* Windows */}
              <div className="p-3.5 rounded-2xl bg-pearl-50 dark:bg-espresso-950/80 border border-bronze-200 dark:border-espresso-700 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-950/80 text-blue-800 dark:text-blue-300 flex items-center justify-center font-bold text-base shrink-0">
                  🪟
                </div>
                <div className="text-xs">
                  <h4 className="font-bold text-espresso-950 dark:text-white flex items-center gap-1.5">
                    Windows PC & Surface
                  </h4>
                  <p className="text-espresso-700 dark:text-espresso-300 mt-0.5 leading-relaxed">
                    In Microsoft Edge or Chrome, click the <strong>App Available</strong> icon in the address bar or select <em>Apps → Install this site as an app</em>. Pins directly to your Windows Taskbar and Start Menu.
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Downloads & Resources Strip */}
            <div className="border-t border-bronze-200 dark:border-espresso-800 pt-4 flex flex-col sm:flex-row items-center justify-between gap-2.5">
              <a
                href="/Flow_Pulse_Pitch_Deck.pdf"
                download="Flow_Pulse_Pitch_Deck.pdf"
                className="w-full sm:w-auto px-3.5 py-2 rounded-xl border-2 border-bronze-300 dark:border-bronze-700 text-xs font-bold text-espresso-900 dark:text-bronze-200 hover:bg-pearl-100 dark:hover:bg-espresso-850 flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-cognac-700 dark:text-bronze-400" />
                <span>Pitch Deck (PDF)</span>
              </a>

              <a
                href="https://flow-pulse-m7w5.onrender.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-3.5 py-2 rounded-xl border-2 border-emerald-300 dark:border-emerald-700/60 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <span>🌐 Live Cloud App</span>
              </a>

              <a
                href="https://github.com/SriniLabs/Flow-Pulse"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-4 py-2 rounded-xl bg-espresso-950 hover:bg-espresso-900 text-white dark:bg-pearl-50 dark:text-espresso-950 dark:hover:bg-pearl-200 text-xs font-bold flex items-center justify-center gap-1.5 transition shadow-sm cursor-pointer"
              >
                <span>⭐ GitHub</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
