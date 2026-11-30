// Multilingual Translation & Voice Synthesis Engine for Bharat Retail
// Supported: Hindi (hi-IN), English (en-IN), Kannada (kn-IN), Tamil (ta-IN), Telugu (te-IN), Malayalam (ml-IN)

export type LanguageCode = "hi" | "en" | "kn" | "ta" | "te" | "ml";

export interface LanguageMeta {
  code: LanguageCode;
  locale: string;
  label: string;
  nativeLabel: string;
  flag: string;
  switchAnnouncement: string;
}

export const SUPPORTED_LANGUAGES: Record<LanguageCode, LanguageMeta> = {
  hi: {
    code: "hi",
    locale: "hi-IN",
    label: "Hindi",
    nativeLabel: "हिन्दी",
    flag: "🇮🇳",
    switchAnnouncement: "भाषा हिन्दी पर सेट की गई। पुरुष आवाज़ तैयार है।",
  },
  en: {
    code: "en",
    locale: "en-IN",
    label: "English",
    nativeLabel: "English",
    flag: "🇬🇧",
    switchAnnouncement: "Language switched to Indian English. Male voice active.",
  },
  kn: {
    code: "kn",
    locale: "kn-IN",
    label: "Kannada",
    nativeLabel: "ಕನ್ನಡ",
    flag: "🇮🇳",
    switchAnnouncement: "ಭಾಷೆಯನ್ನು ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸಲಾಗಿದೆ. ಸ್ಪಷ್ಟ ಪುರುಷ ಧ್ವನಿ ಸಿದ್ಧವಾಗಿದೆ.",
  },
  ta: {
    code: "ta",
    locale: "ta-IN",
    label: "Tamil",
    nativeLabel: "தமிழ்",
    flag: "🇮🇳",
    switchAnnouncement: "மொழி தமிழாக மாற்றப்பட்டது. தெளிவான ஆண் குரல் தயார்.",
  },
  te: {
    code: "te",
    locale: "te-IN",
    label: "Telugu",
    nativeLabel: "తెలుగు",
    flag: "🇮🇳",
    switchAnnouncement: "భాష తెలుగులోకి మార్చబడింది. స్పష్టమైన పురుష స్వరం సిద్ధంగా ఉంది.",
  },
  ml: {
    code: "ml",
    locale: "ml-IN",
    label: "Malayalam",
    nativeLabel: "മലയാളം",
    flag: "🇮🇳",
    switchAnnouncement: "ഭാഷ മലയാളത്തിലേക്ക് മാറ്റി. വ്യക്തമായ പുരുഷ ശബ്ദം തയ്യാറാണ്.",
  },
};

