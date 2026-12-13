/**
 * Project 40 – Community Renewable Energy & Smart Waste-to-Energy Portal
 * Upgraded Offline-First PWA Application Logic (ES6+)
 * Features:
 *  - Multilingual Support: English, Kannada (ಕನ್ನಡ), Hindi (हिंदी)
 *  - Floating Bottom-Right AI Waste & Compost Doctor Bot + Synced Sub-Tab View
 *  - 10-Second Daily Streak & Micro-Log Floating Bar + 2 Monthly Sunday Grace Passes
 *  - Visual Digital Savings Jar & Bill Countdown (Chart.js Milestone Ring + SVG Jar)
 *  - Apartment / Street Relay (5-to-10 Household Cooperative Green Pods + Encouragement Badges)
 *  - 7-Day Starter Guided Composting Journey (extends p40_diy_progress)
 *  - Gentle Local PWA Notification Reminder + 1-Click HTML5 Canvas WhatsApp Summary Card
 *  - Non-Cash Quiz Coin Economy & 4-Category Utility/Recognition Redemption Hub
 */

// 1. MULTILINGUAL DICTIONARY (English, Kannada, Hindi)
const i18n = {
  en: {
    portal_title: "Project 40 Portal",
    portal_subtitle: "Community Renewable Energy & Smart Waste-to-Energy Network",
    login_save_btn: "Login to Save Progress",
    nav_solar: "Solar & Home Portal",
    nav_w2e: "Waste to Energy",
    nav_coinstore: "Quiz & Coin Store",
    quiz_coins_label: "Coins",
    whatsapp_card_btn: "Share RWA Card",
    green_points: "Green Points",
    day_streak_label: "Day Streak",
    savings_jar_title: "Digital Savings Jar & Bill Countdown",
    streak_card_title: "7-Day Compost & Energy Streak",
    pwa_reminder_msg: "Quick 5-sec check: Did wet waste go into the green bin today?",
    micro_bar_label: "10-Sec Wet Waste Log:",
    ai_bot_btn: "AI Waste Bot",
    tab_tracker: "1. Waste Tracker & Advice",
    tab_community: "2. Green Pods & Network",
    tab_calculator: "3. W2E Calculator",
    tab_map: "4. Nearby Facilities",
    tab_guide: "5. Easy Setup Guide",
    tab_diy: "6. 7-Day DIY Compost",
    tab_rewards: "7. Leaderboard",
    tab_assistant: "8. AI Waste Helper",
    tab_coinstore: "9. Quiz & Coin Store",
    log_waste_title: "Log Daily Kitchen Wet Waste",
    log_waste_sub: "Or use the 1-tap Floating Bar below for 10-second logging",
    waste_qty_label: "Approximate Wet Waste (kg)",
    waste_type_label: "Primary Waste Type",
    facility_avail_label: "Your Living Setup & Space",
    disposal_action_label: "How was this waste handled?",
    save_entry_btn: "Record Today's Wet Waste",
    stat_weekly: "Weekly Diverted",
    stat_monthly: "Monthly Est.",
    stat_landfill: "Landfill Saved",
    diy_title: "7-Day Starter Guided Composting Journey",
    diy_memory_label: "Memory Trick",
    diy_memory_text: "H-L-L-T-W-H = Holes, Layer, Load, Top, Weekly mix, Harvest",
    diy_fert_title: "Use Compost as Plant Fertiliser",
    diy_watch_btn: "Watch video",
    diy_done_label: "Complete Day Task"
  },
  kn: {
    portal_title: "ಪ್ರಾಜೆಕ್ಟ್ 40 ಪೋರ್ಟಲ್",
    portal_subtitle: "ಸಮುದಾಯ ನವೀಕರಿಸಬಹುದಾದ ಇಂಧನ ಮತ್ತು ತ್ಯಾಜ್ಯದಿಂದ ಇಂಧನ ಜಾಲ",
    login_save_btn: "ಪ್ರಗತಿ ಉಳಿಸಲು ಲಾಗಿನ್ ಮಾಡಿ",
    nav_solar: "ಸೌರ ಮತ್ತು ಮುಖಪುಟ",
    nav_w2e: "ತ್ಯಾಜ್ಯದಿಂದ ಇಂಧನ",
    nav_coinstore: "ಕ್ವಿಜ್ ಮತ್ತು ನಾಣ್ಯ ಮಳಿಗೆ",
    quiz_coins_label: "ನಾಣ್ಯಗಳು",
    whatsapp_card_btn: "ವಾಟ್ಸಾಪ್ ಕಾರ್ಡ್ ಹಂಚಿ",
    green_points: "ಹಸಿರು ಅಂಕಗಳು",
    day_streak_label: "ದಿನಗಳ ಸರಣಿ",
    savings_jar_title: "ಡಿಜಿಟಲ್ ಉಳಿತಾಯ ಜಾರ್ ಮತ್ತು ಬಿಲ್ ಕೌಂಟ್‌ಡೌನ್",
    streak_card_title: "7-ದಿನಗಳ ಕಾಂಪೋಸ್ಟ್ ಮತ್ತು ಇಂಧನ ಸರಣಿ",
    pwa_reminder_msg: "5-ಸೆಕೆಂಡ್ ಪರಿಶೀಲನೆ: ಇಂದು ಹಸಿ ತ್ಯಾಜ್ಯವನ್ನು ಹಸಿರು ಡಬ್ಬಿಗೆ ಹಾಕಿದ್ದೀರಾ?",
    micro_bar_label: "10-ಸೆಕೆಂಡ್ ಹಸಿ ತ್ಯಾಜ್ಯ ದಾಖಲೆ:",
    ai_bot_btn: "AI ತ್ಯಾಜ್ಯ ಬಾಟ್",
    tab_tracker: "1. ತ್ಯಾಜ್ಯ ದಾಖಲೆ",
    tab_community: "2. ಗ್ರೀನ್ ಪಾಡ್ಸ್ ಜಾಲ",
    tab_calculator: "3. W2E ಕ್ಯಾಲ್ಕುಲೇಟರ್",
    tab_map: "4. ಹತ್ತಿರದ ಕೇಂದ್ರಗಳು",
    tab_guide: "5. ಸುಲಭ ಮಾರ್ಗದರ್ಶಿ",
    tab_diy: "6. 7-ದಿನದ DIY ಕಾಂಪೋಸ್ಟ್",
    tab_rewards: "7. ಲೀಡರ್‌ಬೋರ್ಡ್",
    tab_assistant: "8. AI ಸಹಾಯಕ",
    tab_coinstore: "9. ಕ್ವಿಜ್ ಮತ್ತು ನಾಣ್ಯ ಮಳಿಗೆ",
    log_waste_title: "ದೈನಂದಿನ ಹಸಿ ತ್ಯಾಜ್ಯವನ್ನು ದಾಖಲಿಸಿ",
    log_waste_sub: "ಅಥವಾ ಕೆಳಗಿನ 1-ಟ್ಯಾಪ್ ಬಾರ್ ಬಳಸಿ 10 ಸೆಕೆಂಡ್‌ನಲ್ಲಿ ದಾಖಲಿಸಿ",
    waste_qty_label: "ಅಂದಾಜು ಹಸಿ ತ್ಯಾಜ್ಯ (ಕೆಜಿ)",
    waste_type_label: "ತ್ಯಾಜ್ಯದ ವಿಧ",
    facility_avail_label: "ನಿಮ್ಮ ಮನೆ ಮತ್ತು ಸ್ಥಳಾವಕಾಶ",
    disposal_action_label: "ತ್ಯಾಜ್ಯವನ್ನು ಹೇಗೆ ನಿರ್ವಹಿಸಲಾಗಿದೆ?",
    save_entry_btn: "ಇಂದಿನ ತ್ಯಾಜ್ಯ ದಾಖಲಿಸಿ",
    stat_weekly: "ವಾರದ ತ್ಯಾಜ್ಯ",
    stat_monthly: "ಮಾಸಿಕ ಅಂದಾಜು",
    stat_landfill: "ಭೂಭರ್ತಿ ತಡೆ",
    diy_title: "7-ದಿನಗಳ ಮನೆಯಲ್ಲೇ ಕಾಂಪೋಸ್ಟ್ ಮಾರ್ಗದರ್ಶಿ ಪಯಣ",
    diy_memory_label: "ನೆನಪಿಡುವ ಸುಲಭ ಸೂತ್ರ",
    diy_memory_text: "H-L-L-T-W-H = ರಂಧ್ರಗಳು, ಒಣ ಪದರ, ಹಸಿ ತ್ಯಾಜ್ಯ, ಮುಚ್ಚುವಿಕೆ, ವಾರಕ್ಕೊಮ್ಮೆ ಕಲಕುವುದು, ಗೊಬ್ಬರ ಸಂಗ್ರಹ",
    diy_fert_title: "ಕಾಂಪೋಸ್ಟ್ ಅನ್ನು ಗಿಡಗಳಿಗೆ ಗೊಬ್ಬರವಾಗಿ ಬಳಸಿ",
    diy_watch_btn: "ವೀಡಿಯೊ ನೋಡಿ",
    diy_done_label: "ಪೂರ್ಣಗೊಂಡಿದೆ"
  },
  hi: {
    portal_title: "प्रोजेक्ट 40 पोर्टल",
    portal_subtitle: "सामुदायिक नवीकरणीय ऊर्जा और कचरे से ऊर्जा नेटवर्क",
    login_save_btn: "प्रगति सहेजने के लिए लॉगिन करें",
    nav_solar: "सौर और मुख्य पोर्टल",
    nav_w2e: "कचरे से ऊर्जा",
    nav_coinstore: "क्विज़ और कॉइन स्टोर",
    quiz_coins_label: "कॉइन्स",
    whatsapp_card_btn: "RWA कार्ड साझा करें",
    green_points: "ग्रीन पॉइंट्स",
    day_streak_label: "दिन की स्ट्रीक",
    savings_jar_title: "डिजिटल बचत जार और बिल काउंटडाउन",
    streak_card_title: "7-दिवसीय खाद और ऊर्जा स्ट्रीक",
    pwa_reminder_msg: "5-सेकंड जांच: क्या आज गीला कचरा हरे डिब्बे में डाला गया?",
    micro_bar_label: "10-सेकंड गीला कचरा लॉग:",
    ai_bot_btn: "AI कचरा बॉट",
    tab_tracker: "1. कचरा ट्रैकर",
    tab_community: "2. ग्रीन पॉड्स नेटवर्क",
    tab_calculator: "3. W2E कैलकुलेटर",
    tab_map: "4. नजदीकी केंद्र",
    tab_guide: "5. आसान गाइड",
    tab_diy: "6. 7-दिवसीय DIY खाद",
    tab_rewards: "7. लीडरबोर्ड",
    tab_assistant: "8. AI सहायक",
    tab_coinstore: "9. क्विज़ और कॉइन स्टोर",
    log_waste_title: "दैनिक रसोई गीला कचरा दर्ज करें",
    log_waste_sub: "या नीचे दिए गए 1-टैप बार से 10 सेकंड में दर्ज करें",
    waste_qty_label: "अनुमानित गीला कचरा (किग्रा)",
    waste_type_label: "कचरे का प्रकार",
    facility_avail_label: "आपका घर और उपलब्ध स्थान",
    disposal_action_label: "कचरे का निपटान कैसे किया गया?",
    save_entry_btn: "आज का कचरा सहेजें",
    stat_weekly: "साप्ताहिक बचत",
    stat_monthly: "मासिक अनुमान",
    stat_landfill: "लैंडफिल बचाव",
    diy_title: "7-दिवसीय स्टार्टर गाइडेड कम्पोस्टिंग यात्रा",
    diy_memory_label: "याद रखने की आसान ट्रिक",
    diy_memory_text: "H-L-L-T-W-H = छेद (Holes), सूखी परत (Layer), गीला कचरा (Load), ढकना (Top), साप्ताहिक मिलाना (Weekly mix), खाद निकालना (Harvest)",
    diy_fert_title: "पौधों की खाद के रूप में उपयोग करें",
    diy_watch_btn: "वीडियो देखें",
    diy_done_label: "पूरा हुआ"
  }
};

