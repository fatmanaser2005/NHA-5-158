import { reactive } from 'vue'

const LS_KEY = 'dealmind.prefs.v1'

function loadPrefs() {
  try {
    const raw = localStorage.getItem(LS_KEY)
    if (!raw) return {}
    const p = JSON.parse(raw)
    return {
      theme: p.theme === 'light' || p.theme === 'dark' ? p.theme : 'dark',
      lang: p.lang === 'ar' || p.lang === 'en' ? p.lang : 'en',
    }
  } catch {
    return {}
  }
}

const initial = loadPrefs()

export const prefs = reactive({
  theme: initial.theme ?? 'dark',
  lang: initial.lang ?? 'en',
})

function applyDomPrefs() {
  const root = document.documentElement
  root.dataset.theme = prefs.theme
  root.dataset.lang = prefs.lang
  root.lang = prefs.lang
}

function persistPrefs() {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify({ theme: prefs.theme, lang: prefs.lang }))
  } catch {
    /* ignore */
  }
}

export function setTheme(next) {
  if (next !== 'dark' && next !== 'light') return
  prefs.theme = next
  applyDomPrefs()
  persistPrefs()
}

export function toggleTheme() {
  setTheme(prefs.theme === 'dark' ? 'light' : 'dark')
}

export function setLang(next) {
  if (next !== 'en' && next !== 'ar') return
  prefs.lang = next
  applyDomPrefs()
  persistPrefs()
}

export function toggleLang() {
  setLang(prefs.lang === 'en' ? 'ar' : 'en')
}

applyDomPrefs()

export const TEAM_BRAND = {
  name: 'FAYYAA',
  signature: 'Y²A³F',
  tagline: {
    en: 'Six Minds. One Intelligence.',
    ar: 'ستة عقول. ذكاء واحد.',
  },
  equationNote: {
    en: 'Y² (Yasmin, Youssef) · A³ (Ahmed Elkssas, Abdelrahman, Ahmed Waleed) · F (Fatma)',
    ar: 'Y² (ياسمين، يوسف) · A³ (أحمد القصاص، عبدالرحمن، أحمد وليد) · F (فاطمة)',
  },
}

export const TEAM_MEMBERS = [
  {
    name: 'Yasmin',
    nameAr: 'ياسمين',
    initials: 'YA',
    letter: 'Y',
    accent: 'lime',
    role: {
      en: 'Team Lead · Data Prep & Frontend',
      ar: 'قائدة الفريق · تجهيز البيانات والواجهة الأمامية',
    },
  },
  {
    name: 'Youssef',
    nameAr: 'يوسف',
    initials: 'YO',
    letter: 'Y',
    accent: 'blue',
    role: {
      en: 'Backend Engineer',
      ar: 'مهندس الباك إند والـ API',
    },
  },
  {
    name: 'Ahmed Elkssas',
    nameAr: 'أحمد القصاص',
    initials: 'AE',
    letter: 'A',
    accent: 'orange',
    role: {
      en: 'Data Analyst & Quality',
      ar: 'محلل البيانات وجودة البيانات',
    },
  },
  {
    name: 'Abdelrahman',
    nameAr: 'عبدالرحمن',
    initials: 'AB',
    letter: 'A',
    accent: 'blue',
    role: {
      en: 'Data Analyst · Cart & Catalog',
      ar: 'محلل سلوك السلة والكتالوج',
    },
  },
  {
    name: 'Ahmed Waleed',
    nameAr: 'أحمد وليد',
    initials: 'AW',
    letter: 'A',
    accent: 'green',
    role: {
      en: 'ML Engineer · Baseline',
      ar: 'مهندس تعلم الآلة · النموذج الأساسي',
    },
  },
  {
    name: 'Fatma',
    nameAr: 'فاطمة',
    initials: 'FA',
    letter: 'F',
    accent: 'lime',
    role: {
      en: 'ML Engineer · Comparison & Final Eval',
      ar: 'مهندسة تعلم الآلة · المقارنة والتقييم النهائي',
    },
  },
]