// 1. Spoken Store Debrief (Owner Handover)
export function getDebriefSpeech(lang: LanguageCode, owner: string, shop: string): string {
  switch (lang) {
    case "en":
      return `Welcome back, ${owner} sir! While you were away from ${shop}, 4 key events occurred. First, 6 customer calls were received and we confirmed orders worth 7,600 rupees -- Rajesh Sharma booked 10 bags of cement and wire. Second, a bank loan spam call was politely auto-hung up. Third, a cement delivery truck has arrived outside for unloading. And fourth, wholesale cement price rose by 15 rupees, so our Margin Guard auto-adjusted the retail target to protect your profit. Store accounts are completely secure!`;
    case "kn":
      return `ನಮಸ್ಕಾರ ${owner} ಅವರೇ! ನೀವು ${shop} ಅಂಗಡಿಯಲ್ಲಿ ಇಲ್ಲದ ಸಮಯದಲ್ಲಿ 4 ಪ್ರಮುಖ ಘಟನೆಗಳು ನಡೆದಿವೆ. ಮೊದಲನೆಯದಾಗಿ, 6 ಗ್ರಾಹಕರ ಕರೆಗಳು ಬಂದಿದ್ದು, 7,600 ರೂಪಾಯಿ ಮೌಲ್ಯದ ಆರ್ಡರ್ ದೃಢಪಡಿಸಲಾಗಿದೆ -- ರಾಜೇಶ್ ಶರ್ಮಾ ಅವರು 10 ಚೀಲ ಸಿಮೆಂಟ್ ಮತ್ತು ವೈರ್ ಬುಕ್ ಮಾಡಿದ್ದಾರೆ. ಎರಡನೆಯದಾಗಿ, ಬ್ಯಾಂಕ್ ಲೋನ್ ಸ್ಪ್ಯಾಮ್ ಕರೆಯನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಕಟ್ ಮಾಡಲಾಗಿದೆ. ಮೂರನೆಯದಾಗಿ, ಸಿಮೆಂಟ್ ಡೆಲಿವರಿ ಟೆಂಪೋ ಅಂಗಡಿ ಮುಂದೆ ಬಂದಿದ್ದು, ಅನ್-ಲೋಡ್ ಮಾಡಿಸಬೇಕಿದೆ. ನಾಲ್ಕನೆಯದಾಗಿ, ಸಗಟು ದರದಲ್ಲಿ ಸಿಮೆಂಟ್ 15 ರೂಪಾಯಿ ಹೆಚ್ಚಾಗಿದ್ದು, ನಮ್ಮ ಮಾರ್ಜಿನ್ ಗಾರ್ಡ್ ಚಿಲ್ಲರೆ ದರವನ್ನು ಸರಿಹೊಂದಿಸಿದೆ. ನಿಮ್ಮ ಅಂಗಡಿಯ ಲೆಕ್ಕಾಚಾರ ಸಂಪೂರ್ಣ ಸುರಕ್ಷಿತವಾಗಿದೆ!`;
    case "ta":
      return `வணக்கம் ${owner} அவர்களே! நீங்கள் ${shop} கடையில் இல்லாத நேரத்தில் 4 முக்கிய நிகழ்வுகள் நடந்துள்ளன. முதலாவதாக, 6 வாடிக்கையாளர் அழைப்புகள் வந்து, 7,600 ரூபாய் மதிப்புள்ள ஆர்டர் உறுதி செய்யப்பட்டது -- ராஜேஷ் சர்மா 10 மூட்டை சிமெண்ட் மற்றும் ஒயர் பதிவு செய்துள்ளார். இரண்டாவதாக, வங்கி கடன் ஸ்பேம் அழைப்பு தானாகவே நிராகரிக்கப்பட்டது. மூன்றாவதாக, சிமெண்ட் டெலிவரி டெம்போ கடைக்கு வெளியே வந்துள்ளது. நான்காவதாக, மொத்த விற்பனையில் சிமெண்ட் விலை 15 ரூபாய் உயர்ந்ததால், லாபத்தைப் பாதுகாக்க சில்லறை விலை சரிசெய்யப்பட்டது. கடையின் கணக்குகள் முற்றிலும் பாதுகாப்பாக உள்ளன!`;
    case "te":
      return `నమస్కారం ${owner} గారూ! మీరు ${shop} కౌంటర్ వద్ద లేని సమయంలో 4 ముఖ్యమైన విషయాలు జరిగాయి. మొదటిది, 6 కస్టమర్ కాల్స్ వచ్చాయి, అందులో 7,600 రూపాయల ఆర్డర్ ఖరారైంది -- రాజేష్ శర్మ గారు 10 బస్తాల సిమెంట్ మరియు వైర్ బుక్ చేశారు. రెండవది, బ్యాంక్ లోన్ స్పామ్ కాల్‌ను ఆటో-హ్యాంగప్ చేయడం జరిగింది. మూడవది, సిమెంట్ డెలివరీ టెంపో బయట వేచి ఉంది. నాల్గవది, హోల్‌సేల్ సిమెంట్ ధర 15 రూపాయలు పెరగడంతో మార్జిన్ గార్డ్ ద్వారా రిటైల్ ధర సరిచేయబడింది. మీ వ్యాపారం మరియు నగదు పూర్తిగా సురక్షితంగా ఉన్నాయి!`;
    case "ml":
      return `നമസ്കാരം ${owner} സർ! താങ്കൾ ${shop} കടയിൽ ഇല്ലാതിരുന്ന സമയത്ത് 4 പ്രധാന കാര്യങ്ങൾ നടന്നു. ഒന്നാമതായി, 6 കസ്റ്റമർ കോളുകൾ വരുകയും 7,600 രൂപയുടെ ഓർഡറുകൾ ഉറപ്പിക്കുകയും ചെയ്തു -- രാജേഷ് ശർമ്മ 10 ചാക്ക് സിമന്റും വയറും ബുക്ക് ചെയ്തു. രണ്ടാമതായി, ബാങ്ക് ലോൺ സ്പാം കോൾ സ്വയം കട്ട് ചെയ്തു. മൂന്നാമതായി, സിമന്റ് ഡെലിവറി വാഹനം പുറത്ത് എത്തിയിട്ടുണ്ട്. നാലാമതായി, മൊത്തവിലയിൽ സിമന്റിന് 15 രൂപ കൂടിയപ്പോൾ നമ്മുടെ മാർജിൻ ഗാർഡ് ചില്ലറവില ക്രമീകരിച്ചു. കടയിലെ കണക്കുകൾ എല്ലാം സുരക്ഷിതമാണ്!`;
    case "hi":
    default:
      return `Namaste ${owner} ji! Aapke jaane ke baad ${shop} par chaar mukhya ghatnayein hui. Pehla, chhah customer calls aayi thi jisme se humne saat hazaar chhah sau rupaye ka order confirm kar diya -- Rajesh Sharma ji ne das bori cement aur wire book ki hai. Doosra, ek loan spam call aayi thi, maine polite mana karke auto-hangup kar diya. Teesa, cement ka delivery tempo dukaan ke bahar khada hai, staff ko unload karne bolna hai. Aur chautha, wholesale mein cement pandrah rupaye mehenga hua hai, maine dukaan ka munafa safe rakhne ke liye floor price auto-adjust kar diya hai. Dukaan ka munafa aur maal bilkul surakshit hai!`;
  }
}