let currentLang = 'en';
let diyVideoLoaded = false;

function changeLanguage(lang) {
  currentLang = lang;
  ['en', 'kn', 'hi'].forEach((l) => {
    const btn = document.getElementById(`lang-${l}`);
    if (!btn) return;
    btn.className =
      l === lang
        ? 'px-2.5 py-1.5 rounded-lg bg-white text-green-800 transition'
        : 'px-2.5 py-1.5 rounded-lg text-white hover:bg-white/10 transition';
  });

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (i18n[lang] && i18n[lang][key]) {
      el.textContent = i18n[lang][key];
    }
  });

  renderDIYJourney();
  renderQuizQuestion();
  if (diyVideoLoaded) loadDIYVideo(true);
}

// 2. PERSISTENT STATE (localStorage + P40CloudSync Firestore Adapter)
const STORAGE_KEYS = {
  USER: 'p40_user_profile',
  LOGS: 'p40_waste_logs',
  PODS: 'p40_green_pods',
  VERIFIED: 'p40_verified_codes',
  DIY: 'p40_diy_progress',
  JAR: 'p40_savings_jar',
  STREAK: 'p40_habit_streak',
  STORE: 'p40_coin_store_state',
  REMINDER: 'p40_pwa_reminder'
};

let currentUser = JSON.parse(localStorage.getItem(STORAGE_KEYS.USER)) || {
  name: 'Guest Household',
  email: 'local@device',
  category: 'Individual Household',
  points: 35,
  coins: 60,
  isLoggedIn: false
};

let wasteLogs = JSON.parse(localStorage.getItem(STORAGE_KEYS.LOGS)) || [
  { date: '2026-12-08', type: 'Vegetable & Fruit Peels', qty: 1.1, action: 'Put in DIY Bin' },
  { date: '2026-12-09', type: 'Leftover Cooked Food & Rice', qty: 0.9, action: 'Put in DIY Bin' },
  { date: '2026-12-10', type: 'Family Basket (1-Tap)', qty: 1.2, action: 'Handed to Collector' },
  { date: '2026-12-11', type: 'Tea Grounds & Peels', qty: 1.0, action: 'Put in DIY Bin' }
];

// Cooperative Green Pods (5-to-10 households, privacy-safe aliases)
let podData = JSON.parse(localStorage.getItem(STORAGE_KEYS.PODS)) || {
  activePodId: 'block_a',
  pods: {
    block_a: {
      name: 'Block A Green Pod (7 Homes)',
      weeklyTarget: 50,
      baseWeeklyKg: 34.3,
      bonusBoostKg: 0,
      energyPledges: 14,
      kudos: { lane: 12, champ: 9, hero: 15 },
      recentFeed: [
        'Flat 204 sent "Compost Champ 🏆" to the pod!',
        'Flat 101 sent "Thanks for keeping our lane clean! 🌟"'
      ],
      members: [
        { name: 'Flat 101 (Ground Floor)', qty: 1.0, status: 'Active Segregator' },
        { name: 'Flat 104 (1st Floor)', qty: 1.5, status: 'Active Segregator' },
        { name: 'Flat 202 (2nd Floor)', qty: 1.2, status: 'Compost Champ' },
        { name: 'Flat 204 (2nd Floor)', qty: 1.1, status: 'Active Segregator' },
        { name: 'Flat 301 (3rd Floor)', qty: 1.3, status: 'Active Segregator' }
      ]
    },
    ward_12: {
      name: 'Ward 12 Street Team (6 Homes)',
      weeklyTarget: 50,
      baseWeeklyKg: 29.0,
      bonusBoostKg: 0,
      energyPledges: 11,
      kudos: { lane: 8, champ: 14, hero: 10 },
      recentFeed: [
        'House #14 sent "Green Streak Hero 🌱" to Ward 12!'
      ],
      members: [
        { name: 'House #04 (East Lane)', qty: 1.4, status: 'Active Segregator' },
        { name: 'House #09 (East Lane)', qty: 1.2, status: 'Active Segregator' },
        { name: 'House #14 (Main Cross)', qty: 1.8, status: 'Compost Champ' },
        { name: 'House #21 (West Corner)', qty: 1.1, status: 'Active Segregator' }
      ]
    }
  }
};

// Digital Savings Jar State
let jarState = JSON.parse(localStorage.getItem(STORAGE_KEYS.JAR)) || {
  compostRupees: 180,
  energyRupees: 60,
  goalAmount: 500,
  goalTitle: 'Save ₹500 for terrace garden pots'
};

// 7-Day Streak + 2 Sunday Grace Passes State
let streakState = JSON.parse(localStorage.getItem(STORAGE_KEYS.STREAK)) || {
  streakCount: 4,
  gracePasses: 2,
  days: [
    { label: 'Mon', status: 'done' },
    { label: 'Tue', status: 'done' },
    { label: 'Wed', status: 'grace' },
    { label: 'Thu', status: 'done' },
    { label: 'Fri', status: 'done' },
    { label: 'Sat', status: 'pending' },
    { label: 'Sun', status: 'pending' }
  ]
};

// Extended p40_diy_progress for the 7-Day Starter Guided Journey
let diyProgress = JSON.parse(localStorage.getItem(STORAGE_KEYS.DIY)) || {
  unlockedDay: 3, // Starts at Day 3 unlocked for immediate engagement; user can unlock next days!
  completedDays: [true, true, false, false, false, false, false],
  certifiedUnlocked: false
};
// Backward compatibility if older p40_diy_progress schema existed
if (!Array.isArray(diyProgress.completedDays)) {
  diyProgress = {
    unlockedDay: 3,
    completedDays: [true, true, false, false, false, false, false],
    certifiedUnlocked: false
  };
}

// Non-Cash Quiz Coin Store Unlocks & Equipped Cosmetics
let storeState = JSON.parse(localStorage.getItem(STORAGE_KEYS.STORE)) || {
  unlocked: [],
  equippedFrame: '',
  equippedTitle: '',
  answeredQuizIds: []
};

let verifiedCodes = JSON.parse(localStorage.getItem(STORAGE_KEYS.VERIFIED)) || [];
let microDestination = 'Put in DIY Bin';

function saveAllState(collection = 'user_state') {
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(currentUser));
  localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(wasteLogs));
  localStorage.setItem(STORAGE_KEYS.PODS, JSON.stringify(podData));
  localStorage.setItem(STORAGE_KEYS.JAR, JSON.stringify(jarState));
  localStorage.setItem(STORAGE_KEYS.STREAK, JSON.stringify(streakState));
  localStorage.setItem(STORAGE_KEYS.DIY, JSON.stringify(diyProgress));
  localStorage.setItem(STORAGE_KEYS.STORE, JSON.stringify(storeState));

  if (window.P40CloudSync) {
    window.P40CloudSync.enqueueSync(collection, currentUser.email || 'guest', {
      user: currentUser,
      jar: jarState,
      streak: streakState,
      diy: diyProgress,
      store: storeState
    });
  }
}

// 3. AUTHENTICATION & HEADER UI
function openAuthModal() {
  document.getElementById('authModal').classList.remove('hidden');
}
function closeAuthModal() {
  document.getElementById('authModal').classList.add('hidden');
}

function handleUserLogin(e) {
  e.preventDefault();
  const name = document.getElementById('loginName').value.trim();
  const email = document.getElementById('loginEmail').value.trim();
  const category = document.getElementById('loginCategory').value;

  currentUser.name = name;
  currentUser.email = email;
  currentUser.category = category;
  currentUser.isLoggedIn = true;
  saveAllState('users');
  updateAuthUI();
  closeAuthModal();
}

function logoutUser() {
  currentUser.isLoggedIn = false;
  currentUser.name = 'Guest Household';
  saveAllState('users');
  updateAuthUI();
}

function updateAuthUI() {
  document.getElementById('displayUserName').textContent = currentUser.name;
  document.getElementById('displayUserType').textContent = currentUser.category;
  document.getElementById('displayGreenPoints').textContent = currentUser.points;
  document.getElementById('headerCoinCount').textContent = currentUser.coins;
  document.getElementById('storeCoinBalance').textContent = currentUser.coins;
  document.getElementById('displayStreakCount').textContent = streakState.streakCount;
  document.getElementById('gracePassesLeft').textContent = streakState.gracePasses;

  const headerBtn = document.getElementById('headerLoginBtn');
  const logoutBtn = document.getElementById('logoutBtn');
  if (currentUser.isLoggedIn) {
    headerBtn.innerHTML = `<i class="fa-solid fa-user-check"></i> <span>${currentUser.name}</span>`;
    logoutBtn.classList.remove('hidden');
  } else {
    headerBtn.innerHTML = `<i class="fa-solid fa-user-check"></i> <span data-i18n="login_save_btn">${i18n[currentLang].login_save_btn}</span>`;
    logoutBtn.classList.add('hidden');
  }

  // Apply unlocked Cosmetic Frame & Title
  const chip = document.getElementById('userProfileChip');
  chip.classList.remove('frame-golden-banyan', 'frame-solar-lotus');
  if (storeState.equippedFrame === 'frame_banyan') chip.classList.add('frame-golden-banyan');
  if (storeState.equippedFrame === 'frame_lotus') chip.classList.add('frame-solar-lotus');

  const titleBadge = document.getElementById('displayUserTitleBadge');
  if (storeState.equippedTitle) {
    titleBadge.textContent = storeState.equippedTitle;
    titleBadge.classList.remove('hidden');
  } else {
    titleBadge.classList.add('hidden');
  }

  // Apply unlocked Power-Ups UI
  applyUnlockedPowerUpsUI();
  renderLeaderboard();
}

function addGreenPoints(pts) {
  currentUser.points += pts;
  saveAllState('points');
  updateAuthUI();
}

