import { FaMobileScreenButton, FaPaintbrush, FaRocket, FaCode, FaLayerGroup, FaWandMagicSparkles } from "react-icons/fa6";
import { FaEnvelope, FaGithub, FaLinkedinIn, FaLocationDot, FaPhone, FaTelegram, FaCircleCheck } from 'react-icons/fa6';
import DashboardImage from "../public/images/Dashboard.png";
import QuizImage from "../public/images/Quiz.png";
import Heart from "../public/images/Heart.png";
import cart from "../public/images/cart.png";
import porsche from "../public/images/Porsche.png";
import bs from "../public/images/BootsTrap.png";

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
export const projects = [
  {
    id: 1,
    title: 'داشبورد مدیریت فروشگاه',
    category: 'React Dashboard',
    slug: 'store-dashboard',
    description:
      'یک پنل مدیریتی مدرن برای کنترل سفارش‌ها، موجودی، گزارش فروش و رفتار کاربران با تمرکز روی سرعت، خوانایی دیتا و تجربه کاربری روان.',
    stack: ['React', 'Redux Toolkit', 'Tailwind CSS', 'Chart UI', 'Layout', 'Router'],
    highlights: [
      'طراحی ماژولار برای ویجت‌ها، جدول‌ها و کارت‌های آماری',
      'حالت‌های تعاملی برای فیلتر، جستجو و مدیریت وضعیت سفارش',
      'رابط واکنش‌گرا برای دسکتاپ، تبلت و موبایل',
    ],
    accent: 'from-sky-500 via-blue-600 to-indigo-900',
    status: 'آماده انتشار',
    previewLabel: 'Analytics + Orders + Revenue',
    liveLink: '',
    repoLink: 'https://github.com/yousefFHB/dashboard-react-redux',
    image: DashboardImage,

  },
  {
    id: 2,
    title: 'برگزاری آزمون ',
    category: 'Quiz App',
    slug: 'quiz-app',
    description:
      'وب اپ برای برگزاری ازمون با قابلیت ساخت ازمون مدنظر برای کاربران دیگر همراه با لاگین', stack: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'Responsive UI', 'Auth'],
    highlights: [
      'در دسترس برای دو زبان فارسی و انگلیسی / همچنین آماده برای ساخت ازمون در هر دو زبان',
      'طراحی سکشن های متفاوت برای ساخت ازمون / شرکت در آزمون و دیدن ازمون ها',
      'استفاده از motion برای ایجاد حس زنده بدون شلوغی',
    ],
    accent: 'from-amber-400 via-orange-500 to-slate-950',
    status: 'مناسب برای دمو',
    previewLabel: 'Quiz + Features + Creating',
    liveLink: '',
    repoLink: 'https://github.com/yousefFHB/React-Quiz-App',
    image: QuizImage,

  },
  {
    id: 3,
    title: 'پیش بینی وضعیت بیمار حمله قلبی',
    category: 'ML Heart Disease Prediction',
    slug: 'heart-disease-prediction',
    description:
      'یک پروژه دانشگاهی برمبنای پایتون جاوا اسکریپت برای که براساس داده های بیماران مختلف ، احتمال حمله قلبی آنهارا بررسی میکند',
    stack: ['Python', 'Html', 'JavaScript', ' CSS'],
    highlights: [
      'پیش بینی براساس داده های ورودی',
      'تحلیل داده ها بکمک پایتون',
      'طراحی ظاهری ساده برای تجربه بهتر کاربر',
    ],
    accent: 'from-slate-500 via-indigo-500 to-slate-950',
    status: 'قابل توسعه',
    previewLabel: 'Doctors + Slots + Confirm',
    liveLink: '',
    repoLink: 'https://github.com/yousefFHB/ML-Heart-Disease-Prediction',
    image: Heart,
  },
  {
    id: 4,
    title: 'ویترین محصولات فروشگاهی',
    category: 'E-commerce UI',
    slug: 'ecommerce-ui',
    description:
      'رابط کاربری یک فروشگاه مدرن با تمرکز روی نمایش محصول، فیلترهای کاربردی، صفحه جزئیات حرفه‌ای و تجربه خریدی که حس برند را منتقل می‌کند.',
    stack: ['React', 'Router', 'State Management', 'Redux', 'Auth'],
    highlights: [
      ' صفحه لیست کالاها و نمایش آنها در سبد خرید، صقحه جزئیات محصولات',
      'طراحی جزئیات محصول با گالری، ویژگی‌ها و CTA فروش',
      'پشتیبانی از الگوهای UI مناسب برای رشد کاتالوگ',
    ],
    accent: 'from-fuchsia-500 via-violet-600 to-slate-950',
    status: 'نمونه فرانت‌اند',
    previewLabel: 'Catalog + Product Page + Cart',
    liveLink: '',
    repoLink: 'https://github.com/yousefFHB/Login-Fetch-route',
    image: cart,

  },
  {
    id: 5,
    title: 'کلون وبسایت پورشه',
    category: 'Porsche.com clone',
    slug: 'porsche-clone',
    description:
      'بازسازی وبسایت پورشه و طراحی ان با sass ',
    stack: ['Js', 'Html', 'sass', 'Smooth-animation'],
    highlights: [
      'طراحی تمیز برای منو و انیمیشن دار',
      'استفاده از flex-box / Grid',
      'تمرکز روی سرعت بارگذاری و خوانایی متن',
    ],
    accent: 'from-amber-400 via-orange-500 to-slate-950',
    status: 'ساختار آماده',
    previewLabel: 'Clone website',
    liveLink: '',
    repoLink: 'https://github.com/yousefFHB/porsche-website-clone',
    image: porsche,

  },
  {
    id: 6,
    title: 'وبسایت با bootsrap',
    category: 'Personal Brand',
    slug: 'bootstrap-website',
    description:
      'طراحی وبسایت بکمک bootstrap',
    stack: ['Bootstrap', 'Js', 'Html', 'Responsiv Ui'],
    highlights: [
      'استفاده از کامپوننت های آماده bootsrap',
      'استفاده از اسلایدر ',
      'طراحی ریسپانسیو برای سایزی مختلف',
    ],
    accent: 'from-slate-500 via-indigo-500 to-slate-950',
    status: 'قابل شخصی‌سازی',
    previewLabel: 'Product fetch + Bootstrap',
    liveLink: '',
    repoLink: 'https://github.com/yousefFHB/responsive-product-page-bootstrap',
    image: bs
  },
];