// 2. Polite Khata Voice Collector (Respectful Debt Reminder)
export function getKhataSpeech(lang: LanguageCode, customerName: string, shopName: string, amount: number, days: number): string {
  const formattedAmount = amount.toLocaleString("en-IN");
  switch (lang) {
    case "en":
      return `Greetings ${customerName} sir! Gentle reminder from ${shopName}. An outstanding balance of rupees ${formattedAmount} has been pending for the last ${days} days. Kindly settle it at the counter or via the provided UPI link at your convenience. Thank you very much!`;
    case "kn":
      return `ನಮಸ್ಕಾರ ${customerName} ಅವರೇ! ${shopName} ಕಡೆಯಿಂದ ವಿನಮ್ರ ವಿನಂತಿ. ನಿಮ್ಮ ಹಿಂದಿನ ಬಾಕಿ ${formattedAmount} ರೂಪಾಯಿ ಕಳೆದ ${days} ದಿನಗಳಿಂದ ಬಾಕಿ ಉಳಿದಿದೆ. ದಯವಿಟ್ಟು ಸಮಯ ಸಿಕ್ಕಾಗ ಕೌಂಟರ್‌ಗೆ ಬಂದು ಅಥವಾ ನೀಡಿರುವ ಯುಪಿಐ ಲಿಂಕ್ ಮೂಲಕ ಪಾವತಿಸಿ. ಧನ್ಯವಾದಗಳು!`;
    case "ta":
      return `வணக்கம் ${customerName} அவர்களே! ${shopName} சார்பாக அன்பான வேண்டுகோள். தங்களின் முந்தைய கணக்கு பாக்கி ${formattedAmount} ரூபாய் கடந்த ${days} நாட்களாக நிலுவையில் உள்ளது. தயவுசெய்து கடையிலோ அல்லது வழங்கப்பட்ட UPI இணைப்பு மூலமாகவோ செலுத்துமாறு கேட்டுக்கொள்கிறோம். மிக்க நன்றி!`;
    case "te":
      return `నమస్కారం ${customerName} గారూ! ${shopName} నుండి వినమ్ర విజ్ఞప్తి. మీ మునుపటి బకాయి మొత్తం ${formattedAmount} రూపాయలు గత ${days} రోజులుగా పెండింగ్‌లో ఉంది. దయచేసి వీలైనంత త్వరగా కౌంటర్ వద్ద లేదా ఇచ్చిన UPI లింక్ ద్వారా క్లియర్ చేయగలరు. ధన్యవాదాలు!`;
    case "ml":
      return `നമസ്കാരം ${customerName} സർ! ${shopName}-ൽ നിന്നുള്ള വിനീതമായ ഓർമ്മപ്പെടുത്തൽ. താങ്കളുടെ പഴയ കുടിശ്ശികയായ ${formattedAmount} രൂപ കഴിഞ്ഞ ${days} ദിവസമായി ബാക്കിയുണ്ട്. ദയവായി കൗണ്ടറിലോ നൽകിയിട്ടുള്ള യു.പി.ഐ ലിങ്ക് വഴിയോ പേയ്‌മെന്റ് ചെയ്യണമെന്ന് അഭ്യർത്ഥിക്കുന്നു. നന്ദി!`;
    case "hi":
    default:
      return `${customerName} ji, Ram-Ram! ${shopName} se anurodh kar rahe hain. Aapka pichhla balance rupaye ${formattedAmount} bacha hua hai, jo pichhle ${days} dino se pending hai. Kripya samay milte hi counter par aakar ya diye gaye UPI link par payment kar dijiye. Bohot dhanyawad!`;
  }
}