function addQuizCoins(coins) {
  currentUser.coins += coins;
  saveAllState('coins');
  updateAuthUI();
}

// 4. NAVIGATION LOGIC
function switchMainModule(mod) {
  document.getElementById('module-overview').classList.toggle('hidden', mod !== 'overview');
  document.getElementById('module-w2e').classList.toggle('hidden', mod !== 'w2e');

  document.getElementById('nav-overview').className =
    mod === 'overview'
      ? 'px-3.5 py-2 rounded-xl tab-active flex items-center gap-2 whitespace-nowrap transition'
      : 'px-3.5 py-2 rounded-xl text-green-100 hover:bg-white/10 flex items-center gap-2 whitespace-nowrap transition';

  document.getElementById('nav-w2e').className =
    mod === 'w2e'
      ? 'px-3.5 py-2 rounded-xl tab-active flex items-center gap-2 whitespace-nowrap transition'
      : 'px-3.5 py-2 rounded-xl text-green-100 hover:bg-white/10 flex items-center gap-2 whitespace-nowrap transition';
}

let mapInitialized = false;

function switchSubTab(tab) {
  const tabs = ['tracker', 'community', 'calculator', 'map', 'guide', 'diy', 'rewards', 'assistant', 'coinstore'];
  tabs.forEach((t) => {
    const viewEl = document.getElementById(`view-${t}`);
    const btn = document.getElementById(`subtab-${t}`);
    if (viewEl) viewEl.classList.toggle('hidden', t !== tab);
    if (btn) {
      btn.className =
        t === tab
          ? 'subtab-active px-4 py-3.5 flex items-center gap-2 whitespace-nowrap transition'
          : 'px-4 py-3.5 text-slate-600 hover:bg-slate-50 flex items-center gap-2 whitespace-nowrap transition';
    }
  });

  if (tab === 'map' && !mapInitialized) {
    initLeafletMap();
    mapInitialized = true;
  }
  if (tab === 'diy') renderDIYJourney();
  if (tab === 'coinstore') renderQuizQuestion();
}

// 5. 10-SECOND DAILY STREAK & MICRO-LOG FLOATING BAR
function setMicroDestination(dest) {
  microDestination = dest;
  const diyBtn = document.getElementById('destBtn-diy');
  const colBtn = document.getElementById('destBtn-collector');
  if (dest === 'Put in DIY Bin') {
    diyBtn.className = 'px-2.5 py-1 rounded-lg bg-green-700 text-white transition whitespace-nowrap';
    colBtn.className = 'px-2.5 py-1 rounded-lg text-slate-700 hover:bg-white transition whitespace-nowrap';
  } else {
    colBtn.className = 'px-2.5 py-1 rounded-lg bg-green-700 text-white transition whitespace-nowrap';
    diyBtn.className = 'px-2.5 py-1 rounded-lg text-slate-700 hover:bg-white transition whitespace-nowrap';
  }
}

function quickMicroLog(kg, presetName) {
  const today = new Date().toISOString().split('T')[0];
  wasteLogs.push({
    date: today,
    type: `${presetName} (${kg} kg)`,
    qty: kg,
    action: microDestination
  });

  // Update Savings Jar (₹40/kg fertiliser offset when composted/diverted)
  const rupeesEarned = Math.round(kg * 40);
  jarState.compostRupees += rupeesEarned;

  // Update Streak (mark next pending day complete)
  const pendingIdx = streakState.days.findIndex((d) => d.status === 'pending');
  if (pendingIdx !== -1) {
    streakState.days[pendingIdx].status = 'done';
    streakState.streakCount += 1;
  }

  // Add to active Green Pod weekly total
  const activePod = podData.pods[podData.activePodId];
  if (activePod) {
    activePod.baseWeeklyKg = +(activePod.baseWeeklyKg + kg).toFixed(1);
  }

  // Instant +5 Green Points
  currentUser.points += 5;

  saveAllState('micro_logs');
  updateAuthUI();
  renderWasteTracker();
  renderSavingsJar();
  renderStreakTracker();
  renderGreenPod();

  // Play Progress Ring Feedback Overlay
  showMicroLogRingAnimation(kg, rupeesEarned);
}

function showMicroLogRingAnimation(kg, rupeesEarned) {
  const overlay = document.getElementById('microLogRingOverlay');
  const circle = document.getElementById('microRingCircle');
  document.getElementById('microLogOverlayTitle').textContent = `Logged ${kg.toFixed(1)} kg (${microDestination})`;
  document.getElementById('microLogOverlaySub').textContent = `+₹${rupeesEarned} Jar Savings • +5 Green Points • Streak 🔥`;

  circle.style.strokeDashoffset = '213.6';
  overlay.classList.remove('hidden');

  requestAnimationFrame(() => {
    circle.style.strokeDashoffset = '0';
  });

  setTimeout(() => {
    overlay.classList.add('hidden');
  }, 1650);
}

function renderStreakTracker() {
  const grid = document.getElementById('streakDaysGrid');
  if (!grid) return;

  grid.innerHTML = streakState.days
    .map((d) => {
      if (d.status === 'done') {
        return `
          <div class="bg-green-100 border border-green-400 rounded-xl py-2 px-1">
            <p class="text-[10px] font-bold text-green-900">${d.label}</p>
            <p class="text-sm mt-0.5">✅</p>
          </div>`;
      }
      if (d.status === 'grace') {
        return `
          <div class="bg-sky-100 border border-sky-400 rounded-xl py-2 px-1" title="Sunday Grace Pass Protected">
            <p class="text-[10px] font-bold text-sky-900">${d.label}</p>
            <p class="text-sm mt-0.5">🛡️</p>
          </div>`;
      }
      return `
        <div class="bg-slate-50 border border-slate-200 rounded-xl py-2 px-1">
          <p class="text-[10px] font-semibold text-slate-500">${d.label}</p>
          <p class="text-sm mt-0.5 text-slate-300">⚪</p>
        </div>`;
    })
    .join('');

  document.getElementById('displayStreakCount').textContent = streakState.streakCount;
  document.getElementById('gracePassesLeft').textContent = streakState.gracePasses;
}

function useGracePass() {
  if (streakState.gracePasses <= 0) {
    alert('No Sunday Grace Passes left this month! You can redeem extra Grace Passes in the Quiz & Coin Store.');
    return;
  }
  const pendingIdx = streakState.days.findIndex((d) => d.status === 'pending');
  if (pendingIdx === -1) {
    alert('All 7 days in your current week are already completed or protected!');
    return;
  }
  streakState.gracePasses -= 1;
  streakState.days[pendingIdx].status = 'grace';
  streakState.streakCount += 1;
  saveAllState('streak');
  renderStreakTracker();
}

// 6. DIGITAL SAVINGS JAR & BILL COUNTDOWN (CHART.JS RING + SVG JAR)
let savingsRingChart = null;

function handleJarGoalChange() {
  const val = document.getElementById('jarGoalSelect').value;
  const customBox = document.getElementById('jarCustomGoalBox');
  if (val.startsWith('custom')) {
    customBox.classList.remove('hidden');
    return;
  }
  customBox.classList.add('hidden');
  const [amt, title] = val.split('|');
  jarState.goalAmount = parseInt(amt, 10) || 500;
  jarState.goalTitle = title;
  saveAllState('jar');
  renderSavingsJar();
}

function saveCustomJarGoal() {
  const title = document.getElementById('customGoalTitle').value.trim() || 'Custom Household Goal';
  const amt = parseInt(document.getElementById('customGoalAmount').value, 10) || 600;
  jarState.goalTitle = `${title} (₹${amt})`;
  jarState.goalAmount = amt;
  document.getElementById('jarCustomGoalBox').classList.add('hidden');
  saveAllState('jar');
  renderSavingsJar();
}

function logJarEnergySaving(type, amount) {
  jarState.energyRupees += amount;
  currentUser.points += 5;
  const activePod = podData.pods[podData.activePodId];
  if (activePod) activePod.energyPledges += 1;

  saveAllState('jar');
  updateAuthUI();
  renderSavingsJar();
  renderGreenPod();
  showMicroLogRingAnimation(type === 'solar' ? 2.0 : 0.5, amount);
}

function renderSavingsJar() {
  const totalSaved = jarState.compostRupees + jarState.energyRupees;
  const target = jarState.goalAmount || 500;
  const pct = Math.min(100, Math.round((totalSaved / target) * 100));
  const remaining = Math.max(0, target - totalSaved);

  // Total wet waste kg diverted across logs
  const totalKg = wasteLogs.reduce((sum, item) => sum + item.qty, 0);
  const co2Saved = (totalKg * 0.8).toFixed(1);

  document.getElementById('jarActiveGoalLabel').textContent = `Goal: ${jarState.goalTitle}`;
  document.getElementById('jarTotalRupees').textContent = totalSaved;
  document.getElementById('jarTargetRupees').textContent = target;
  document.getElementById('jarCompostRupees').textContent = jarState.compostRupees;
  document.getElementById('jarEnergyRupees').textContent = jarState.energyRupees;
  document.getElementById('jarMonthlyCo2').textContent = co2Saved;
  document.getElementById('jarCountdownBar').style.width = `${pct}%`;

  document.getElementById('jarRemainingText').textContent =
    remaining === 0
      ? '🎉 Milestone Reached! Select a new household goal above.'
      : `₹${remaining} remaining to reach your milestone!`;

  // Update SVG Jar Liquid Height (Max height = 112px, bottom Y = 140)
  const liquidHeight = Math.max(12, Math.round((pct / 100) * 112));
  const liquidY = 140 - liquidHeight;
  const rect = document.getElementById('jarLiquidRect');
  if (rect) {
    rect.setAttribute('y', liquidY);
    rect.setAttribute('height', liquidHeight);
  }
  document.getElementById('jarSvgRupeeText').textContent = `₹${totalSaved}`;
  document.getElementById('jarSvgPctText').textContent = `${pct}% FULL`;

  // Chart.js Milestone Ring
  const canvas = document.getElementById('savingsMilestoneRingCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (savingsRingChart) savingsRingChart.destroy();

  savingsRingChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      datasets: [
        {
          data: [pct, 100 - pct],
          backgroundColor: ['#15803d', '#e2e8f0'],
          borderWidth: 0
        }
      ]
    },
    options: {
      cutout: '72%',
      responsive: true,
      maintainAspectRatio: true,
      plugins: { legend: { display: false }, tooltip: { enabled: false } }
    }
  });
}

// 7. GENTLE LOCAL PWA REMINDER & 1-CLICK WHATSAPP SUMMARY CARD
function enablePwaReminder() {
  const timeVal = document.getElementById('pwaReminderTime').value || '20:30';
  localStorage.setItem(STORAGE_KEYS.REMINDER, timeVal);
  document.getElementById('reminderStatusText').textContent = `✅ Reminder scheduled daily at ${timeVal}: "Quick 5-sec check: Did wet waste go into the green bin today?"`;

  if ('Notification' in window && Notification.permission !== 'granted' && Notification.permission !== 'denied') {
    Notification.requestPermission().then((perm) => {
      if (perm === 'granted') {
        new Notification('Project 40 Daily Reminder Enabled', {
          body: `We will gently remind you at ${timeVal}: Did wet waste go into the green bin today?`
        });
      }
    });
  }
}

