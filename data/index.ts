import { FaMobileScreenButton, FaPaintbrush, FaRocket } from "react-icons/fa6";
import DashboardImage from "../public/images/Dashboard.png";
import QuizImage from "../public/images/quiz.png";
import Heart from "../public/images/heart.png";
import cart from "../public/images/cart.png";
import porsche from "../public/images/porsche.png";
import bs from "../public/images/BootsTrap.png";

export const navItems = [
  { name: "خانه", link: "/" },
  { name: "پروژه ها", link: "projects" },
  { name: "درباره من", link: "about" },
  { name: "تماس بگیرید", link: "#contact" },
];
export const projects = [
  {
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
    title: "Frontend Engineer Intern",
    desc: "Assisted in the development of a web-based platform using React.js, enhancing interactivity.",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
  {
    id: 2,
    title: "Mobile App Dev - JSM Tech",
    desc: "Designed and developed mobile app for both iOS & Android platforms using React Native.",
    className: "md:col-span-2", // change to md:col-span-2
    thumbnail: "/exp2.svg",
  },
  {
    id: 3,
    title: "Freelance App Dev Project",
    desc: "Led the dev of a mobile app for a client, from initial concept to deployment on app stores.",
    className: "md:col-span-2", // change to md:col-span-2
    thumbnail: "/exp3.svg",
  },
  {
    id: 4,
    title: "Lead Frontend Developer",
    desc: "Developed and maintained user-facing features using modern frontend technologies.",
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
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