// 3. Voice Night Cash Tally (Closing Drawer Reconciliation)
export function getGallaTallySpeech(
  lang: LanguageCode,
  openingCash: number,
  cashSales: number,
  expenses: number,
  drawerCash: number
): string {
  const o = openingCash.toLocaleString("en-IN");
  const s = cashSales.toLocaleString("en-IN");
  const e = expenses.toLocaleString("en-IN");
  const d = drawerCash.toLocaleString("en-IN");

  switch (lang) {
    case "en":
      return `Good evening sir! Today's cash drawer tally is complete. Morning opening cash was ${o} rupees. Total cash sales today were ${s} rupees, and total petty cash expenses were ${e} rupees. Therefore, your counter drawer should contain exactly ${d} rupees in cash. The cash drawer is perfectly balanced!`;
    case "kn":
      return `ನಮಸ್ಕಾರ ಸೇಠ್ ಜೀ! ಇಂದಿನ ಗಲ್ಲಾ ಲೆಕ್ಕಪತ್ರ ಸಿದ್ಧವಾಗಿದೆ. ಮುಂಜಾನೆಯ ಪ್ರಾರಂಭಿಕ ನಗದು ${o} ರೂಪಾಯಿ ಆಗಿತ್ತು. ಇಂದಿನ ಒಟ್ಟು ನಗದು ಮಾರಾಟ ${s} ರೂಪಾಯಿ, ಮತ್ತು ಚಿಲ್ಲರೆ ಖರ್ಚು ${e} ರೂಪಾಯಿ. ಆದ್ದರಿಂದ ನಿಮ್ಮ ಕೌಂಟರ್ ಗಲ್ಲಾದಲ್ಲಿ ಸರಿಯಾಗಿ ${d} ರೂಪಾಯಿ ನಗದು ಇರಬೇಕು. ಗಲ್ಲಾ ಲೆಕ್ಕ ಸಂಪೂರ್ಣ ಹೊಂದಿಕೆಯಾಗಿದೆ!`;
    case "ta":
      return `வணக்கம் முதலாளி அவர்களே! இன்றைய கல்லா கணக்கு முடிந்தது. காலையில் இருந்த ஆரம்ப ரொக்கம் ${o} ரூபாய். இன்றைய மொத்த ரொக்க விற்பனை ${s} ரூபாய், சில்லறை செலவுகள் ${e} ரூபாய். ஆகவே, உங்கள் கல்லா பெட்டியில் சரியாக ${d} ரூபாய் ரொக்கம் இருக்க வேண்டும். கல்லா கணக்கு மிகச் சரியாக பொருந்துகிறது!`;
    case "te":
      return `నమస్కారం సేఠ్ గారూ! నేటి గల్లా లెక్క పూర్తయింది. ఉదయం ప్రారంభ నగదు ${o} రూపాయలు. నేటి మొత్తం నగదు అమ్మకాలు ${s} రూపాయలు, చిల్లర ఖర్చులు ${e} రూపాయలు. కాబట్టి ఇప్పుడు మీ కౌంటర్ గల్లాలో ఖచ్చితంగా ${d} రూపాయల నగదు ఉండాలి. గల్లా లెక్క సరిగ్గా సరిపోయింది!`;
    case "ml":
      return `നമസ്കാരം സർ! ഇന്നത്തെ ഗല്ല കണക്കുകൾ പൂർത്തിയായി. രാവിലത്തെ ഓപ്പണിങ് ക്യാഷ് ${o} രൂപയായിരുന്നു. ഇന്നത്തെ ആകെ ക്യാഷ് വിൽപന ${s} രൂപയും, ചിലവുകൾ ${e} രൂപയുമാണ്. അതിനാൽ കൗണ്ടറിലെ ഡ്രോയറിൽ കൃത്യം ${d} രൂപ ഉണ്ടായിരിക്കണം. ഗല്ല കണക്കുകൾ തികച്ചും കൃത്യമാണ്!`;
    case "hi":
    default:
      return `Namaste Seth ji! Aaj ka galla tally bilkul taiyyar hai. Subah ka opening cash ${o} rupaye tha. Din ki kul cash bikri ${s} rupaye hui hai, aur galle se chhutta kharcha ${e} rupaye kata hai. Toh abhi aapke counter galle me theek ${d} rupaye cash hone chahiye. Galla ekdum match hai!`;
  }
}