function triggerTestReminder() {
  document.getElementById('pwaReminderToast').classList.remove('hidden');
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification('Project 40 • 5-Sec Check', {
      body: 'Quick 5-sec check: Did wet waste go into the green bin today?'
    });
  }
}

function dismissPwaToast() {
  document.getElementById('pwaReminderToast').classList.add('hidden');
}

function openWhatsappCardModal() {
  document.getElementById('whatsappCardModal').classList.remove('hidden');
  renderWhatsappSummaryCanvas();
}

function closeWhatsappCardModal() {
  document.getElementById('whatsappCardModal').classList.add('hidden');
}

function renderWhatsappSummaryCanvas() {
  const canvas = document.getElementById('whatsappSummaryCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const totalKg = wasteLogs.reduce((sum, l) => sum + l.qty, 0).toFixed(1);
  const co2Kg = (parseFloat(totalKg) * 0.8).toFixed(1);
  const totalSaved = jarState.compostRupees + jarState.energyRupees;
  const titleText = storeState.equippedTitle ? ` • ${storeState.equippedTitle}` : '';
  const certText = diyProgress.certifiedUnlocked ? '🏅 Certified Home Composter' : `🔥 ${streakState.streakCount}-Day Eco Streak`;

  // Background Gradient
  const grad = ctx.createLinearGradient(0, 0, 800, 440);
  grad.addColorStop(0, '#064e3b');
  grad.addColorStop(0.55, '#15803d');
  grad.addColorStop(1, '#0f766e');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 800, 440);

  // Decorative Border
  ctx.strokeStyle = 'rgba(190, 242, 100, 0.45)';
  ctx.lineWidth = 4;
  ctx.strokeRect(18, 18, 764, 404);

  // Header Badge
  ctx.fillStyle = '#bef264';
  ctx.font = 'bold 18px Inter, sans-serif';
  ctx.fillText('PROJECT 40 • COMMUNITY SUSTAINABILITY REPORT', 44, 62);

  // Household Name
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 32px Inter, sans-serif';
  ctx.fillText(`${currentUser.name}${titleText}`, 44, 108);

  ctx.fillStyle = '#dcfce7';
  ctx.font = '600 18px Inter, sans-serif';
  ctx.fillText(`${currentUser.category}  |  ${certText}`, 44, 140);

  // 3 Metric Boxes
  const boxes = [
    { label: 'WET WASTE DIVERTED', val: `${totalKg} kg`, sub: 'Kept out of landfills' },
    { label: 'EST. CO₂e PREVENTED', val: `${co2Kg} kg`, sub: 'Clean air impact' },
    { label: 'SAVINGS JAR VALUE', val: `₹${totalSaved}`, sub: 'Compost & energy offset' }
  ];

  boxes.forEach((b, i) => {
    const x = 44 + i * 242;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.fillRect(x, 172, 224, 148);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, 172, 224, 148);

    ctx.fillStyle = '#fef08a';
    ctx.font = 'bold 13px Inter, sans-serif';
    ctx.fillText(b.label, x + 16, 204);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 34px Inter, sans-serif';
    ctx.fillText(b.val, x + 16, 254);

    ctx.fillStyle = '#d1fae5';
    ctx.font = '500 14px Inter, sans-serif';
    ctx.fillText(b.sub, x + 16, 290);
  });

  // Footer Summary Line
  ctx.fillStyle = '#ecfdf5';
  ctx.font = 'bold 19px Inter, sans-serif';
  ctx.fillText(`"Our household diverted ${totalKg} kg of wet waste = ${co2Kg} kg CO₂e saved 🌱"`, 44, 372);

  ctx.fillStyle = '#a7f3d0';
  ctx.font = '500 14px Inter, sans-serif';
  ctx.fillText('Join our Apartment / Panchayat Green Pod on Project 40 Portal', 44, 402);

  // Update Shareable Caption & WhatsApp Link
  const caption = `Our household (${currentUser.name}) diverted ${totalKg} kg of wet waste this month = ${co2Kg} kg CO₂e saved 🌱 (${certText}) via Project 40 Portal!`;
  document.getElementById('whatsappCaptionPreview').textContent = caption;
  document.getElementById('whatsappDirectShareLink').href = `https://wa.me/?text=${encodeURIComponent(caption)}`;
}

function downloadWhatsappCardPng() {
  const canvas = document.getElementById('whatsappSummaryCanvas');
  const link = document.createElement('a');
  link.download = 'Project40-Household-Impact-Card.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
}

function copyWhatsappCaption() {
  const text = document.getElementById('whatsappCaptionPreview').textContent;
  navigator.clipboard.writeText(text).then(() => {
    alert('WhatsApp RWA summary message copied to clipboard!');
  });
}

// 8. SOLAR & APPLIANCE SIMULATOR (MODULE 1)
function calculateSolarEstimator() {
  const bill = parseFloat(document.getElementById('solarMonthlyBill').value) || 2500;
  const kw = Math.max(1, +(bill / 1200).toFixed(1));
  const monthlySave = Math.round(bill * 0.78);
  const annualCo2 = Math.round(kw * 1180);

  document.getElementById('solarKwOut').textContent = kw;
  document.getElementById('solarMonthlySaveOut').textContent = monthlySave.toLocaleString();
  document.getElementById('solarCo2Out').textContent = annualCo2.toLocaleString();
}

function runApplianceSimulator() {
  const fans = parseInt(document.getElementById('simBldcCount').value, 10) || 4;
  const acHrs = parseInt(document.getElementById('simAcHours').value, 10) || 2;
  document.getElementById('simBldcVal').textContent = fans;
  document.getElementById('simAcVal').textContent = acHrs;

  // 47W saved per BLDC fan * 12h * 30d + 1.5kW AC/geyser shifted * acHrs * 30d
  const fanKwh = (fans * 0.047 * 12 * 30);
  const peakKwh = (1.5 * acHrs * 30);
  const totalKwh = Math.round(fanKwh + peakKwh);
  const rupees = Math.round(totalKwh * 7.5);

  document.getElementById('simExtraKwh').textContent = totalKwh;
  document.getElementById('simExtraRupees').textContent = rupees.toLocaleString();
}

// 9. HOUSEHOLD WASTE TRACKER & CHART.JS
let wasteChartInstance = null;

function handleWasteLog(e) {
  e.preventDefault();
  const qty = parseFloat(document.getElementById('wasteQty').value);
  const type = document.getElementById('wasteType').value;
  const action = document.getElementById('wasteAction').value;
  const today = new Date().toISOString().split('T')[0];

  wasteLogs.push({ date: today, type, qty, action });
  jarState.compostRupees += Math.round(qty * 40);

  const earned = action.includes('Municipal') ? 5 : 10;
  currentUser.points += earned;

  saveAllState('waste_logs');
  updateAuthUI();
  renderWasteTracker();
  renderSavingsJar();
  updateSmartRecommendation();
}

function clearDemoLogs() {
  wasteLogs = [];
  saveAllState('waste_logs');
  renderWasteTracker();
}

function renderWasteTracker() {
  const tbody = document.getElementById('wasteLogTableBody');
  tbody.innerHTML = '';

  const recent = wasteLogs.slice(-7);
  let weeklySum = 0;

  recent
    .slice()
    .reverse()
    .forEach((log) => {
      weeklySum += log.qty;
      tbody.innerHTML += `
        <tr>
          <td class="py-2 font-medium">${log.date}</td>
          <td class="py-2">${log.type}</td>
          <td class="py-2 font-bold text-green-700">${log.qty.toFixed(1)} kg</td>
          <td class="py-2"><span class="bg-green-50 text-green-800 px-2 py-0.5 rounded text-[11px]">${log.action}</span></td>
        </tr>
      `;
    });

  const avgDaily = recent.length ? weeklySum / recent.length : 0;
  document.getElementById('weeklyTotal').textContent = weeklySum.toFixed(1);
  document.getElementById('monthlyTotal').textContent = (avgDaily * 30).toFixed(1);
  document.getElementById('divertedPercent').textContent = wasteLogs.length ? '100' : '0';

  const ctx = document.getElementById('householdWasteChart').getContext('2d');
  if (wasteChartInstance) wasteChartInstance.destroy();

  wasteChartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: recent.map((r) => r.date.slice(5)),
      datasets: [
        {
          label: 'Wet Waste Diverted (kg)',
          data: recent.map((r) => r.qty),
          backgroundColor: '#15803d',
          borderRadius: 6
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true } }
    }
  });
}

function updateSmartRecommendation() {
  const setup = document.getElementById('userFacilitySetup').value;
  const badge = document.getElementById('recBadge');
  const container = document.getElementById('recommendationContent');

  const recommendations = {
    small_home: {
      badge: 'Recommended: Aerobic Home Composting (Khamba / Bin)',
      cards: [
        { title: 'Equipment & Space Needed', text: '2 aerated terracotta pots or a 25L drilled plastic bucket + dry leaves/cocopeat. Needs only 2×2 ft balcony corner.' },
        { title: 'Approx. Cost & Output', text: '₹300–₹1,200 one-time setup. Produces dark compost in 45–60 days. (Household biogas is NOT advised for <15 kg/day).' },
        { title: 'Maintenance & Mistakes to Avoid', text: 'Layer 1 part wet waste with 1 part dry browns. Avoid excess water or skipping dry cover.' }
      ]
    },
    no_space: {
      badge: 'Recommended: Segregated Handover to Community / Ward Centre',
      cards: [
        { title: 'Equipment & Space Needed', text: '1 dedicated covered kitchen wet-waste caddy (5–10L) under the sink. Zero outdoor space required.' },
        { title: 'Approx. Cost & Output', text: '₹150–₹300 for a sturdy lidded bin. Feeds municipal or apartment composters, preventing landfill methane.' },
        { title: 'Maintenance & Mistakes to Avoid', text: 'Empty daily into the green collection bin without plastic bags.' }
      ]
    },
    apartment: {
      badge: 'Recommended: Shared Aerobic Composting Lanes / Tumblers',
      cards: [
        { title: 'Equipment & Space Needed', text: 'Modular mesh bins or rotary drum composters + shredder (for 50+ flats). Needs 100–250 sq.ft ventilated utility area.' },
        { title: 'Approx. Cost & Output', text: '₹15,000–₹60,000 shared across society (~₹300/flat). Generates 300–800 kg compost/month.' },
        { title: 'Maintenance & Mistakes to Avoid', text: 'Assign housekeeping staff 30 mins/day to add dry leaves & turn piles.' }
      ]
    },
    village: {
      badge: 'Recommended: Community Biogas Plant + Compost Pit',
      cards: [
        { title: 'Equipment & Space Needed', text: 'Fixed-dome biodigester (requires 50+ kg/day wet waste + cattle dung) + slurry drying beds.' },
        { title: 'Approx. Cost & Output', text: '₹60,000–₹2.5 Lakh community asset. Produces clean piped cooking gas + liquid bio-slurry.' },
        { title: 'Maintenance & Mistakes to Avoid', text: 'Requires steady daily feedstock & trained operator. Keep non-biodegradables strictly out.' }
      ]
    }
  };

  const selected = recommendations[setup];
  badge.textContent = selected.badge;
  container.innerHTML = selected.cards
    .map(
      (c) => `
      <div class="bg-white/90 border border-emerald-200/80 rounded-xl p-4 shadow-2xs">
        <h4 class="font-bold text-emerald-950 mb-1.5">${c.title}</h4>
        <p class="text-slate-700 leading-relaxed">${c.text}</p>
      </div>`
    )
    .join('');
}

