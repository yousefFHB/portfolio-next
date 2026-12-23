import { FaMobileScreenButton, FaPaintbrush, FaRocket, FaCode, FaLayerGroup } from "react-icons/fa6";
import { FaEnvelope, FaGithub, FaLinkedinIn, FaPhone, FaTelegram, FaCircleCheck } from 'react-icons/fa6';
import FullstackEcommerceImage from "../public/images/Immersive.png";
import QuizImage from "../public/images/Quiz.png";
import Heart from "../public/images/Heart.png";
import ChatImage from "../public/images/Chat.png";
import SafirAppLogo from "./assets/safir-app.png";
import b5Img from "../public/b5.webp";


export const skills = [
  'React',
  'Next.js',
  'TypeScript',
  'JavaScript',
  'Redux',
  'React Router',
  'HTML5/CSS3',
  'SCSS',
  'Tailwind CSS',
  'Material UI',
  'REST APIs',
  'Git', 'Bootsrap',
];

export const roleStrings = [
  'توسعه‌دهنده فرانت‌اند',
  'برنامه نویس React',
  'فری لنسر',
  'برنامه نویس open source',
  'برنامه‌نویس خلاق',
];

export const stats = [
  { value: '5+', label: ' مسلط به فریم ورک ها و کتابخانه ها' },
  { value: '6+', label: 'پروژه تکمیل شده' },
  { value: '100%', label: 'طراحی واکنش‌گرا' },
];

export const contactItems = [
  { icon: FaEnvelope, label: 'ایمیل', value: 'youseffhbcc@gmail.com', href: 'mailto:youseffhbcc@gmail.com' },
  { icon: FaPhone, label: 'تلفن', value: '09152498291', href: 'tel:+989152498291' },
  { icon: FaTelegram, label: 'تلگرام', value: '@Yousef_fhb', href: 'https://t.me/Yousef_fhb' },
  { icon: FaCircleCheck, label: 'بله', value: '@youseffhb', href: 'https://web.bale.ai/chat?uid=1986923058' },
];


export const socialLinks = [
  { icon: FaGithub, href: 'https://github.com/yousefFHB', label: 'GitHub' },
  { icon: FaLinkedinIn, href: 'https://www.linkedin.com/in/yousef-farahbakhsh', label: 'LinkedIn' },
  { icon: FaTelegram, href: 'https://t.me/Yousef_fhb', label: 'Telegram' },
];

export const navItems = [
  { name: "خانه", link: "/" },
  { name: "پروژه ها", link: "projects" },
  { name: "درباره من", link: "about" },
  { name: "تماس بگیرید", link: "#contact" },
];
const safirProject = {
  id: 1,
  title: "اپلیکیشن سفیر",
  category: "Safir App",
  slug: "safir-app",
  description:
    "پلتفرم چندزبانهٔ خدمات سفر برای وب و اندروید با بخش‌های جست‌وجوی پرواز و هتل، پیگیری رزروها و مشاهدهٔ کیف پول. سهم من در پروژه، راه‌اندازی زیرساخت اولیهٔ بک‌اند مبتنی بر ریزخدمت‌ها و افزودن ابزار آزمون بار بود.",
  stack: ["React", "TypeScript", "Vite", "Capacitor", "Node.js", "Express.js"],
  highlights: [
    "رابط‌های جست‌وجوی پرواز و هتل، نمایش نتایج و مراحل رزرو",
    "نمایش کیف پول، تاریخچهٔ تراکنش‌ها و پیگیری رزروها",
    "پشتیبانی از فارسی، عربی و انگلیسی با چیدمان راست‌به‌چپ و چپ‌به‌راست",
    "مشارکت در راه‌اندازی درگاه API و ساختار ریزخدمت‌ها و افزودن ابزار آزمون بار",
  ],
  accent: "from-yellow-300 via-amber-500 to-slate-950",
  status: "پروژهٔ تیمی",
  previewLabel: "Travel · Booking · Wallet",
  liveLink: "",
  repoLink: "",
  image: SafirAppLogo,
  video: "",
};