const DICT = {
  en: {
    'brand.sub': 'Basket Intelligence',
    'nav.analytics': 'Analytics',
    'nav.replay': 'Session Replay',
    'nav.models': 'Models',
    'conn.live': 'Live',
    'conn.mock': 'Mock',
    'conn.title': 'Data Connection',
    'conn.sub': 'Switch between FastAPI & local SQLite snapshot',
    'conn.sourceMode': 'Source Mode',
    'conn.modeAuto': 'Auto (Live + Mock fallback)',
    'conn.modeLive': 'Live API Only',
    'conn.modeMock': 'Mock Data Mode',
    'conn.baseUrl': 'API Base URL',
    'conn.apply': 'Apply',
    'conn.hint': 'Leave blank for relative /api proxy.',
    'conn.checking': 'Checking…',
    'conn.test': 'Test /api/health',
    'conn.reset': 'Reset',
    'status.API Connected': 'API Connected',
    'status.Mock Mode': 'Mock Mode',
    'status.Connecting…': 'Connecting…',
    'status.API Unreachable': 'API Unreachable',
    'status.FastAPI Local': 'FastAPI Local',
    'status.FastAPI Live': 'FastAPI Live',
    'status.Local Preview': 'Local Preview',
    'status.Live API Only': 'Live API Only',
    'footer.meta': 'Oct 2019 – Feb 2020 (UTC) · Zero-Leakage Temporal Split · Recorded Price Units',
    'footer.craftedBy': 'Crafted by',
    'team.title': 'Meet Team FAYYAA',
    'team.badge': 'DEPI Capstone Team',
    'team.close': 'Close',
    'theme.toLight': 'Switch to Light Mode',
    'theme.toDark': 'Switch to Dark Mode',
    'lang.toggle': 'عربي',
    'lang.aria': 'Switch language to Arabic',
  },
  ar: {
    'brand.sub': 'ذكاء سلة التسوق',
    'nav.analytics': 'التحليلات',
    'nav.replay': 'محاكاة الجلسات',
    'nav.models': 'النماذج',
    'conn.live': 'مباشر',
    'conn.mock': 'معاينة',
    'conn.title': 'إعدادات الاتصال',
    'conn.sub': 'التبديل بين خادم FastAPI والبيانات المحلية',
    'conn.sourceMode': 'مصدر البيانات',
    'conn.modeAuto': 'تلقائي (مباشر + بديل محلي)',
    'conn.modeLive': 'خادم FastAPI فقط',
    'conn.modeMock': 'وضع المعاينة المحلي',
    'conn.baseUrl': 'رابط الـ API',
    'conn.apply': 'تطبيق',
    'conn.hint': 'اتركه فارغاً لاستخدام مسار /api النسبي.',
    'conn.checking': 'جاري الفحص…',
    'conn.test': 'فحص /api/health',
    'conn.reset': 'إعادة ضبط',
    'status.API Connected': 'متصل بالخادم',
    'status.Mock Mode': 'وضع المعاينة',
    'status.Connecting…': 'جاري الاتصال…',
    'status.API Unreachable': 'الخادم غير متاح',
    'status.FastAPI Local': 'FastAPI محلي',
    'status.Local Preview': 'بيانات محلية',
    'status.Live API Only': 'مباشر فقط',
    'footer.meta': 'أكتوبر 2019 – فبراير 2020 (UTC) · تقسيم زمني بدون تسريب · وحدات سعر مسجلة',
    'footer.craftedBy': 'صُنع بواسطة فريق',
    'team.title': 'فريق العمل FAYYAA',
    'team.badge': 'مشروع تخرج DEPI',
    'team.close': 'إغلاق',
    'theme.toLight': 'التبديل للوضع الفاتح',
    'theme.toDark': 'التبديل للوضع الداكن',
    'lang.toggle': 'EN',
    'lang.aria': 'التبديل إلى اللغة الإنجليزية',
  },
}

export function t(key, fallback) {
  return DICT[prefs.lang]?.[key] ?? DICT.en[key] ?? fallback ?? key
}