// 10. APARTMENT / STREET RELAY (COOPERATIVE GREEN PODS)
function switchGreenPod() {
  podData.activePodId = document.getElementById('activePodSelect').value;
  saveAllState('pods');
  renderGreenPod();
}

function sendPodEncouragement(badgeText) {
  const pod = podData.pods[podData.activePodId];
  if (!pod) return;

  if (badgeText.includes('lane')) pod.kudos.lane += 1;
  else if (badgeText.includes('Champ')) pod.kudos.champ += 1;
  else pod.kudos.hero += 1;

  pod.recentFeed.unshift(`${currentUser.name} sent "${badgeText}" to ${pod.name}!`);
  if (pod.recentFeed.length > 6) pod.recentFeed.pop();

  currentUser.points += 2;
  saveAllState('pods');
  updateAuthUI();
  renderGreenPod();
}

function addCommunityHouse(e) {
  e.preventDefault();
  const pod = podData.pods[podData.activePodId];
  const name = document.getElementById('newHouseName').value.trim();
  const qty = parseFloat(document.getElementById('newHouseQty').value);
  pod.members.push({ name, qty, status: 'Active Segregator' });
  pod.baseWeeklyKg = +(pod.baseWeeklyKg + qty * 7).toFixed(1);

  document.getElementById('newHouseName').value = '';
  document.getElementById('newHouseQty').value = '';
  saveAllState('pods');
  renderGreenPod();
}

function renderGreenPod() {
  const pod = podData.pods[podData.activePodId];
  if (!pod) return;

  const totalWeekly = +(pod.baseWeeklyKg + pod.bonusBoostKg).toFixed(1);
  const pct = Math.min(100, Math.round((totalWeekly / pod.weeklyTarget) * 100));
  const remaining = Math.max(0, +(pod.weeklyTarget - totalWeekly).toFixed(1));

  document.getElementById('podHeaderName').textContent = `${pod.name} • Weekly Relay Goal`;
  document.getElementById('podWeeklyKg').textContent = totalWeekly;
  document.getElementById('podWeeklyTarget').textContent = pod.weeklyTarget;
  document.getElementById('podEnergyPledges').textContent = pod.energyPledges;
  document.getElementById('podWeeklyMeterBar').style.width = `${pct}%`;

  document.getElementById('podMeterSubtext').textContent =
    remaining === 0
      ? '🎉 Weekly Pod Target Achieved! Shared compost batch on track.'
      : `${remaining} kg more needed by Sunday to hit the ${pod.weeklyTarget} kg Pod Compost/Biogas Target!`;

  const bonusBadge = document.getElementById('podBonusBadge');
  if (pod.bonusBoostKg > 0) {
    bonusBadge.textContent = `+${pod.bonusBoostKg} kg Coin Booster Active!`;
    bonusBadge.classList.remove('hidden');
  } else {
    bonusBadge.classList.add('hidden');
  }

  document.getElementById('kudosCount1').textContent = pod.kudos.lane;
  document.getElementById('kudosCount2').textContent = pod.kudos.champ;
  document.getElementById('kudosCount3').textContent = pod.kudos.hero;

  document.getElementById('podKudosFeed').innerHTML = pod.recentFeed
    .map((msg) => `<p class="flex items-center gap-1.5"><span class="text-emerald-600">●</span> <span>${msg}</span></p>`)
    .join('');

  // Render Pod Members Table & Daily Biogas Scale
  const tbody = document.getElementById('communityHouseTable');
  tbody.innerHTML = '';
  let dailySum = 0;

  pod.members.forEach((m) => {
    dailySum += m.qty;
    tbody.innerHTML += `
      <tr>
        <td class="p-2.5 font-semibold text-slate-800">${m.name}</td>
        <td class="p-2.5 font-bold text-green-700">${m.qty.toFixed(1)} kg/day</td>
        <td class="p-2.5 text-slate-600">${(m.qty * 7).toFixed(1)} kg/wk</td>
        <td class="p-2.5"><span class="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full text-[11px] font-medium">${m.status}</span></td>
      </tr>
    `;
  });

  const bioPct = Math.min(100, (dailySum / 50) * 100);
  document.getElementById('biogasProgressBar').style.width = `${bioPct}%`;
  document.getElementById('biogasThresholdText').textContent = `${dailySum.toFixed(1)} / 50 kg/day`;
  document.getElementById('communityScaleAdvice').textContent =
    dailySum >= 50
      ? `At ${dailySum.toFixed(1)} kg/day, your cluster has reached community biogas plant feedstock scale!`
      : `At ${dailySum.toFixed(1)} kg/day, shared aerobic composting is ideal. Add ${(50 - dailySum).toFixed(1)} kg/day more across neighbouring pods for biogas viability.`;
}

// 11. W2E CALCULATOR
function syncCalcSlider(val) {
  document.getElementById('calcWasteInput').value = val;
  runW2ECalculator();
}

function runW2ECalculator() {
  const daily = parseFloat(document.getElementById('calcWasteInput').value) || 0;
  if (daily <= 200) document.getElementById('calcWasteSlider').value = daily;

  const monthly = daily * 30;
  const yearly = daily * 365;
  document.getElementById('calcMonthlyWaste').textContent = monthly.toFixed(0);
  document.getElementById('calcYearlyWaste').textContent = yearly.toLocaleString();
  document.getElementById('calcCompostRange').textContent = `${(monthly * 0.2).toFixed(1)} – ${(monthly * 0.3).toFixed(1)}`;
  document.getElementById('calcBiogasTheo').textContent = (daily * 0.08).toFixed(2);
  document.getElementById('calcBiogasActual').textContent = `${(daily * 0.08 * 0.6).toFixed(2)} – ${(daily * 0.08 * 0.8).toFixed(2)}`;
  document.getElementById('calcLpgEq').textContent = `${(daily * 0.08 * 0.6 * 30 * 0.45).toFixed(1)} – ${(daily * 0.08 * 0.8 * 30 * 0.45).toFixed(1)}`;
  document.getElementById('calcCo2Saved').textContent = (monthly * 0.5).toFixed(0);
}

// 12. LEAFLET MAP
let mapObj = null;
function initLeafletMap() {
  mapObj = L.map('facilityMap').setView([12.9022, 77.5186], 13);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(mapObj);
  L.marker([12.9022, 77.5186])
    .addTo(mapObj)
    .bindPopup('<strong>Project 40 Pilot Zone</strong><br>Click "Use My Location" or search official ward DWCCs.')
    .openPopup();
}

function locateUserOnMap() {
  if (!navigator.geolocation) return alert('Geolocation not supported.');
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords;
      mapObj.setView([latitude, longitude], 14);
      L.marker([latitude, longitude]).addTo(mapObj).bindPopup('<strong>Your Current Location</strong>').openPopup();
    },
    () => alert('Please allow location permission or use the Google Maps search button.')
  );
}

// 13. EASY IMPLEMENTATION GUIDE
const guidesData = {
  household: {
    title: 'A. Individual Household Setup (Zero-Odour Balcony Composting)',
    cost: '₹300 – ₹1,200 (One-time)',
    materials: '1 terracotta pot or 25L bucket with drilled air holes, 1 tray underneath, dry leaves or cocopeat, buttermilk starter.',
    steps: [
      'Keep two small bins in the kitchen: Green for wet peels/food, Blue for dry plastic/paper.',
      'Line the bottom of your compost pot with 2 inches of dry leaves/cocopeat.',
      'Add daily kitchen wet waste and always cover with an equal handful of dry browns.',
      'Stir gently once every 4–5 days for airflow; sprinkle 2 spoons of diluted buttermilk.',
      'In 45–60 days, harvest dark, earthy-smelling compost for home pots.'
    ],
    challenges: 'Fruit flies or smell happen only if wet waste is left uncovered. Fix immediately by adding dry cocopeat/leaves.'
  },
  apartment: {
    title: 'B. Apartment Society Setup (20 to 150+ Flats)',
    cost: '₹15,000 – ₹60,000 (Shared by RWA)',
    materials: 'Aerobic composters / mesh lanes, dry leaf storage bags, weighing scale, protective gloves.',
    steps: [
      'Pass an RWA rule: 100% source segregation at flat doors—no plastic liners.',
      'Set up a shaded, ventilated composting corner (100–250 sq.ft) with a cemented floor.',
      'Mix daily wet waste with garden dry leaves/sawdust in a 1:1 volume ratio.',
      'Log daily weights on Project 40 Green Pod Network and turn piles weekly.',
      'Use harvested compost for society landscaping or distribute packets to residents.'
    ],
    challenges: 'Solve inconsistent segregation with friendly floor champions and Green Pod encouragement badges.'
  },
  village: {
    title: 'C. Village & Gram Panchayat Setup (Community Compost / Biogas)',
    cost: '₹50,000 – ₹2.5 Lakh (Panchayat / Swachh Bharat / GOBARdhan)',
    materials: 'NADEP brick compost tanks OR community biodigester (if >50 kg/day waste + cattle dung).',
    steps: [
      'Form a Village Swachhata Committee and map households, markets, and dairy cattle owners.',
      'Start with low-cost NADEP brick composting tanks if daily waste is mostly crop/kitchen waste.',
      'If 50+ kg/day of food waste + cow dung is assured, evaluate a community biogas digester.',
      'Train 1–2 local operators for daily feeding, slurry management, and safety checks.',
      'Share nutrient-rich compost/bio-slurry with local farmers.'
    ],
    challenges: 'Install separate dry-waste cages at village junctions to prevent plastic contamination.'
  }
};

function showGuideCategory(cat) {
  ['household', 'apartment', 'village'].forEach((c) => {
    const btn = document.getElementById(`guide-btn-${c}`);
    btn.className =
      c === cat
        ? 'px-4 py-2 rounded-xl bg-green-700 text-white text-xs font-bold transition'
        : 'px-4 py-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-bold transition';
  });

  const g = guidesData[cat];
  document.getElementById('guideDisplayArea').innerHTML = `
    <div class="space-y-3 text-xs sm:text-sm">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
        <h4 class="font-bold text-slate-900 text-base">${g.title}</h4>
        <span class="bg-emerald-100 text-emerald-900 font-bold px-3 py-1 rounded-full text-xs">Est. Cost: ${g.cost}</span>
      </div>
      <p class="text-slate-700"><strong>Materials Needed:</strong> ${g.materials}</p>
      <ol class="list-decimal list-inside space-y-1.5 text-slate-700">
        ${g.steps.map((s) => `<li>${s}</li>`).join('')}
      </ol>
      <div class="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900">
        <strong>Common Challenge & Fix:</strong> ${g.challenges}
      </div>
    </div>
  `;
}