export const projects = [
  safirProject,
  {

    
    id: 6,
    title: "فروشگاه فول‌استک",
    category: "Full-Stack E-commerce",
    slug: "fullstack-e-commerce-app",
    description:
      "یک پلتفرم فروشگاهی مدرن و مقیاس‌پذیر با معماری فول‌استک، شامل وب‌سایت مشتری‌محور و پنل مدیریتی پیشرفته برای مدیریت کالاها، سفارش‌ها، کاربران و تراکنش‌های مالی با رعایت کامل اصول سئو و پرفورمنس.",
    stack: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Multer",
    ],
    highlights: [
      "احراز هویت دومرحله‌ای و کنترل سطوح دسترسی (کاربران و پنل ادمین)",
      "مدیریت محصولات، دسته‌بندی‌ها، برندها، واریانت‌های کالا و کنترل موجودی انبار",
      "سیستم سبد خرید هوشمند، تسویه‌حساب و اتصال به درگاه پرداخت",
      "پنل ادمین جامع برای تحلیل فروش، مدیریت سفارش‌ها، کاربران و گزارش‌گیری",
      "معماری بهینه SEO شامل متادیتاهای داینامیک، Sitemap و Robots.txt",
      "سیستم آپلود و مدیریت فایل‌ها و تصاویر با Multer و مستندسازی Swagger",
    ],
    accent: "from-cyan-400 via-blue-600 to-indigo-950",
    status: "آماده نمایش",
    previewLabel: "Storefront + Admin + Orders",
    liveLink: "",
    repoLink: "https://github.com/yousefFHB/fullstack-e-commerce-app",
    image: FullstackEcommerceImage,
  },

  {
    id: 5,
    title: "اپلیکیشن برگزاری آزمون",
    category: "Quiz App",
    slug: "quiz-app",
    description:
      "وب‌اپ آزمون با قابلیت ساخت آزمون، شرکت در آزمون و مشاهده نتیجه، همراه با ساختار مناسب برای توسعه چندزبانه.",
    stack: [
      "Next.js",
      "Tailwind CSS",
      "Framer Motion",
      "Responsive UI",
      "Auth",
    ],
    highlights: [
      "آماده برای تجربه فارسی و انگلیسی",
      "بخش‌های جداگانه برای ساخت آزمون، شرکت در آزمون و مدیریت آزمون‌ها",
      "استفاده از موشن برای ایجاد حس زنده بدون شلوغی",
    ],
    accent: "from-amber-300 via-orange-500 to-slate-950",
    status: "مناسب برای دمو",
    previewLabel: "Quiz + Features + Creating",
    liveLink: "",
    repoLink: "https://github.com/yousefFHB/React-Quiz-App",
    image: QuizImage,
  },

  {
    id: 2,
    title: "پیش‌بینی حمله قلبی",
    category: "ML Heart Disease Prediction",
    slug: "heart-disease-prediction",
    description:
      "پروژه دانشگاهی مبتنی بر داده‌های بیماران برای بررسی احتمال حمله قلبی با تمرکز روی ورودی‌های ساده و خروجی قابل فهم.",
    stack: ["Python", "HTML", "JavaScript", "CSS"],
    highlights: [
      "پیش‌بینی بر اساس داده‌های ورودی کاربر",
      "تحلیل داده‌ها با کمک Python",
      "طراحی ظاهری ساده برای تجربه بهتر کاربر",
    ],
    accent: "from-rose-400 via-red-500 to-slate-950",
    status: "قابل توسعه",
    previewLabel: "Prediction + Health + Data",
    liveLink: "",
    repoLink: "https://github.com/yousefFHB/ML-Heart-Disease-Prediction",
    image: Heart,
  },

  {
    id: 4,
    title: "مدیریت اشتراک‌ها",
    category: "React Native App",
    slug: "subscription-tracker",
    description:
      "یک اپلیکیشن موبایل مدرن برای مدیریت اشتراک‌ها، محاسبه هزینه ماهانه و بررسی الگوی هزینه‌ها با تمرکز روی تجربه کاربری ساده و تحلیل بصری داده‌ها.",
    stack: [
      "React Native",
      "Expo",
      "Expo Router",
      "NativeWind",
      "Zustand",
      "Clerk",
      "Reanimated",
      "Gifted Charts",
    ],
    highlights: [
      "داشبورد برای مشاهده هزینه ماهانه و تمدیدهای پیش‌رو",
      "افزودن و مدیریت سرویس‌های اشتراکی مختلف",
      "نمایش تحلیل هزینه‌ها با نمودارهای تعاملی",
      "احراز هویت امن با Clerk و مسیرهای محافظت‌شده",
      "طراحی واکنش‌گرا و مدرن با NativeWind",
      "استفاده از Reanimated و LayoutAnimation برای تعاملات روان",
      "مدیریت وضعیت سراسری با Zustand",
    ],
    accent: "from-emerald-400 via-teal-500 to-slate-950",
    status: "آماده نمایش",
    previewLabel: "Subscriptions + Analytics + Auth",
    liveLink: "",
    repoLink: "https://github.com/yousefFHB/react-native-app",
    image: '',
    video: "/videos/native.webm",
  },

  {
    id: 3,
    title: "پیام‌رسان ",
    category: "Full-Stack Real-Time Chat",
    slug: "fullstack-chat",
    description:
      "پلتفرم چت و پیام‌رسانی بلادرنگ با معماری سریع و کم‌تاخیر مبتنی بر Socket.IO، همراه با احراز هویت چندمرحله‌ای OTP، رابط کاربری شیشه‌ای مدرن (Glassmorphism)، پیش‌نمایش رسانه‌ها با Lightbox و حذف لحظه‌ای پیام‌ها.",
    stack: [
      "React 18",
      "Vite",
      "Tailwind CSS",
      "Redux Toolkit",
      "Zustand",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "Docker",
    ],
    highlights: [
      "پیام‌رسانی بلادرنگ دوطرفه با Socket.IO و نمایش وضعیت آنلاین/آفلاین لحظه‌ای",
      "احراز هویت چندمرحله‌ای با شماره موبایل و کد یکبار مصرف (OTP) و رزرو نام کاربری",
      "پشتیبانی از چت خصوصی و گروهی همراه با جستجوی یکپارچه مخاطبین و گفتگوها",
      "کارت‌های ضمیمه رسانه با مودال Lightbox تمام‌صفحه و دانلود مستقیم",
      "حذف دوطرفه لحظه‌ای پیام‌ها برای فرستنده و گیرنده",
      "موتور تم پیشرفته با ۱۰+ پالت رنگی اختصاصی و پشتیبانی از تم تاریک/روشن",
      "استقرار آسان و کانتینریزه شده با Docker و Docker Compose",
    ],
    accent: "from-violet-400 via-indigo-600 to-slate-950",
    status: "آماده نمایش",
    previewLabel: "Real-Time Chat + Socket.IO + Media",
    liveLink: "",
    repoLink: "https://github.com/yousefFHB/Full-stack-chat",
    image: ChatImage,
  },
  
];