export const projectShowcase = [
  {
    id: 1,
    title: "داشبورد مدیریت فروشگاه",
    category: "React Dashboard",
    slug: "store-dashboard",
    description:
      "یک پنل مدیریتی برای کنترل سفارش ها، موجودی، گزارش فروش و رفتار کاربران با تمرکز روی خوانایی داده و تجربه کاربری سریع.",
    stack: ["React", "Redux Toolkit", "Tailwind CSS", "Chart UI", "Router"],
    highlights: [
      "چیدمان ماژولار برای ویجت ها، جدول ها و کارت های آماری",
      "حالت های تعاملی برای فیلتر، جستجو و مدیریت وضعیت سفارش",
      "رابط واکنش گرا برای دسکتاپ، تبلت و موبایل",
    ],
    accent: "from-sky-400 via-blue-600 to-indigo-950",
    status: "آماده نمایش",
    previewLabel: "Analytics + Orders + Revenue",
    liveLink: "",
    repoLink: "https://github.com/yousefFHB/dashboard-react-redux",
    image: DashboardImage,
    video: "/videos/dashboard.mp4",
  },
  {
    id: 2,
    title: "اپلیکیشن برگزاری آزمون",
    category: "Quiz App",
    slug: "quiz-app",
    description:
      "وب اپ آزمون با قابلیت ساخت آزمون، شرکت در آزمون و مشاهده نتیجه، همراه با ساختار مناسب برای توسعه چندزبانه.",
    stack: ["Next.js", "Tailwind CSS", "Framer Motion", "Responsive UI", "Auth"],
    highlights: [
      "آماده برای تجربه فارسی و انگلیسی",
      "بخش های جداگانه برای ساخت آزمون، شرکت در آزمون و مدیریت آزمون ها",
      "استفاده از موشن برای ایجاد حس زنده بدون شلوغی",
    ],
    accent: "from-amber-300 via-orange-500 to-slate-950",
    status: "مناسب برای دمو",
    previewLabel: "Quiz + Features + Creating",
    liveLink: "",
    repoLink: "https://github.com/yousefFHB/React-Quiz-App",
    image: QuizImage,
    video: "/videos/Quiz.mp4",
  },
  {
    id: 3,
    title: "پیش بینی حمله قلبی",
    category: "ML Heart Disease Prediction",
    slug: "heart-disease-prediction",
    description:
      "پروژه دانشگاهی مبتنی بر داده های بیماران برای بررسی احتمال حمله قلبی با تمرکز روی ورودی های ساده و خروجی قابل فهم.",
    stack: ["Python", "HTML", "JavaScript", "CSS"],
    highlights: [
      "پیش بینی بر اساس داده های ورودی کاربر",
      "تحلیل داده ها با کمک Python",
      "طراحی ظاهری ساده برای تجربه بهتر کاربر",
    ],
    accent: "from-rose-400 via-red-500 to-slate-950",
    status: "قابل توسعه",
    previewLabel: "Prediction + Health + Data",
    liveLink: "",
    repoLink: "https://github.com/yousefFHB/ML-Heart-Disease-Prediction",
    image: Heart,
    video: "/videos/Heart.mp4",
  },
  {
    id: 4,
    title: "ویترین فروشگاهی",
    category: "E-commerce UI",
    slug: "ecommerce-ui",
    description:
      "رابط کاربری فروشگاه مدرن با تمرکز روی نمایش محصول، فیلترهای کاربردی، صفحه جزئیات حرفه ای و تجربه خرید روان.",
    stack: ["React", "Router", "State Management", "Redux", "Auth"],
    highlights: [
      "صفحه لیست کالاها، سبد خرید و جزئیات محصول",
      "طراحی جزئیات محصول با گالری، ویژگی ها و CTA فروش",
      "الگوهای UI مناسب برای رشد کاتالوگ",
    ],
    accent: "from-fuchsia-400 via-violet-600 to-slate-950",
    status: "نمونه فرانت اند",
    previewLabel: "Catalog + Product Page + Cart",
    liveLink: "",
    repoLink: "https://github.com/yousefFHB/Login-Fetch-route",
    image: cart,
    video: "/videos/Cart.mp4",
  },
  {
    id: 5,
    title: "کلون وب سایت پورشه",
    category: "Porsche.com Clone",
    slug: "porsche-clone",
    description:
      "بازسازی تجربه بصری وب سایت پورشه با تمرکز روی ترکیب بندی تمیز، انیمیشن های نرم و ساختار Sass.",
    stack: ["JavaScript", "HTML", "Sass", "Smooth Animation"],
    highlights: [
      "طراحی تمیز برای منو و بخش های معرفی",
      "استفاده از Flexbox و Grid",
      "تمرکز روی سرعت بارگذاری و خوانایی متن",
    ],
    accent: "from-zinc-200 via-red-500 to-slate-950",
    status: "ساختار آماده",
    previewLabel: "Clone Website",
    liveLink: "",
    repoLink: "https://github.com/yousefFHB/porsche-website-clone",
    image: porsche,
    video: "/videos/Porsche.mp4",
  },
  {
    id: 6,
    title: "وب سایت Bootstrap",
    category: "Bootstrap Website",
    slug: "bootstrap-website",
    description:
      "طراحی صفحه واکنش گرا با Bootstrap برای تمرین چیدمان، کامپوننت های آماده و نمایش محصول.",
    stack: ["Bootstrap", "JavaScript", "HTML", "Responsive UI"],
    highlights: [
      "استفاده از کامپوننت های آماده Bootstrap",
      "پیاده سازی اسلایدر و بخش های محتوایی",
      "طراحی واکنش گرا برای سایزهای مختلف",
    ],
    accent: "from-violet-400 via-indigo-500 to-slate-950",
    status: "قابل شخصی سازی",
    previewLabel: "Product Fetch + Bootstrap",
    liveLink: "",
    repoLink: "https://github.com/yousefFHB/responsive-product-page-bootstrap",
    image: bs,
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
  { value: '6', label: 'نمونه پروژه' },
  { value: '100%', label: 'رویکرد واکنش‌گرا' },
  { value: 'UI + UX', label: 'تمرکز اصلی پروژه‌ها' },
];


export const gridItems = [
  {
    id: 1,
    title: "I prioritize client collaboration, fostering open communication ",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "I'm very flexible with time zone communications",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "I constantly try to improve",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Tech enthusiast with a passion for development.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },

  {
    id: 5,
    title: "Currently building a JS Animation library",
    description: "The Inside Scoop",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Do you want to start a project together?",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const aboutIntro = {
  eyebrow: "درباره من",
  title: "یوسف فرح بخش توسعه دهنده فرانت اند",
  roles: ["React", "Next.js", "TypeScript", "Responsive UI", "GSAP"],
  description:
    "به ساخت رابط هایی علاقه دارم که هم زیبا باشند و هم قابل استفاده؛ تجربه هایی سریع، شفاف و خوش حرکت که ایده های پیچیده را برای کاربر ساده می کنند.",
  cta: "شروع گفتگو",
  image: "/images/About-image1.webp",
  stats: [
    { value: "6+", label: "پروژه انجام شده" },
    { value: "100%", label: "طراحی واکنش گرا" },
    { value: "UI/UX", label: "تمرکز اصلی" },
  ],
};

export const aboutGridItems = [
  {
    id: 1,
    title: "همکاری شفاف و ارتباط منظم در طول پروژه",
    description: "از شروع تا تحویل، مسیر کار را قابل پیگیری و قابل اعتماد نگه می دارم.",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "آماده همکاری ریموت و هماهنگ با زمان شما",
    description: "GridGlobe این کارت دست نخورده باقی مانده است.",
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
    title: "علاقه مند به طراحی تمیز و توسعه دقیق",
    description: "ترکیب زیبایی بصری، جزئیات تعاملی و کد قابل نگهداری.",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },
  {
    id: 5,
    title: "در حال ساخت تجربه های نرم تر با GSAP و React",
    description: "پشت صحنه",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "برای شروع همکاری آماده ای؟",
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

export const testimonials = [
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
];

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
    id: 1,
    title: "طراحی رابط های واکنش گرا",
    desc: "ساخت صفحه ها و کامپوننت هایی که در موبایل، تبلت و دسکتاپ ظاهر منظم و تجربه یکدست داشته باشند.",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
    icon: FaMobileScreenButton,
  },
  {
    id: 2,
    title: "توسعه با React و Next.js",
    desc: "پیاده سازی ساختارهای قابل نگهداری، صفحات سریع و تعامل های نرم با تمرکز روی کیفیت کد.",
    className: "md:col-span-2",
    thumbnail: "/exp2.svg",
    icon: FaCode,
  },
  {
    id: 3,
    title: "ساخت پروژه های کاربردی",
    desc: "تجربه در ساخت داشبورد، فروشگاه، آزمون آنلاین و رابط های تعاملی با داده واقعی و مسیر کاربر مشخص.",
    className: "md:col-span-2",
    thumbnail: "/exp3.svg",
    icon: FaLayerGroup,
  },
  {
    id: 4,
    title: "حرکت، جزئیات و تجربه کاربری",
    desc: "استفاده از GSAP، Framer Motion و الگوهای UI برای ساخت تجربه هایی زنده، تمیز و حرفه ای.",
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
    icon: FaWandMagicSparkles,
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