// 14. 7-DAY STARTER GUIDED JOURNEY (EXTENDING p40_diy_progress)
const SEVEN_DAY_QUEST = [
  { day: 1, icon: '🪣', pts: 10, title: 'Pick Bucket & Poke Air Holes', desc: 'Take a 15–20L bucket with lid, drill 10–12 air holes on sides & base, and place a drip tray underneath.' },
  { day: 2, icon: '🍂', pts: 10, title: 'Add Base Layer of Dry Browns', desc: 'Line the bottom with 2–3 inches of dry leaves, cocopeat, or shredded cardboard to absorb moisture.' },
  { day: 3, icon: '🥬', pts: 10, title: 'First Kitchen Peel Drop & Squeeze Check', desc: 'Add chopped vegetable peels & tea grounds. Squeeze-test moisture: it should feel like a wrung-out sponge.' },
  { day: 4, icon: '⚖️', pts: 10, title: '1:1 Dry-to-Wet Carbon Cover', desc: 'Cover every wet food addition with an equal handful of dry leaves/cocopeat so fruit flies stay away.' },
  { day: 5, icon: '🔄', pts: 15, title: 'First Weekly Stir & Smell Check', desc: 'Mix the top pile gently with a stick/trowel for oxygen. If it smells sour, add 2 handfuls of dry browns.' },
  { day: 6, icon: '💧', pts: 10, title: 'Airflow & Leachate Tray Check', desc: 'Ensure side holes are unclogged and dilute any tray liquid 1:10 with water as plant tonic.' },
  { day: 7, icon: '🏅', pts: 20, title: 'Unlock Certified Home Composter!', desc: 'Complete Week-1 habit milestone to unlock your Certified Home Composter badge & +20 bonus points!' }
];

function renderDIYJourney() {
  const grid = document.getElementById('diyStepsGrid');
  if (!grid) return;

  grid.innerHTML = SEVEN_DAY_QUEST.map((item, idx) => {
    const isUnlocked = item.day <= diyProgress.unlockedDay;
    const isDone = Boolean(diyProgress.completedDays[idx]);

    if (!isUnlocked) {
      return `
        <div class="rounded-2xl border border-slate-200 bg-slate-50/90 p-4 flex flex-col justify-between gap-3 opacity-75">
          <div class="space-y-2">
            <div class="flex items-center justify-between">
              <span class="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-slate-200 text-slate-600">🔒 Day ${item.day}</span>
              <span class="text-xs font-bold text-slate-500">+${item.pts} pts</span>
            </div>
            <h5 class="font-bold text-slate-700 text-sm">${item.title}</h5>
            <p class="text-xs text-slate-500">Unlocks tomorrow (or click "+ Unlock Next Day" above to preview).</p>
          </div>
          <div class="text-[11px] font-semibold text-slate-400 pt-2 border-t border-slate-200">2-Min Bite-Sized Quest</div>
        </div>
      `;
    }

    return `
      <div class="rounded-2xl border p-4 flex flex-col justify-between gap-3 transition ${
        isDone ? 'bg-green-50 border-green-400 shadow-2xs' : 'bg-white border-emerald-200 shadow-sm'
      }">
        <div class="space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-extrabold px-2.5 py-1 rounded-lg ${
              isDone ? 'bg-green-700 text-white' : 'bg-amber-100 text-amber-900'
            }">
              Day ${item.day} ${isDone ? '✓' : '• Unlocked'}
            </span>
            <span class="text-xs font-extrabold text-green-700">+${item.pts} pts</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-xl">${item.icon}</span>
            <h5 class="font-bold text-slate-900 text-sm">${item.title}</h5>
          </div>
          <p class="text-xs text-slate-700 leading-relaxed">${item.desc}</p>
        </div>

        <label class="flex items-center gap-2 pt-2 border-t border-slate-100 cursor-pointer select-none text-xs font-bold ${
          isDone ? 'text-green-800' : 'text-slate-700'
        }">
          <input type="checkbox" ${isDone ? 'checked' : ''} onchange="toggleQuestDay(${idx})"
            class="w-4 h-4 accent-green-700 rounded cursor-pointer" />
          <span>${isDone ? 'Completed!' : i18n[currentLang].diy_done_label}</span>
        </label>
      </div>
    `;
  }).join('');

  document.getElementById('diyProgressBadge').textContent = `Day ${diyProgress.unlockedDay} / 7 Unlocked`;

  const allSevenDone = diyProgress.completedDays.every(Boolean);
  document.getElementById('diyCompletionBanner').classList.toggle('hidden', !allSevenDone);
  document.getElementById('certifiedComposterBadge').classList.toggle('hidden', !diyProgress.certifiedUnlocked);
}

function simulateNextQuestDay() {
  if (diyProgress.unlockedDay < 7) {
    diyProgress.unlockedDay += 1;
    saveAllState('diy_quest');
    renderDIYJourney();
  }
}

function toggleQuestDay(idx) {
  const wasDone = diyProgress.completedDays[idx];
  diyProgress.completedDays[idx] = !wasDone;

  if (!wasDone) {
    addGreenPoints(SEVEN_DAY_QUEST[idx].pts);
    // Auto-unlock next day upon completing current day
    if (diyProgress.unlockedDay < 7 && idx + 1 >= diyProgress.unlockedDay) {
      diyProgress.unlockedDay = idx + 2;
    }
  }

  if (diyProgress.completedDays.every(Boolean) && !diyProgress.certifiedUnlocked) {
    diyProgress.certifiedUnlocked = true;
    addGreenPoints(20);
  }

  saveAllState('diy_quest');
  renderDIYJourney();
}

function loadDIYVideo(forceReload = false) {
  const container = document.getElementById('diyVideoContainer');
  if (!container) return;
  if (diyVideoLoaded && !forceReload) {
    container.classList.remove('hidden');
    return;
  }
  container.innerHTML = `
    <div class="aspect-video w-full max-w-2xl rounded-2xl overflow-hidden border border-slate-200 bg-slate-900">
      <iframe class="w-full h-full" src="https://www.youtube-nocookie.com/embed/PASTE_VIDEO_ID"
        title="DIY Home Compost Bin Tutorial" loading="lazy" allowfullscreen></iframe>
    </div>
  `;
  container.classList.remove('hidden');
  diyVideoLoaded = true;
}

// 15. LEADERBOARD & COORDINATOR VERIFICATION
function verifyCommunityCode(e) {
  e.preventDefault();
  const code = document.getElementById('coordinatorCodeInput').value.trim().toUpperCase();
  const feedback = document.getElementById('verifyFeedback');
  feedback.classList.remove('hidden');

  if (code === 'GREEN40') {
    if (verifiedCodes.includes(code)) {
      feedback.className = 'text-xs font-semibold text-amber-700';
      feedback.textContent = 'This monthly coordinator code has already been claimed on your account.';
      return;
    }
    verifiedCodes.push(code);
    localStorage.setItem(STORAGE_KEYS.VERIFIED, JSON.stringify(verifiedCodes));
    addGreenPoints(50);
    feedback.className = 'text-xs font-semibold text-green-700';
    feedback.textContent = 'Verified! +50 Green Points awarded for confirmed community waste participation.';
  } else {
    feedback.className = 'text-xs font-semibold text-rose-600';
    feedback.textContent = 'Invalid coordinator code. Ask your apartment/ward coordinator for GREEN40.';
  }
}

function renderLeaderboard() {
  const tbody = document.getElementById('leaderboardTableBody');
  if (!tbody) return;

  const userTotalKg = wasteLogs.reduce((a, b) => a + b.qty, 0).toFixed(1);
  const frameClass =
    storeState.equippedFrame === 'frame_banyan'
      ? 'frame-golden-banyan'
      : storeState.equippedFrame === 'frame_lotus'
      ? 'frame-solar-lotus'
      : 'bg-green-50/80';

  const userTitleDisplay = storeState.equippedTitle || (diyProgress.certifiedUnlocked ? 'Certified Home Composter' : 'Active Segregator');

  const rows = [
    { name: 'Greenview Apartment Block A', waste: '420.0 kg', points: 480, badge: 'Community Champion', isUser: false },
    { name: 'Kaveri Layout Cluster (12 Homes)', waste: '310.0 kg', points: 360, badge: 'Compost Leaders', isUser: false },
    { name: `${currentUser.name} (You)`, waste: `${userTotalKg} kg`, points: currentUser.points, badge: userTitleDisplay, isUser: true },
    { name: 'Shanti Nagar Ward Group', waste: '145.0 kg', points: 190, badge: 'Eco Starter', isUser: false }
  ].sort((a, b) => b.points - a.points);

  tbody.innerHTML = rows
    .map(
      (r, idx) => `
      <tr class="${r.isUser ? `${frameClass} font-bold` : ''}">
        <td class="p-3 font-extrabold">#${idx + 1}</td>
        <td class="p-3">${r.name}</td>
        <td class="p-3 text-slate-600">${r.waste}</td>
        <td class="p-3 font-extrabold text-green-700">${r.points} pts</td>
        <td class="p-3"><span class="bg-amber-100 text-amber-900 px-2.5 py-0.5 rounded-full text-[11px] font-bold">${r.badge}</span></td>
      </tr>`
    )
    .join('');
}

// 16. MULTILINGUAL AI WASTE HELPER & BOTTOM-RIGHT FLOATING BOT
let isFloatingBotOpen = false;

function toggleFloatingBot(forceState) {
  const win = document.getElementById('floatingAiBotWindow');
  const icon = document.getElementById('floatingBotToggleIcon');
  if (!win) return;

  isFloatingBotOpen = typeof forceState === 'boolean' ? forceState : !isFloatingBotOpen;
  win.classList.toggle('hidden', !isFloatingBotOpen);
  win.classList.toggle('flex', isFloatingBotOpen);

  if (icon) {
    icon.className = isFloatingBotOpen
      ? 'fa-solid fa-chevron-down text-xs text-green-100'
      : 'fa-solid fa-chevron-up text-xs text-green-100';
  }

  if (isFloatingBotOpen) {
    const input = document.getElementById('floatingBotInput');
    if (input) setTimeout(() => input.focus(), 60);
  }
}