export const projectShowcase = [
  safirProject,

  {
    id: 5,
    title: "پیام‌رسان ",
    category: "Full-Stack Real-Time Chat",
    slug: "fullstack-chat",
    description:
      "پلتفرم چت و پیام‌رسانی بلادرنگ با معماری سریع و کم‌تاخیر مبتنی بر Socket.IO، همراه با احراز هویت چندمرحله‌ای OTP، رابط کاربری شیشه‌ای مدرن (Glassmorphism)، پیش‌نمایش رسانه‌ها با Lightbox و حذف لحظه‌ای پیام‌ها.",
    stack: [
      "React 18",
      "Vite",
      "Tailwind CSS",
      "Redux Toolkit",
      "Zustand",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "Docker",
    ],
    highlights: [
      "پیام‌رسانی بلادرنگ دوطرفه با Socket.IO و نمایش وضعیت آنلاین/آفلاین لحظه‌ای",
      "احراز هویت چندمرحله‌ای با شماره موبایل و کد یکبار مصرف (OTP) و رزرو نام کاربری",
      "پشتیبانی از چت خصوصی و گروهی همراه با جستجوی یکپارچه مخاطبین و گفتگوها",
      "کارت‌های ضمیمه رسانه با مودال Lightbox تمام‌صفحه و دانلود مستقیم",
      "حذف دوطرفه لحظه‌ای پیام‌ها برای فرستنده و گیرنده",
      "موتور تم پیشرفته با ۱۰+ پالت رنگی اختصاصی و پشتیبانی از تم تاریک/روشن",
      "استقرار آسان و کانتینریزه شده با Docker و Docker Compose",
    ],
    accent: "from-violet-400 via-indigo-600 to-slate-950",
    status: "آماده نمایش",
    previewLabel: "Real-Time Chat + Socket.IO + Media",
    liveLink: "",
    repoLink: "https://github.com/yousefFHB/Full-stack-chat",
    image: ChatImage,
    video: "/videos/fell-chatapp.webm",
  },

  {
    id: 3,
    title: "پیش‌بینی حمله قلبی",
    category: "ML Heart Disease Prediction",
    slug: "heart-disease-prediction",
    description:
      "پروژه دانشگاهی مبتنی بر داده‌های بیماران برای بررسی احتمال حمله قلبی با تمرکز روی ورودی‌های ساده و خروجی قابل فهم.",
    stack: ["Python", "HTML", "JavaScript", "CSS"],
    highlights: [
      "پیش‌بینی بر اساس داده‌های ورودی کاربر",
      "تحلیل داده‌ها با کمک Python",
      "طراحی ظاهری ساده برای تجربه بهتر کاربر",
    ],
    accent: "from-rose-400 via-red-500 to-slate-950",
    status: "قابل توسعه",
    previewLabel: "Prediction + Health + Data",
    liveLink: "",
    repoLink: "https://github.com/yousefFHB/ML-Heart-Disease-Prediction",
    image: Heart,
    video: "/videos/Heart.webm",
  },

  {
    id: 1,
    title: "فروشگاه فول‌استک",
    category: "Full-Stack E-commerce",
    slug: "fullstack-e-commerce-app",
    description:
      "یک پلتفرم فروشگاهی مدرن و مقیاس‌پذیر با معماری فول‌استک، شامل وب‌سایت مشتری‌محور و پنل مدیریتی پیشرفته برای مدیریت کالاها، سفارش‌ها، کاربران و تراکنش‌های مالی با رعایت کامل اصول سئو و پرفورمنس.",
    stack: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Multer",
    ],
    highlights: [
      "احراز هویت دومرحله‌ای و کنترل سطوح دسترسی (کاربران و پنل ادمین)",
      "مدیریت محصولات، دسته‌بندی‌ها، برندها، واریانت‌های کالا و کنترل موجودی انبار",
      "سیستم سبد خرید هوشمند، تسویه‌حساب و اتصال به درگاه پرداخت",
      "پنل ادمین جامع برای تحلیل فروش، مدیریت سفارش‌ها، کاربران و گزارش‌گیری",
      "معماری بهینه SEO شامل متادیتاهای داینامیک، Sitemap و Robots.txt",
      "سیستم آپلود و مدیریت فایل‌ها و تصاویر با Multer و مستندسازی Swagger",
    ],
    accent: "from-cyan-400 via-blue-600 to-indigo-950",
    status: "آماده نمایش",
    previewLabel: "Storefront + Admin + Orders",
    liveLink: "",
    repoLink: "https://github.com/yousefFHB/fullstack-e-commerce-app",
    image: FullstackEcommerceImage,
    video: "/videos/full-ecommerce.webm",
  },

  {
    id: 2,
    title: "اپلیکیشن برگزاری آزمون",
    category: "Quiz App",
    slug: "quiz-app",
    description:
      "وب‌اپ آزمون با قابلیت ساخت آزمون، شرکت در آزمون و مشاهده نتیجه، همراه با ساختار مناسب برای توسعه چندزبانه.",
    stack: [
      "Next.js",
      "Tailwind CSS",
      "Framer Motion",
      "Responsive UI",
      "Auth",
    ],
    highlights: [
      "آماده برای تجربه فارسی و انگلیسی",
      "بخش‌های جداگانه برای ساخت آزمون، شرکت در آزمون و مدیریت آزمون‌ها",
      "استفاده از موشن برای ایجاد حس زنده بدون شلوغی",
    ],
    accent: "from-amber-300 via-orange-500 to-slate-950",
    status: "مناسب برای دمو",
    previewLabel: "Quiz + Features + Creating",
    liveLink: "",
    repoLink: "https://github.com/yousefFHB/React-Quiz-App",
    image: QuizImage,
    video: "/videos/Quiz.webm",
  },

  {
    id: 4 ,
    title: "مدیریت اشتراک‌ها",
    category: "React Native App",
    slug: "subscription-tracker",
    description:
      "یک اپلیکیشن موبایل مدرن برای مدیریت اشتراک‌ها، محاسبه هزینه ماهانه و بررسی الگوی هزینه‌ها با تمرکز روی تجربه کاربری ساده و تحلیل بصری داده‌ها.",
    stack: [
      "React Native",
      "Expo",
      "Expo Router",
      "NativeWind",
      "Zustand",
      "Clerk",
      "Reanimated",
      "Gifted Charts",
    ],
    highlights: [
      "داشبورد برای مشاهده هزینه ماهانه و تمدیدهای پیش‌رو",
      "افزودن و مدیریت سرویس‌های اشتراکی مختلف",
      "نمایش تحلیل هزینه‌ها با نمودارهای تعاملی",
      "احراز هویت امن با Clerk و مسیرهای محافظت‌شده",
      "طراحی مدرن و cross-platform با NativeWind",
      "استفاده از Reanimated و LayoutAnimation برای تعاملات روان",
      "مدیریت وضعیت سراسری با Zustand",
    ],
    accent: "from-emerald-400 via-teal-500 to-slate-950",
    status: "آماده نمایش",
    previewLabel: "Subscriptions + Analytics + Auth",
    liveLink: "",
    repoLink: "https://github.com/yousefFHB/react-native-app",
    image: '',
    video: "/videos/native.webm",
  },
  {
    id: 7,
    title: "لیما",
    category: "Lima",
    slug: "lima",
    role: "توسعه‌دهندهٔ بک‌اند",
    description: "پروژه‌ای در حوزهٔ کشتی‌رانی و حمل‌ونقل محموله‌های دریایی که در تیم علیرضا آقایی روی آن کار کردم.",
    stack: [],
    highlights: [],
    accent: "from-violet-400 via-fuchsia-500 to-indigo-950",
    status: "پروژهٔ تیمی",
    previewLabel: "",
    liveLink: "",
    repoLink: "",
    image: "",
    video: "",
  },
  {
    id: 8,
    title: "راما",
    category: "Rama",
    slug: "rama",
    role: "توسعه‌دهندهٔ React Native",
    description:
      "پلتفرم خدمات با اپلیکیشن‌های جداگانه برای مشتریان و ارائه‌دهندگان خدمات. در تیم علیرضا آقایی، روی بخش دسته‌بندی خدمات در اپلیکیشن‌های موبایل راما کار کردم.",
    stack: ["React Native", "Expo", "Redux Toolkit", "Node.js", "Express.js", "MongoDB"],
    highlights: [
      "مرور دسته‌بندی‌ها، ثبت نشانی و ارسال درخواست خدمات در اپلیکیشن مشتری",
      "مشاهدهٔ پیشنهادها و انتخاب ارائه‌دهندهٔ خدمات",
      "اپلیکیشن جداگانه برای ارائه‌دهندگان و بک‌اند مبتنی بر ریزخدمت‌ها",
    ],
    accent: "from-emerald-400 via-teal-500 to-slate-950",
    status: "پروژهٔ تیمی",
    previewLabel: "",
    liveLink: "",
    repoLink: "",
    image: "",
    video: "",
  },
  {
    id: 9,
    title: "آب و فاضلاب",
    category: "Water and Wastewater",
    slug: "water-and-wastewater",
    role: "توسعه‌دهندهٔ فرانت‌اند",
    description: "پروژه‌ای دولتی در حوزهٔ آب و فاضلاب که در تیم علیرضا آقایی روی آن کار کردم.",
    stack: [],
    highlights: [],
    accent: "from-sky-400 via-blue-600 to-slate-950",
    status: "پروژهٔ تیمی",
    previewLabel: "",
    liveLink: "",
    repoLink: "",
    image: "",
    video: "",
  },
];