// 4. Voice Shelf & Godown Finder Location Speech
export function getShelfLocationSpeech(lang: LanguageCode, productName: string, location: string, stock: number): string {
  switch (lang) {
    case "en":
      return `${productName} is located at ${location}. Current available stock: ${stock} units.`;
    case "kn":
      return `${productName} ${location} ನಲ್ಲಿದೆ. ದಾಸ್ತಾನಿನಲ್ಲಿ ಒಟ್ಟು ${stock} ಲಭ್ಯವಿದೆ.`;
    case "ta":
      return `${productName} ${location} இல் வைக்கப்பட்டுள்ளது. தற்போதைய இருப்பு ${stock} மட்டுமே உள்ளது.`;
    case "te":
      return `${productName} ${location} లో ఉంది. ప్రస్తుతం నిల్వ ఉన్నవి ${stock} మాత్రమే.`;
    case "ml":
      return `${productName} ${location} ഭാഗത്താണ് വെച്ചിട്ടുള്ളത്. നിലവിൽ ${stock} എണ്ണം സ്റ്റോക്കുണ്ട്.`;
    case "hi":
    default:
      return `${productName} ${location} par rakha hai. Stock me kul ${stock} bache hain.`;
  }
}

// 5. Inbound Telephony Answering Greeting
export function getTelephonySpeech(lang: LanguageCode, shopName: string, isFinolexLow = false): string {
  switch (lang) {
    case "en":
      if (isFinolexLow) {
        return `Hello! Welcome to ${shopName}. Finolex wire currently has only 2 bundles left. However, Polycab 2.5 is available in identical copper quality and is 40 rupees cheaper at 1,810 per bundle. Shall I confirm that for you?`;
      }
      return `Hello! Welcome to ${shopName}. Birla White Cement is in stock at 390 rupees per bag. Total for 10 bags is 3,900 rupees. We have dispatched the invoice and payment link to your WhatsApp!`;
    case "kn":
      if (isFinolexLow) {
        return `ನಮಸ್ಕಾರ! ${shopName} ಗೆ ಸ್ವಾಗತ. ಫಿನೋಲೆಕ್ಸ್ ವೈರ್ ಸದ್ಯಕ್ಕೆ ಕೇವಲ 2 ಬಂಡಲ್ ಮಾತ್ರ ಉಳಿದಿದೆ. ಆದರೆ ಪಾಲಿಕಾಬ್ 2.5 ಅದೇ ತಾಮ್ರದ ಗುಣಮಟ್ಟದಲ್ಲಿ ಲಭ್ಯವಿದ್ದು, ಬಂಡಲ್‌ಗೆ 40 ರೂಪಾಯಿ ಅಗ್ಗವಾಗಿದೆ. ಅದನ್ನು ಖಚಿತಪಡಿಸಲೇ?`;
      }
      return `ನಮಸ್ಕಾರ! ${shopName} ಗೆ ಸ್ವಾಗತ. ಬಿರ್ಲಾ ವೈಟ್ ಸಿಮೆಂಟ್ ಸ್ಟಾಕ್‌ನಲ್ಲಿದೆ, ಚೀಲಕ್ಕೆ 390 ರೂಪಾಯಿ. 10 ಚೀಲಕ್ಕೆ ಒಟ್ಟು 3,900 ರೂಪಾಯಿ. ನಾವು ವಾಟ್ಸಾಪ್‌ಗೆ ಬಿಲ್ ಮತ್ತು ಪಾವತಿ ಲಿಂಕ್ ಕಳುಹಿಸಿದ್ದೇವೆ!`;
    case "ta":
      if (isFinolexLow) {
        return `வணக்கம்! ${shopName} க்கு நல்வரவு. பினோலெக்ஸ் ஒயர் தற்போது 2 பண்டில் மட்டுமே உள்ளது. ஆனால் பாலிகேப் 2.5 அதே செப்பு தரத்தில் உள்ளது, பண்டிலுக்கு 40 ரூபாய் குறைவு. அதை உறுதி செய்யட்டுமா?`;
      }
      return `வணக்கம்! ${shopName} க்கு நல்வரவு. பிர்லா சிமெண்ட் இருப்பு உள்ளது, மூட்டைக்கு 390 ரூபாய். 10 மூட்டைக்கு மொத்தம் 3,900 ரூபாய். வாட்ஸ்அப்பில் பில் அனுப்பப்பட்டுள்ளது!`;
    case "te":
      if (isFinolexLow) {
        return `నమస్కారం! ${shopName} కు స్వాగతం. ఫినోలెక్స్ వైర్ ప్రస్తుతం 2 బండిల్స్ మాత్రమే ఉన్నాయి. అయితే పాలీక్యాబ్ 2.5 అదే రాగి నాణ్యతతో లభిస్తుంది మరియు బండిల్‌పై 40 రూపాయలు తక్కువ. దాన్ని ఖరారు చేయమంటారా?`;
      }
      return `నమస్కారం! ${shopName} కు స్వాగతం. బిర్లా వైట్ సిమెంట్ స్టాక్ ఉంది, బస్తాకు 390 రూపాయలు. 10 బస్తాలకు మొత్తం 3,900 రూపాయలు. మీ వాట్సాప్‌కు బిల్లు మరియు పేమెంట్ లింక్ పంపించాము!`;
    case "ml":
      if (isFinolexLow) {
        return `നമസ്കാരം! ${shopName}-ലേക്ക് സ്വാഗതം. ഫിനോലെക്സ് വയർ ഇപ്പോൾ 2 ബണ്ടിൽ മാത്രമേയുള്ളൂ. എന്നാൽ പോളികാബ് 2.5 അതേ ഗുണനിലവാരത്തിൽ ലഭ്യമാണ്, ബണ്ടിലിന് 40 രൂപ കുറവാണ്. അത് ഉറപ്പിക്കട്ടേ?`;
      }
      return `നമസ്കാരം! ${shopName}-ലേക്ക് സ്വാഗതം. ബിർള വൈറ്റ് സിമെന്റ് സ്റ്റോക്കുണ്ട്, ചാക്കിന് 390 രൂപ. 10 ചാക്കിന് ആകെ 3,900 രൂപ. വാട്സാപ്പിൽ ഇൻവോയ്സ് അയച്ചിട്ടുണ്ട്!`;
    case "hi":
    default:
      if (isFinolexLow) {
        return `Namaste! ${shopName} mein swagat hai. Finolex wire abhi sirf 2 bundle bacha hai. Lekin Polycab 2.5 same copper quality mein available hai aur Rs 40 sasta padega (Rs 1,810 per bundle). Wo confirm kar doon?`;
      }
      return `Namaste! ${shopName} mein swagat hai. Birla White cement stock mein hai, rate Rs 390 per bag padega. Total 10 bag ka Rs 3,900. Maine WhatsApp pe invoice aur payment link bhej diya hai!`;
  }
}