function appendBotConversation(query, reply) {
  // Sync conversation across both the bottom-right Floating Bot and Sub-tab 8
  const fullChatBox = document.getElementById('chatMessages');
  if (fullChatBox) {
    fullChatBox.innerHTML += `
      <div class="flex justify-end">
        <div class="bg-green-700 text-white rounded-2xl rounded-tr-none p-3 max-w-md shadow-2xs">
          <p>${query}</p>
        </div>
      </div>
      <div class="bg-white border border-slate-200 rounded-2xl rounded-tl-none p-3.5 max-w-xl shadow-2xs">
        <p class="font-bold text-green-800 text-xs mb-1">Project 40 Waste & Compost Doctor</p>
        <p class="text-slate-700 leading-relaxed">${reply}</p>
      </div>
    `;
    fullChatBox.scrollTop = fullChatBox.scrollHeight;
  }

  const floatChatBox = document.getElementById('floatingBotMessages');
  if (floatChatBox) {
    floatChatBox.innerHTML += `
      <div class="flex justify-end">
        <div class="bg-green-700 text-white rounded-2xl rounded-tr-none px-3 py-2 max-w-[82%] shadow-2xs">
          <p>${query}</p>
        </div>
      </div>
      <div class="bg-white border border-slate-200 rounded-2xl rounded-tl-none p-3 max-w-[90%] shadow-2xs">
        <p class="font-bold text-green-800 text-[11px] mb-0.5">Project 40 AI Bot</p>
        <p class="text-slate-700 leading-relaxed">${reply}</p>
      </div>
    `;
    floatChatBox.scrollTop = floatChatBox.scrollHeight;
  }
}

function askQuickQuestion(q) {
  document.getElementById('assistantInput').value = q;
  handleAssistantSubmit(new Event('submit'));
}

function askFloatingBotQuestion(q) {
  toggleFloatingBot(true);
  document.getElementById('floatingBotInput').value = q;
  handleFloatingBotSubmit(new Event('submit'));
}

function handleAssistantSubmit(e) {
  e.preventDefault();
  const input = document.getElementById('assistantInput');
  const query = input.value.trim();
  if (!query) return;

  const reply = generateWasteHelperReply(query);
  appendBotConversation(query, reply);
  input.value = '';
}

function handleFloatingBotSubmit(e) {
  e.preventDefault();
  const input = document.getElementById('floatingBotInput');
  const query = input.value.trim();
  if (!query) return;

  const reply = generateWasteHelperReply(query);
  appendBotConversation(query, reply);
  input.value = '';
}

function generateWasteHelperReply(q) {
  const text = q.toLowerCase();

  if (text.includes('white') || text.includes('fungus') || text.includes('mold')) {
    return '<strong>White Fuzzy Fungus vs. Mold:</strong> White, thread-like fuzz (actinomycetes) in aerobic compost is actually a <em>healthy sign</em> of active decomposition! Only green/black slimy mold means excess stagnant moisture—stir in dry cocopeat to aerate.';
  }
  if (text.includes('monsoon') || text.includes('leachate')) {
    return '<strong>Monsoon Moisture Fix:</strong> During rainy weeks, double your dry brown ratio (1.5 parts dry cocopeat/cardboard to 1 part wet waste), keep the bin under a roof overhang, and drain the bottom tray every 3 days.';
  }
  if (text.includes('soldier') || text.includes('bsfl') || text.includes('maggot')) {
    return '<strong>BSFL vs. Housefly Maggots:</strong> Large dark-grey segmented grubs (Black Soldier Fly Larvae) are harmless hyper-composters that eat waste 3x faster! Tiny white housefly maggots mean cooked food was left exposed—bury food under 2 inches of dry cocopeat.';
  }
  if (currentLang === 'kn' || /[ಀ-೿]/.test(q)) {
    return 'ಸರಳ ನಿಯಮ: ಹಸಿ ತ್ಯಾಜ್ಯವನ್ನು (ತರಕಾರಿ ಸಿಪ್ಪೆ, ಹಣ್ಣು, ಉಳಿದ ಅನ್ನ) ಹಸಿರು ಡಬ್ಬಿಯಲ್ಲಿ ಹಾಕಿ. ಮನೆಯಲ್ಲೇ ಕಾಂಪೋಸ್ಟ್ ಮಾಡಲು 1 ಭಾಗ ಹಸಿ ತ್ಯಾಜ್ಯಕ್ಕೆ 1 ಭಾಗ ಒಣ ಎಲೆ ಅಥವಾ ಕೋಕೋಪೀಟ್ ಸೇರಿಸಿ.';
  }
  if (currentLang === 'hi' || /[ऀ-ॿ]/.test(q)) {
    return 'आसान नियम: रसोई के गीले कचरे (सब्जी-फल के छिलके, बचा खाना) को हरे डिब्बे में रखें। खाद में बदबू रोकने के लिए गीले कचरे के बराबर सूखे पत्ते या कोकोपीट जरूर मिलाएं।';
  }
  if (text.includes('smell') || text.includes('odour') || text.includes('worm')) {
    return '<strong>Fixing Odour:</strong> Bad smell means too much moisture and too little air. Mix in 2 handfuls of dry leaves or cocopeat immediately and stir gently.';
  }
  if (text.includes('biogas')) {
    return '<strong>Biogas Suitability:</strong> Biogas digesters work reliably for clusters or villages generating <strong>50+ kg/day</strong> of wet waste. Individual homes (1–2 kg/day) get best results from aerobic pot/bucket composting.';
  }
  if (text.includes('start') || text.includes('cheap') || text.includes('begin') || text.includes('compost')) {
    return '<strong>Start Home Composting (₹300–₹500):</strong> Take a 20L bucket with air holes, line the bottom with 2 inches of dry leaves/cocopeat, add daily wet peels, and always top with an equal handful of dry browns. Harvest dark compost in 45–60 days!';
  }
  return '<strong>Quick Segregation Rule:</strong> Put vegetable peels, fruit waste, cooked leftovers, tea grounds, and flowers in the <strong>Green Wet Bin</strong>. Keep plastic, glass, foil, and sanitary items strictly separate in the <strong>Dry Bin</strong>.';
}

// 17. NON-CASH QUIZ COIN ECONOMY & 4-CATEGORY UTILITY STORE
const QUIZ_BANK = [
  {
    id: 'q1',
    q: {
      en: 'What is the ideal ratio of dry browns (leaves/cocopeat) to wet kitchen waste for odour-free home composting?',
      kn: 'ವಾಸನೆಯಿಲ್ಲದ ಮನೆ ಕಾಂಪೋಸ್ಟ್‌ಗಾಗಿ ಒಣ ಎಲೆ/ಕೋಕೋಪೀಟ್ ಮತ್ತು ಹಸಿ ತ್ಯಾಜ್ಯದ ಸರಿಯಾದ ಅನುಪಾತ ಯಾವುದು?',
      hi: 'बिना बदबू के घर पर खाद बनाने के लिए सूखे पत्तों/कोकोपीट और गीले कचरे का सही अनुपात क्या है?'
    },
    options: [
      { en: '1 part dry browns : 1 part wet waste', kn: '1 ಭಾಗ ಒಣ ಪದಾರ್ಥ : 1 ಭಾಗ ಹಸಿ ತ್ಯಾಜ್ಯ', hi: '1 भाग सूखा कचरा : 1 भाग गीला कचरा' },
      { en: 'Zero dry browns, only water', kn: 'ಒಣ ಪದಾರ್ಥ ಬೇಡ, ನೀರು ಮಾತ್ರ', hi: 'कोई सूखा कचरा नहीं, केवल पानी' },
      { en: 'Wrap wet waste in plastic bags', kn: 'ಪ್ಲಾಸ್ಟಿಕ್ ಚೀಲದಲ್ಲಿ ಕಟ್ಟಿ ಇಡುವುದು', hi: 'प्लास्टिक की थैली में लपेटना' }
    ],
    correct: 0
  },
  {
    id: 'q2',
    q: {
      en: 'What minimum daily wet waste scale is recommended for a reliable community biogas digester?',
      kn: 'ಸಮುದಾಯ ಬಯೋಗ್ಯಾಸ್ ಘಟಕಕ್ಕೆ ಕನಿಷ್ಠ ಎಷ್ಟು ದೈನಂದಿನ ಹಸಿ ತ್ಯಾಜ್ಯದ ಅಗತ್ಯವಿದೆ?',
      hi: 'सामुदायिक बायोगैस संयंत्र के लिए प्रतिदिन कम से कम कितने गीले कचरे की आवश्यकता होती है?'
    },
    options: [
      { en: '1 kg/day (1 small house)', kn: '1 ಕೆಜಿ/ದಿನ', hi: '1 किग्रा/दिन' },
      { en: '30–50+ kg/day (Apartment / Village cluster)', kn: '30–50+ ಕೆಜಿ/ದಿನ (ಅಪಾರ್ಟ್‌ಮೆಂಟ್ / ಗ್ರಾಮ)', hi: '30–50+ किग्रा/दिन (अपार्टमेंट / गाँव)' },
      { en: 'Only dry plastic bottles', kn: 'ಒಣ ಪ್ಲಾಸ್ಟಿಕ್ ಬಾಟಲಿಗಳು ಮಾತ್ರ', hi: 'केवल सूखी प्लास्टिक की बोतलें' }
    ],
    correct: 1
  },
  {
    id: 'q3',
    q: {
      en: 'How much electricity does a 28W BLDC ceiling fan save compared to an older 75W induction fan?',
      kn: 'ಹಳೆಯ 75W ಫ್ಯಾನ್‌ಗೆ ಹೋಲಿಸಿದರೆ 28W BLDC ಫ್ಯಾನ್ ಎಷ್ಟು ವಿದ್ಯುತ್ ಉಳಿಸುತ್ತದೆ?',
      hi: 'पुराने 75W पंखे की तुलना में 28W BLDC सीलिंग फैन कितनी बिजली बचाता है?'
    },
    options: [
      { en: 'Over 60% power saved (~47W per fan)', kn: '60% ಕ್ಕಿಂತ ಹೆಚ್ಚು ವಿದ್ಯುತ್ ಉಳಿತಾಯ (~47W)', hi: '60% से अधिक बिजली की बचत (~47W)' },
      { en: '0% savings', kn: 'ಯಾವುದೇ ಉಳಿತಾಯವಿಲ್ಲ', hi: 'कोई बचत नहीं' },
      { en: 'Uses double electricity', kn: 'ಎರಡು ಪಟ್ಟು ವಿದ್ಯುತ್ ಬಳಸುತ್ತದೆ', hi: 'दोगुनी बिजली खर्च करता है' }
    ],
    correct: 0
  },
  {
    id: 'q4',
    q: {
      en: 'Which item should NEVER go into a home aerobic compost bin?',
      kn: 'ಮನೆಯ ಕಾಂಪೋಸ್ಟ್ ಡಬ್ಬಿಗೆ ಯಾವುದನ್ನು ಎಂದಿಗೂ ಹಾಕಬಾರದು?',
      hi: 'घर के कम्पोस्ट बिन में इनमें से क्या कभी नहीं डालना चाहिए?'
    },
    options: [
      { en: 'Vegetable peels & tea grounds', kn: 'ತರಕಾರಿ ಸಿಪ್ಪೆ ಮತ್ತು ಚಹಾ ಪುಡಿ', hi: 'सब्जी के छिलके और चाय की पत्ती' },
      { en: 'Plastic liners, glass & batteries', kn: 'ಪ್ಲಾಸ್ಟಿಕ್, ಗಾಜು ಮತ್ತು ಬ್ಯಾಟರಿಗಳು', hi: 'प्लास्टिक, कांच और बैटरी' },
      { en: 'Crushed eggshells & dry leaves', kn: 'ಮೊಟ್ಟೆಯ ಚಿಪ್ಪು ಮತ್ತು ಒಣ ಎಲೆಗಳು', hi: 'अंडे के छिलके और सूखे पत्ते' }
    ],
    correct: 1
  }
];