const strengths = [
  {
    title: 'طراحی رابط کاربری',
    description: 'تمرکز روی چیدمان تمیز، رنگ‌بندی حرفه‌ای و کامپوننت‌هایی که از نظر بصری قابل اعتماد باشند.',
    icon: FaPaintbrush,
  },
  {
    title: 'توسعه Responsive',
    description: 'همه پروژه‌ها از ابتدا برای دسکتاپ و موبایل طراحی می‌شوند تا تجربه کاربر در هر دستگاه یکدست باشد.',
    icon: FaMobileScreenButton,
  },
  {
    title: 'پیاده‌سازی سریع',
    description: 'از ساختارهای قابل نگهداری استفاده می‌کنم تا توسعه، تست و اتصال به بک‌اند سریع‌تر پیش برود.',
    icon: FaRocket,
  },
];

const quickStats = [
  { value: '10', label: 'نمونه پروژه' },
  { value: '100%', label: 'رویکرد واکنش‌گرا' },
  { value: 'UI + UX', label: 'تمرکز اصلی پروژه‌ها' },
];




export const aboutIntro = {
  eyebrow: "درباره من",
  title: "یوسف فرح بخش توسعه‌دهنده فرانت‌اند",
  roles: ["React", "Next.js", "TypeScript", "Responsive UI", "GSAP"],
  description:
    "به ساخت رابط‌هایی علاقه دارم که هم زیبا باشند و هم قابل استفاده؛ تجربه‌هایی سریع، شفاف و خوش‌حرکت که ایده‌های پیچیده را برای کاربر ساده می‌کنند.",
  cta: "شروع گفتگو",
  image: "/images/About-image1.webp",
  stats: [
    { value: "6+", label: "پروژه انجام شده" },
    { value: "100%", label: "طراحی واکنش‌گرا" },
    { value: "UI/UX", label: "تمرکز اصلی" },
  ],
};