// 6. Smooth Crystal-Clear Male Voice Engine
export function playSmoothMaleVoice(
  text: string,
  lang: LanguageCode,
  onEnd?: () => void,
  onError?: () => void
): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    if (onEnd) onEnd();
    return;
  }

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  const meta = SUPPORTED_LANGUAGES[lang] || SUPPORTED_LANGUAGES.hi;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = meta.locale;

  // Audio Tuning for Smooth, Warm, Deep Male Resonant Voice:
  // - Pitch 0.92 gives a warm, masculine, non-squeaky, non-robotic baritone timbre
  // - Rate 0.92 gives a deliberate, crystal-clear cadence so every syllable is distinct
  // - Volume 1.0 ensures rich counter projection
  utterance.pitch = 0.92;
  utterance.rate = 0.92;
  utterance.volume = 1.0;

  // Select the highest quality male voice available on the host machine
  const voices = window.speechSynthesis.getVoices();
  if (voices && voices.length > 0) {
    const langPrefix = meta.locale.split("-")[0].toLowerCase();
    const matchingLangVoices = voices.filter((v) => v.lang.toLowerCase().startsWith(langPrefix));

    // Priority Male Keywords
    const maleKeywords = [
      "rishi",       // High quality Indian male (macOS/iOS/Chrome)
      "daniel",      // Deep smooth British male
      "alex",        // Natural American male
      "george",      // UK male
      "oliver",      // UK male
      "mohan",       // Indian South male
      "valluvar",    // Tamil male
      "standard-b",  // Google Wavenet/Standard Male B
      "male"         // Generic male descriptor
    ];

    let selectedVoice = null;

    // 1. First priority: Matching language + male keyword
    for (const kw of maleKeywords) {
      const match = matchingLangVoices.find((v) => v.name.toLowerCase().includes(kw));
      if (match) {
        selectedVoice = match;
        break;
      }
    }

    // 2. Second priority: Any matching language voice
    if (!selectedVoice && matchingLangVoices.length > 0) {
      selectedVoice = matchingLangVoices[0];
    }

    // 3. Third priority: High-quality smooth male fallback (e.g. Rishi / Daniel)
    if (!selectedVoice) {
      selectedVoice = voices.find(
        (v) =>
          v.name.toLowerCase().includes("rishi") ||
          v.name.toLowerCase().includes("daniel") ||
          (v.name.toLowerCase().includes("male") && v.lang.startsWith("en"))
      );
    }

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }
  }

  if (onEnd) utterance.onend = onEnd;
  if (onError) utterance.onerror = onError;

  window.speechSynthesis.speak(utterance);
}