let currentQuizIdx = 0;

function renderQuizQuestion() {
  const qObj = QUIZ_BANK[currentQuizIdx % QUIZ_BANK.length];
  const qEl = document.getElementById('quizQuestionText');
  const optsEl = document.getElementById('quizOptionsGrid');
  const fbEl = document.getElementById('quizFeedbackBox');
  if (!qEl || !optsEl) return;

  fbEl.classList.add('hidden');
  qEl.textContent = `Q${(currentQuizIdx % QUIZ_BANK.length) + 1}. ${qObj.q[currentLang] || qObj.q.en}`;

  optsEl.innerHTML = qObj.options
    .map(
      (opt, idx) => `
      <button type="button" onclick="answerQuiz(${idx})"
        class="text-left bg-white hover:bg-green-100 border border-green-300 rounded-xl p-3 text-xs sm:text-sm font-semibold text-slate-800 transition">
        ${String.fromCharCode(65 + idx)}. ${opt[currentLang] || opt.en}
      </button>`
    )
    .join('');
}

function answerQuiz(optIdx) {
  const qObj = QUIZ_BANK[currentQuizIdx % QUIZ_BANK.length];
  const fbEl = document.getElementById('quizFeedbackBox');
  fbEl.classList.remove('hidden');

  if (optIdx === qObj.correct) {
    addQuizCoins(15);
    fbEl.className = 'text-xs font-bold p-3 rounded-xl bg-green-100 text-green-900 border border-green-300';
    fbEl.textContent = '🎉 Correct! +15 Non-Cash Green Coins added to your balance! Click "Next Question →" to earn more.';
  } else {
    fbEl.className = 'text-xs font-bold p-3 rounded-xl bg-rose-100 text-rose-900 border border-rose-300';
    fbEl.textContent = `Not quite! The right answer is: "${qObj.options[qObj.correct][currentLang] || qObj.options[qObj.correct].en}". Try the next question!`;
  }
}

function nextQuizQuestion() {
  currentQuizIdx = (currentQuizIdx + 1) % QUIZ_BANK.length;
  renderQuizQuestion();
}

function redeemStoreItem(itemId, cost) {
  if (currentUser.coins < cost) {
    alert(`You need ${cost} Green Coins (current balance: ${currentUser.coins}). Answer a quick Eco-Quiz question above to earn +15 Coins!`);
    switchMainModule('w2e');
    switchSubTab('coinstore');
    return;
  }

  // Consumable items (can be redeemed multiple times)
  if (itemId === 'grace_pass') {
    currentUser.coins -= cost;
    streakState.gracePasses += 1;
    saveAllState('store_redeem');
    updateAuthUI();
    renderStreakTracker();
    alert('🛡️ +1 Sunday Grace Pass added! Your streak is protected.');
    return;
  }

  if (itemId === 'pod_booster') {
    currentUser.coins -= cost;
    const pod = podData.pods[podData.activePodId];
    if (pod) {
      pod.bonusBoostKg += 5;
      pod.recentFeed.unshift(`🚀 ${currentUser.name} boosted ${pod.name} with +5 kg Impact Weight!`);
    }
    saveAllState('store_redeem');
    updateAuthUI();
    renderGreenPod();
    alert('🚀 +5 kg Community Impact Weight added to your Green Pod weekly goal!');
    return;
  }

  // Permanent Unlocks / Cosmetics
  if (!storeState.unlocked.includes(itemId)) {
    currentUser.coins -= cost;
    storeState.unlocked.push(itemId);
  }

  if (itemId === 'frame_banyan' || itemId === 'frame_lotus') {
    storeState.equippedFrame = itemId;
  }
  if (itemId === 'title_zerowaste') {
    storeState.equippedTitle = 'Zero-Waste Champion';
  }
  if (itemId === 'title_pioneer') {
    storeState.equippedTitle = 'Clean Energy Pioneer';
  }
  if (itemId === 'coord_priority') {
    currentUser.points += 15;
  }

  saveAllState('store_redeem');
  updateAuthUI();
  alert('✨ Unlocked & Activated! Your new utility/perk is now active across the portal.');
}

function applyUnlockedPowerUpsUI() {
  // 1. Solar + BLDC Simulator Pack
  if (storeState.unlocked.includes('solar_sim_pack')) {
    document.getElementById('solarSimLockedView')?.classList.add('hidden');
    document.getElementById('solarSimUnlockedView')?.classList.remove('hidden');
    const lockBadge = document.getElementById('solarSimLockBadge');
    if (lockBadge) {
      lockBadge.textContent = '✅ Unlocked Power-Up';
      lockBadge.className = 'bg-green-100 text-green-900 border border-green-300 text-xs font-bold px-3 py-1 rounded-full';
    }
    const btn = document.getElementById('btn-buy-solar_sim_pack');
    if (btn) btn.textContent = 'Unlocked ✓';
  }

  // 2. Compost Doctor Diagnostic Pack (both full tab & floating bottom-right bot)
  if (storeState.unlocked.includes('compost_doctor')) {
    document.getElementById('compostDoctorPrompts')?.classList.remove('hidden');
    document.getElementById('floatingCompostDoctorBar')?.classList.remove('hidden');
    document.getElementById('unlockCompostDocBtn')?.classList.add('hidden');
    const st = document.getElementById('compostDoctorStatus');
    if (st) st.textContent = 'Active! Tap a diagnostic scenario below:';
    const btn = document.getElementById('btn-buy-compost_doctor');
    if (btn) btn.textContent = 'Unlocked ✓';
  }

  // 3. Pinned Multilingual Shortcuts Bar
  if (storeState.unlocked.includes('lang_pins')) {
    document.getElementById('pinnedShortcutsBar')?.classList.remove('hidden');
    const btn = document.getElementById('btn-buy-lang_pins');
    if (btn) btn.textContent = 'Pinned on Home ✓';
  }

  // 4. Coordinator Priority Pass
  if (storeState.unlocked.includes('coord_priority')) {
    document.getElementById('priorityVerificationBanner')?.classList.remove('hidden');
    const btn = document.getElementById('btn-buy-coord_priority');
    if (btn) btn.textContent = 'Priority Active ✓';
  }

  // 5. Cosmetic Frames & Titles buttons
  ['frame_banyan', 'frame_lotus', 'title_zerowaste', 'title_pioneer'].forEach((id) => {
    const btn = document.getElementById(`btn-buy-${id}`);
    if (btn && storeState.unlocked.includes(id)) {
      btn.textContent = 'Equipped ✓';
    }
  });
}

function redeemAndDownloadCertificate() {
  if (currentUser.coins < 60 && !storeState.unlocked.includes('eco_cert')) {
    alert(`You need 60 Green Coins (current balance: ${currentUser.coins}). Answer quiz questions above to earn +15 Coins each!`);
    return;
  }
  if (!storeState.unlocked.includes('eco_cert')) {
    currentUser.coins -= 60;
    storeState.unlocked.push('eco_cert');
    saveAllState('store_redeem');
    updateAuthUI();
  }

  // Render Certificate on offscreen Canvas and trigger PNG download
  const certCanvas = document.createElement('canvas');
  certCanvas.width = 1000;
  certCanvas.height = 700;
  const ctx = certCanvas.getContext('2d');

  ctx.fillStyle = '#fefce8';
  ctx.fillRect(0, 0, 1000, 700);
  ctx.strokeStyle = '#15803d';
  ctx.lineWidth = 14;
  ctx.strokeRect(24, 24, 952, 652);
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 4;
  ctx.strokeRect(42, 42, 916, 616);

  ctx.fillStyle = '#15803d';
  ctx.font = 'bold 22px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('PROJECT 40 • COMMUNITY RENEWABLE ENERGY & W2E NETWORK', 500, 115);

  ctx.fillStyle = '#0f172a';
  ctx.font = '800 44px Inter, sans-serif';
  ctx.fillText('CERTIFICATE OF GREEN LEADERSHIP', 500, 185);

  ctx.fillStyle = '#475569';
  ctx.font = '600 20px Inter, sans-serif';
  ctx.fillText('Proudly presented to', 500, 245);

  ctx.fillStyle = '#065f46';
  ctx.font = '800 42px Inter, sans-serif';
  ctx.fillText(currentUser.name, 500, 310);

  const totalKg = wasteLogs.reduce((a, b) => a + b.qty, 0).toFixed(1);
  const co2Kg = (parseFloat(totalKg) * 0.8).toFixed(1);

  ctx.fillStyle = '#334155';
  ctx.font = '500 20px Inter, sans-serif';
  ctx.fillText(`For diverting ${totalKg} kg of household wet waste from landfills (${co2Kg} kg CO₂e saved)`, 500, 380);
  ctx.fillText('and championing decentralized clean energy & composting in the community.', 500, 415);

  ctx.fillStyle = '#b45309';
  ctx.font = 'bold 22px Inter, sans-serif';
  ctx.fillText(`Green Points Earned: ${currentUser.points} pts  •  Active Streak: ${streakState.streakCount} Days`, 500, 490);

  ctx.fillStyle = '#64748b';
  ctx.font = '500 16px Inter, sans-serif';
  ctx.fillText(`Issued on ${new Date().toLocaleDateString()} • Non-Cash Educational & Civic Recognition`, 500, 595);

  const link = document.createElement('a');
  link.download = `Project40-Green-Certificate-${currentUser.name.replace(/\s+/g, '-')}.png`;
  link.href = certCanvas.toDataURL('image/png');
  link.click();
}

// 18. INITIALIZE APPLICATION ON PAGE LOAD
window.addEventListener('DOMContentLoaded', () => {
  const savedTime = localStorage.getItem(STORAGE_KEYS.REMINDER);
  if (savedTime) {
    document.getElementById('pwaReminderTime').value = savedTime;
    document.getElementById('reminderStatusText').textContent = `✅ Reminder scheduled daily at ${savedTime}: "Quick 5-sec check: Did wet waste go into the green bin today?"`;
  }

  updateAuthUI();
  renderSavingsJar();
  renderStreakTracker();
  renderWasteTracker();
  updateSmartRecommendation();
  renderGreenPod();
  runW2ECalculator();
  showGuideCategory('household');
  renderDIYJourney();
  renderQuizQuestion();
  calculateSolarEstimator();
  runApplianceSimulator();
});