export const aboutGridItems = [
  {
    id: 1,
    title: "همکاری شفاف و ارتباط منظم در طول پروژه",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: b5Img,
    spareImg: "",
  },
  {
    id: 2,
    title: "آماده همکاری ریموت و هماهنگ با زمان شما",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "استک اصلی من",
    description: "همیشه در حال بهتر کردن ابزارها و الگوهای توسعه هستم.",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "علاقه‌مند به طراحی تمیز و توسعه دقیق",
    description: "ترکیب زیبایی بصری، جزئیات تعاملی و کد قابل نگهداری.",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },
  {
    id: 5,
    title: "در حال ساخت تجربه‌های نرم‌تر با GSAP و React",
    description: "پشت صحنه",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "برای شروع همکاری آماده‌ای؟",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

// export const projects = [
//   {
//     id: 1,
//     title: "3D Solar System Planets to Explore",
//     des: "Explore the wonders of our solar system with this captivating 3D simulation of the planets using Three.js.",
//     img: "/p1.svg",
//     iconLists: ["/re.svg", "/tail.svg", "/ts.svg", "/three.svg", "/fm.svg"],
//     link: "/ui.earth.com",
//   },
//   {
//     id: 2,
//     title: "Yoom - Video Conferencing App",
//     des: "Simplify your video conferencing experience with Yoom. Seamlessly connect with colleagues and friends.",
//     img: "/p2.svg",
//     iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/stream.svg", "/c.svg"],
//     link: "/ui.yoom.com",
//   },
//   {
//     id: 3,
//     title: "AI Image SaaS - Canva Application",
//     des: "A REAL Software-as-a-Service app with AI features and a payments and credits system using the latest tech stack.",
//     img: "/p3.svg",
//     iconLists: ["/re.svg", "/tail.svg", "/ts.svg", "/three.svg", "/c.svg"],
//     link: "/ui.aiimg.com",
//   },
//   {
//     id: 4,
//     title: "Animated Apple Iphone 3D Website",
//     des: "Recreated the Apple iPhone 15 Pro website, combining GSAP animations and Three.js 3D effects..",
//     img: "/p4.svg",
//     iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/three.svg", "/gsap.svg"],
//     link: "/ui.apple.com",
//   },
// ];


export const companies = [
  {
    id: 1,
    name: "cloudinary",
    img: "/cloud.svg",
    nameImg: "/cloudName.svg",
  },
  {
    id: 2,
    name: "appwrite",
    img: "/app.svg",
    nameImg: "/appName.svg",
  },
  {
    id: 3,
    name: "HOSTINGER",
    img: "/host.svg",
    nameImg: "/hostName.svg",
  },
  {
    id: 4,
    name: "stream",
    img: "/s.svg",
    nameImg: "/streamName.svg",
  },
  {
    id: 5,
    name: "docker.",
    img: "/dock.svg",
    nameImg: "/dockerName.svg",
  },
];

export const workExperience = [
  {
    id: 5,
    title: "توسعه‌دهندهٔ بک‌اند",
    company: "Safir App",
    period: "اکتبر ۲۰۲۶ تا اکنون",
    desc: "مشارکت در توسعهٔ بک‌اند اپلیکیشن سفیر با Node.js و Express، راه‌اندازی ساختار اولیهٔ ریزخدمت‌ها و درگاه API و افزودن ابزار آزمون بار.",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
    icon: FaLayerGroup,
  },
  {
    id: 6,
    title: "همکاری در توسعهٔ نرم‌افزار",
    company: "تیم علیرضا آقایی",
    desc: "همکاری در توسعهٔ پروژه‌های لیما (Lima)، راما (Rama) و آب و فاضلاب.",
    className: "md:col-span-2",
    thumbnail: "/exp3.svg",
    icon: FaCode,
  },
  {
    id: 3,
    title: "توسعه‌دهندهٔ فرانت‌اند",
    company: "freelancer",
    period: "۲۰۲۵ تا ۲۰۲۶",
    desc: "ساخت رابط‌های واکنش‌گرا با React، توسعهٔ کامپوننت‌های قابل استفادهٔ مجدد، بهبود تجربهٔ کاربری و اتصال رابط‌ها به APIهای REST.",
    className: "md:col-span-2",
    thumbnail: "/exp3.svg",
    icon: FaMobileScreenButton,
  },
  {
    id: 4,
    title: "توسعه‌دهندهٔ فرانت‌اند",
    company: "Rashed Institute",
    period: "ژوئیهٔ ۲۰۲۵ تا مهٔ ۲۰۲۶",
    desc: "توسعه و بهبود وب‌اپلیکیشن‌ها، از ایده‌پردازی و بررسی نیازمندی‌ها تا پیاده‌سازی. همکاری تمام‌وقت و حضوری در مشهد.",
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
    icon: FaPaintbrush,
  },
  
];

export const approachPhases = [
  {
    id: 1,
    title: "شناخت و برنامه ریزی",
    order: "مرحله ۱",
    des: "ابتدا هدف پروژه، مخاطب، مسیرهای اصلی کاربر و نیازهای محتوایی را مشخص می کنیم تا طراحی بر اساس مسئله واقعی شکل بگیرد.",
    containerClassName: "bg-emerald-900 rounded-3xl overflow-hidden",
  },
  {
    id: 2,
    title: "طراحی و توسعه مرحله ای",
    order: "مرحله ۲",
    des: "بعد از مشخص شدن مسیر، رابط را به کامپوننت های قابل توسعه تبدیل می کنم و در طول کار پیشرفت را شفاف نگه می دارم.",
    containerClassName: "bg-pink-900 rounded-3xl overflow-hidden",
    colors: [
      [255, 166, 158],
      [221, 255, 247],
    ],
    dotSize: 2,
  },
  {
    id: 3,
    title: "بهینه سازی و تحویل",
    order: "مرحله ۳",
    des: "در پایان روی ریسپانسیو، جزئیات حرکتی، خوانایی، سرعت و آماده بودن پروژه برای استفاده واقعی تمرکز می کنم.",
    containerClassName: "bg-sky-600 rounded-3xl overflow-hidden",
    colors: [[125, 211, 252]],
  },
];

export const socialMedia = [
  {
    id: 1,
    img: "/git.svg",
  },
  {
    id: 2,
    img: "/twit.svg",
  },
  {
    id: 3,
    img: "/link.svg",
  },
];
