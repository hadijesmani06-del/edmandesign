export type PortfolioCategoryId =
  | 'all'
  | 'branding'
  | 'social'
  | 'posters'
  | 'packaging';

export type OrderServiceType =
  | 'طراحی لوگو'
  | 'پکیج اینستاگرام'
  | 'پوستر تبلیغاتی'
  | 'ست اداری'
  | 'طراحی بسته‌بندی'
  | 'تدوین و موشن گرافیک'
  | 'سایر موارد';

export interface PortfolioItem {
  id: string;
  title: string;
  categoryId: Exclude<PortfolioCategoryId, 'all'>;
  categoryLabel: string;
  orderServiceType: OrderServiceType;
  client: string;
  industry: string;
  year: string;
  summary: string;
  description: string;
  challenge: string;
  solution: string;
  outcome: string;
  palette: string[];
  specs: string;
  deliverables: string[];
  imageUrl?: string;
  featured?: boolean;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  turnaround: string;
  revisions: string;
  formats: string;
  deliverableSummary: string;
  orderServiceType: OrderServiceType;
  iconKey: 'logo' | 'social' | 'print' | 'motion';
}

export interface ServicePackage {
  id: string;
  name: string;
  subtitle: string;
  priceLabel: string;
  budgetMatch: string;
  turnaround: string;
  revisions: string;
  recommended?: boolean;
  serviceType: OrderServiceType;
  features: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface WorkflowStep {
  number: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  outcome: string;
}

export interface SocialChannel {
  id: 'instagram' | 'whatsapp' | 'telegram';
  name: string;
  handle: string;
  copyValue: string;
  copyLabel: string;
  actionLabel: string;
  href: string;
  description: string;
}

export const STUDIO_CONTACT = {
  brandName: 'ادمان گرافیک',
  designerName: 'ادمان گرافیک',
  whatsappNumberInternational: '989128457210',
  whatsappDisplay: '۰۹۱۲-۸۴۵-۷۲۱۰',
  whatsappCopyRaw: '09128457210',
  instagramHandle: '@edman.graphic',
  instagramUrl: 'https://instagram.com/edman.graphic',
  telegramHandle: '@edmangraphic',
  telegramUrl: 'https://t.me/edmangraphic',
  email: 'hello@edmangraphic.ir',
  city: 'تهران، ایران',
} as const;

export const PORTFOLIO_CATEGORIES: { id: PortfolioCategoryId; label: string }[] = [
  { id: 'all', label: 'همه' },
  { id: 'branding', label: 'طراحی لوگو و هویت بصری' },
  { id: 'social', label: 'گرافیک شبکه‌های اجتماعی' },
  { id: 'posters', label: 'پوستر و تبلیغات' },
  { id: 'packaging', label: 'طراحی بسته‌بندی' },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'nova-social-system',
    title: 'سیستم محتوای بصری و گرید اینستاگرام استودیو اوریون',
    categoryId: 'social',
    categoryLabel: 'گرافیک شبکه‌های اجتماعی',
    orderServiceType: 'پکیج اینستاگرام',
    client: 'استودیو معماری و طراحی اوریون',
    industry: 'معماری و دکوراسیون لوکس',
    year: '۱۴۰۴',
    summary: 'سیستم طراحی ماژولار شبکه‌های اجتماعی با هویت نیلی و عاجی برای محتوای برند.',
    description:
      'ایجاد یک زبان بصری یکپارچه و لوکس برای تیم محتوای استودیو اوریون در اینستاگرام و تبلت پرزنتیشن. این سیستم شامل قالب‌های اسلاید، چیدمان گرید پیج، راهنمای تایپوگرافی و استوری‌های معرفی پروژه با هارمونی رنگ نیلی و نود است.',
    challenge:
      'ناهماهنگی پست‌های قبلی و نبود ساختار مشخص برای نمایش پلان‌ها و عکس‌های معماری در فید اینستاگرام.',
    solution:
      'طراحی گرید سه‌ستونه شطرنجی با رنگ‌بندی نیلی سلطنتی و نود روشن، فونت‌های خوانای دوزبانه و کیت قالب‌های آماده در فیگما.',
    outcome: 'افزایش ۳.۴ برابری نرخ ذخیره پست‌ها و رشد ۴۸٪ درخواست مشاوره از طریق دایرکت',
    palette: ['#27286A', '#FBF7F4', '#D5D7F8', '#C6B7A6'],
    specs: 'Figma Design System · PSD · 1080×1350 & 1080×1920',
    deliverables: ['کیت کامل فیگما و فتوشاپ', '۲۴ قالب پست و کاروسل', 'راهنمای تایپوگرافی و گرید', 'قالب‌های استوری و پرزنتیشن'],
    imageUrl: '/src/assets/images/portfolio_nova_social_real_1797353396757.jpg',
    featured: true,
  },
  {
    id: 'kairos-coffee',
    title: 'هویت بصری و ست اداری برشته‌کاری قهوه کایروس',
    categoryId: 'branding',
    categoryLabel: 'طراحی لوگو و هویت بصری',
    orderServiceType: 'طراحی لوگو',
    client: 'برشته‌کاری تخصصی کایروس',
    industry: 'غذا، نوشیدنی و کافه تخصصی',
    year: '۱۴۰۴',
    summary: 'طراحی نشان هندسی، کتابچه برند و ست اداری با چاپ فویل بنفش و نقره‌ای.',
    description:
      'در این پروژه، هویت بصری جامع برند قهوه تخصصی کایروس با تمرکز بر تضاد بافت مات سنگی و جزئیات فویل متالیک طراحی شد. علاوه بر لوگو و مونوگرام، گایدلاین کامل برند، کارت ویزیت لمینت مخملی، لیوان اختصاصی و اقلام چاپی کافه پیاده‌سازی گردید.',
    challenge:
      'تمایز در بازار شلوغ قهوه‌های تخصصی و خلق حسی ماندگار برای جذب سفارش‌های سازمانی و شعب.',
    solution:
      'ترکیب مونوگرام هندسی الهام‌گرفته از دانه قهوه و ساعت شنی با چاپ طلاکوب متالیک و کتابچه جامع هویت بصری.',
    outcome: 'رشد ۱۲۰٪ فروش بسته‌های سازمانی در سه‌ماهه نخست پس از رونمایی هویت جدید',
    palette: ['#141418', '#8B5CF6', '#D4D4D8', '#3F3F46'],
    specs: 'Vector AI / EPS · CMYK + Foil Spot · 42-Page Brand Book',
    deliverables: ['طراحی لوگو و مونوگرام', 'کتابچه جامع برند (Brand Book)', 'ست اداری و کارت ویزیت', 'طراحی لیوان و اقلام محیطی'],
    imageUrl: '/src/assets/images/portfolio_coffee_branding_1797269253872.jpg',
    featured: true,
  },
  {
    id: 'nox-perfume',
    title: 'طراحی بسته‌بندی و شیشه عطر نیش ناکس',
    categoryId: 'packaging',
    categoryLabel: 'طراحی بسته‌بندی',
    orderServiceType: 'طراحی بسته‌بندی',
    client: 'خانه عطر ناکس',
    industry: 'عطر و محصولات لوکس',
    year: '۱۴۰۴',
    summary: 'جعبه هاردباکس مشکی مات با خطوط متالیک هولوگرافیک و تایپوگرافی مدرن.',
    description:
      'بسته‌بندی عطر لوکس ناکس با الهام از معماری شبانه و انکسار نور بر شیشه دودی طراحی شد. ساختار هاردباکس مگنتی، خط‌برش دقیق، چاپ فویل نقره‌ای-بنفش و تناسب هندسی لیبل، تجربه‌ای ماندگار در لحظه جعبه‌گشایی خلق می‌کند.',
    challenge:
      'طراحی بسته‌بندی لوکس با استاندارد چاپخانه صنعتی که در تیراژ بالا بدون خطای رجیستراسیون فویل اجرا شود.',
    solution:
      'مهندسی دقیق خط‌برش هاردباکس و به‌کارگیری خطوط هندسی متقارن با فویل سرد و شیشه چندوجهی.',
    outcome: 'تولید بی‌نقص تیراژ ۵۰۰۰ عددی و ورود به ۱۲ بوتیک عطر منتخب',
    palette: ['#18181B', '#A78BFA', '#E4E4E7', '#52525B'],
    specs: 'Packaging Die-Line · Foil Plate · 3D Product Mockup',
    deliverables: ['طراحی ساختاری هاردباکس', 'دایکات و آماده‌سازی چاپ', 'طراحی لیبل و حک درب شیشه', 'رندرهای تبلیغاتی محصول'],
    imageUrl: '/src/assets/images/portfolio_perfume_packaging_1797269258296.jpg',
    featured: true,
  },
  {
    id: 'tehran-design-week',
    title: 'کمپین پوستر و تایپوگرافی نمایشگاه طراحی معاصر',
    categoryId: 'posters',
    categoryLabel: 'پوستر و تبلیغات',
    orderServiceType: 'پوستر تبلیغاتی',
    client: 'موزه و گالری طراحی معاصر',
    industry: 'فرهنگ، هنر و رویدادها',
    year: '۱۴۰۴',
    summary: 'مجموعه پوسترهای تایپوگرافی سوئیسی به رنگ آبی نیلی روی کاغذ نود در فضای گالری.',
    description:
      'طراحی سری پوسترهای نمایشگاهی با محوریت «ساختار، تعادل و فرم». ترکیب تایپوگرافی پرقدرت نیلی با بافت گالری روشن و شبکه‌بندی دقیق، خوانایی فوق‌العاده‌ای در فضای نمایشگاهی و تبلیغات محیطی ایجاد کرده است.',
    challenge:
      'انتقال هویت نمایشگاه بین‌المللی تایپوگرافی به‌گونه‌ای که هم از فاصله ۳۰ متری بیلبوردی و هم از نزدیک گالری چشم‌نواز باشد.',
    solution:
      'ساخت شبکه مدولار ۱۲ ستونه با کنتراست خالص نیلی و نود عاجی همراه با فرم‌های هندسی برش‌خورده.',
    outcome: 'رکورد بازدید بیش از ۱۸٬۰۰۰ نفر در طول دو هفته برگزاری نمایشگاه',
    palette: ['#27286A', '#FBF7F4', '#D5D7F8', '#A5A8E0'],
    specs: '70×100 cm Print Ready · Pantone Blue · Billboard Ratio',
    deliverables: ['سری ۴ عددی پوستر نمایشگاهی', 'طراحی استرابورد و بیلبورد', 'کارت دعوت و بروشور گالری', 'نسخه‌های دیجیتال و استوری'],
    imageUrl: '/src/assets/images/portfolio_design_week_real_1797353396648.jpg',
  },
  {
    id: 'urbanedge-social',
    title: 'کمپین گرافیک اینستاگرام کالکشن پاییزه اربن‌اج',
    categoryId: 'social',
    categoryLabel: 'گرافیک شبکه‌های اجتماعی',
    orderServiceType: 'پکیج اینستاگرام',
    client: 'برند پوشاک اربن‌اج',
    industry: 'مد، فشن و پوشاک استریت‌ویر',
    year: '۱۴۰۴',
    summary: 'سیستم طراحی پست، اسلاید کاروسل و استوری تعاملی برای لانچ کالکشن جدید.',
    description:
      'طراحی یکپارچه ۲۴ پست، ۱۸ قالب استوری و ریلز کاور با هویت تاریک و کنتراست بالا برای معرفی کالکشن پاییز و زمستان. ساختار تایپوگرافی دقیق و ریتم بصری گرید باعث افزایش چشمگیر نرخ ذخیره پست‌ها و کلیک روی لینک خرید شد.',
    challenge:
      'افزایش نرخ تبدیل استوری‌های فروش و ایجاد یک هویت متمایز در کمپین لانچ فصل سرد.',
    solution:
      'استفاده از تیترهای بولد ادیتوریال، قاب‌بندی پرکنتراست محصولات و دکمه‌های فراخوان واضح در اسلایدهای استوری.',
    outcome: 'رشد ۲.۷ برابری کلیک لینک خرید در هفته اول لانچ کالکشن',
    palette: ['#09090B', '#8B5CF6', '#06B6D4', '#F4F4F5'],
    specs: 'Figma & PSD Templates · Motion Story Kit · Grid Plan',
    deliverables: ['۲۴ قالب پست و کاروسل', '۱۸ استوری تبلیغاتی و فروش', 'کاورهای هایلایت و ریلز', 'راهنمای چیدمان گرید پیج'],
    imageUrl: '/src/assets/images/portfolio_social_campaign_1797269253172.jpg',
  },
  {
    id: 'arc-studio',
    title: 'مونوگرام و اوراق اداری دفتر معماری آرک',
    categoryId: 'branding',
    categoryLabel: 'طراحی لوگو و هویت بصری',
    orderServiceType: 'ست اداری',
    client: 'دفتر مهندسی و معماری آرک',
    industry: 'معماری و مهندسی سازه',
    year: '۱۴۰۴',
    summary: 'نشانه مونوگرام مینیمال و ست اوراق اداری با چاپ داغی روی مقوای کتان ذغالی.',
    description:
      'برای استودیو معماری آرک، نشانه‌ای بر پایه هندسه سازه و فضای منفی طراحی شد که بدون نیاز به رنگ اضافه، صرفاً با تکنیک داغی (Deboss) روی کاغذ کتان سنگین بیشترین وقار و ماندگاری را ایجاد کند.',
    challenge:
      'خلق یک نشان معماری که روی اسناد رسمی، فولدرهای پرزنتیشن و تابلوهای پروژه‌های ساختمانی خوانایی مطلق داشته باشد.',
    solution:
      'طراحی مونوگرام خطی با نسبت طلایی و تنظیم دقیق عمق کلیشه داغی برای چاپ روی مقوای ۴۰۰ گرمی کتان.',
    outcome: 'تحویل کامل ست اوراق و استفاده در ۶ پروژه برج‌سازی و ویلایی',
    palette: ['#27272A', '#18181B', '#A1A1AA', '#E4E4E7'],
    specs: 'Deboss Cliché Vector · A4 Folder · Business Card',
    deliverables: ['لوگو و مونوگرام معماری', 'فولدر پرزنتیشن و سربرگ', 'کارت ویزیت داغی و پاکت', 'قالب پورتفولیو PDF'],
    imageUrl: '/src/assets/images/portfolio_arch_monogram_1797269253956.jpg',
  },
  {
    id: 'botanica-serum',
    title: 'بسته‌بندی سرم گیاهی شبانه بوتانیکا',
    categoryId: 'packaging',
    categoryLabel: 'طراحی بسته‌بندی',
    orderServiceType: 'طراحی بسته‌بندی',
    client: 'لابراتوار مراقبت پوست بوتانیکا',
    industry: 'آرایشی، بهداشتی و مراقبت پوست',
    year: '۱۴۰۳',
    summary: 'تیوب استوانه‌ای مات و بطری شیشه‌ای سندبلاست با تایپوگرافی کلینیکال و لوکس.',
    description:
      'طراحی کامل لاین بسته‌بندی سرم‌های گیاهی با رویکرد مینیمالیسم آرام و اصیل. انتخاب شیشه کهربایی مات برای محافظت از ترکیبات موثره و جعبه استوانه‌ای مشکی با چاپ نقره‌کوب ظریف، جایگاه برند را در رده لوکس تثبیت کرد.',
    challenge:
      'الزامات قانونی درج ترکیبات داروخانه‌ای در فضای محدود لیبل ۳۰ میلی‌لیتری بدون شلوغ شدن ظاهر لوکس محصول.',
    solution:
      'تفکیک اطلاعات بالینی در بروشور تاشو داخل استوانه و حفظ خلوص تایپوگرافی روی شیشه و تیوب بیرونی.',
    outcome: 'پذیرش محصول در ۳۰ داروخانه و فروشگاه تخصصی مراقبت پوست',
    palette: ['#1C1917', '#785A3A', '#E7E5E4', '#A8A29E'],
    specs: 'Cylindrical Tube Die-Line · Silk Screen Glass · Leaflet',
    deliverables: ['طراحی لیبل شیشه قطره‌چکان', 'گرافیک جعبه استوانه‌ای', 'بروشور راهنمای مصرف', 'عکاسی و موکاپ محصول'],
    imageUrl: '/src/assets/images/portfolio_skincare_packaging_1797269261433.jpg',
  },
  {
    id: 'flux-form-poster',
    title: 'مجموعه پوستر نمایشگاه طراحی معاصر فلاکس و فرم',
    categoryId: 'posters',
    categoryLabel: 'پوستر و تبلیغات',
    orderServiceType: 'پوستر تبلیغاتی',
    client: 'گالری هنر معاصر ۴۰۴',
    industry: 'گالری هنر و طراحی گرافیک',
    year: '۱۴۰۳',
    summary: 'پوستر نمایشگاهی با فرم‌های کروم سیال، شبکه مدولار و نورپردازی نمایشگاهی.',
    description:
      'این مجموعه پوستر برای نمایشگاه سالانه طراحی گرافیک معاصر خلق شده است. ترکیب فرم‌های سه‌بعدی مایع با گرید دقیق سوئیسی و تایپوگرافی پرکنتراست، ضمن حفظ خوانایی در ابعاد شهری و گالری، هویت پیشرو رویداد را منتقل می‌کند.',
    challenge:
      'ایجاد تعادل میان فرم‌های ارگانیک سه‌بعدی و نظم سخت‌گیرانه گرید تایپوگرافی برای چاپ افست باکیفیت.',
    solution:
      'رندرینگ نورپردازی با رزولوشن بالا و هم‌ترازی دقیق تایپوگرافی با خطوط شبکه ۴×۴.',
    outcome: 'انتخاب به‌عنوان پوستر برگزیده فصل در رویداد گالری‌های مستقل',
    palette: ['#18181B', '#8B5CF6', '#22D3EE', '#F4F4F5'],
    specs: '300 DPI Offset Print · 70×100 cm · Exhibition Banner',
    deliverables: ['پوستر اصلی ۷۰×۱۰۰ سانتی‌متر', 'بنرهای محیطی و بیلبورد', 'بروشور معرفی هنرمندان', 'نسخه‌های دیجیتال و استوری'],
    imageUrl: '/src/assets/images/portfolio_festival_poster_1797269256871.jpg',
  },
];

export const CLIENT_BRANDS = [
  { name: 'برشته‌کاری کایروس', field: 'قهوه تخصصی', code: 'KR' },
  { name: 'خانه عطر ناکس', field: 'عطر و لوکس', code: 'NX' },
  { name: 'استودیو اوریون', field: 'معماری داخلی', code: 'OR' },
  { name: 'دفتر معماری آرک', field: 'سازه و معماری', code: 'AR' },
  { name: 'لابراتوار بوتانیکا', field: 'مراقبت پوست', code: 'BT' },
  { name: 'پوشاک اربن‌اج', field: 'فشن و استریت‌ویر', code: 'UE' },
];

export const DELIVERY_STANDARDS = [
  {
    title: 'فایل‌های برداری و لایه‌باز',
    detail: 'تحویل کامل AI، EPS، SVG و PDF با قابلیت بزرگ‌نمایی بی‌نهایت بدون افت کیفیت',
  },
  {
    title: 'آماده‌سازی استاندارد چاپخانه',
    detail: 'تنظیم دقیق پروفایل رنگی CMYK، کد پنتون، حاشیه برش (Bleed) و خطوط دایکات',
  },
  {
    title: 'سند راهنمای هویت بصری',
    detail: 'ارائه کتابچه کاربرد لوگو، پالت رنگ، فونت سازمانی و قواعد استفاده در محیط‌های مختلف',
  },
  {
    title: 'مالکیت ۱۰۰٪ معنوی کارفرما',
    detail: 'تمامی طرح‌ها اختصاصی خلق شده و پس از تایید، مالکیت کامل آن به کارفرما منتقل می‌شود',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'service-logo',
    index: '۰۱',
    title: 'طراحی لوگو و هویت بصری',
    description:
      'خلق نشانه اختصاصی، پالت رنگی، تایپوگرافی، ست اداری و کتابچه راهنمای برند برای تثبیت جایگاه متمایز کسب‌وکار شما در بازار.',
    turnaround: 'تحویل اولیه: ۵ تا ۷ روز کاری',
    revisions: 'تا ۳ مرحله اصلاح تخصصی',
    formats: 'AI · EPS · SVG · PDF · PNG',
    deliverableSummary: 'فایل برداری لایه‌باز · گایدلاین برند · موکاپ واقعی',
    orderServiceType: 'طراحی لوگو',
    iconKey: 'logo',
  },
  {
    id: 'service-social',
    index: '۰۲',
    title: 'طراحی پست و استوری اینستاگرام',
    description:
      'طراحی حرفه‌ای گرید پیج، اسلایدهای کاروسل، استوری‌های فروش و کاور ریلز با هدف افزایش تعامل، نرخ ذخیره و اعتماد مخاطب.',
    turnaround: 'تحویل پکیج: ۳ تا ۵ روز کاری',
    revisions: '۲ مرحله اصلاح بر اساس بازخورد',
    formats: 'Figma · PSD · High-Res JPG/PNG',
    deliverableSummary: 'پکیج پست و استوری · کاور ریلز · فایل قابل ویرایش',
    orderServiceType: 'پکیج اینستاگرام',
    iconKey: 'social',
  },
  {
    id: 'service-print',
    index: '۰۳',
    title: 'طراحی کاتالوگ، بنر و بسته‌بندی',
    description:
      'طراحی دقیق پوسترهای تبلیغاتی، کاتالوگ محصولات، بیلبورد و بسته‌بندی‌های لوکس کاملاً استاندارد و آماده ارسال به چاپخانه.',
    turnaround: 'تحویل پروژه: ۴ تا ۱۰ روز کاری',
    revisions: '۲ تا ۳ مرحله اصلاح + بررسی پیش‌چاپ',
    formats: 'CMYK Print PDF · Die-Line AI · 3D Mockup',
    deliverableSummary: 'فایل چاپی CMYK · خط‌برش و دایکات · پیش‌نمایش سه‌بعدی',
    orderServiceType: 'پوستر تبلیغاتی',
    iconKey: 'print',
  },
  {
    id: 'service-motion',
    index: '۰۴',
    title: 'تدوین و موشن گرافیک',
    description:
      'ساخت لوگوموشن، تیزرهای تبلیغاتی کوتاه، استوری موشن و تدوین ریلزهای ریتمیک برای جذب نگاه مخاطب در سه ثانیه اول.',
    turnaround: 'تحویل پروژه: ۴ تا ۷ روز کاری',
    revisions: '۲ مرحله اصلاح ریتم و تایپوگرافی',
    formats: 'MP4 4K · Reels 9:16 · Alpha MOV',
    deliverableSummary: 'خروجی 4K و عمودی · صداگذاری حرفه‌ای · تایپوگرافی متحرک',
    orderServiceType: 'تدوین و موشن گرافیک',
    iconKey: 'motion',
  },
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'pkg-startup',
    name: 'پکیج پایه استارتاپ',
    subtitle: 'مناسب کسب‌وکارهای نوپا و برندهای شخصی',
    priceLabel: 'از ۶.۵ میلیون تومان',
    budgetMatch: '۵ تا ۱۰ میلیون تومان',
    turnaround: '۵ تا ۷ روز کاری',
    revisions: '۲ مرحله اصلاح',
    serviceType: 'طراحی لوگو',
    features: [
      'ارائه ۲ اتود اولیه اختصاصی لوگو',
      'تعیین پالت رنگ و فونت پیشنهادی برند',
      'تحویل فایل‌های برداری AI، SVG و PNG شفاف',
      '۳ موکاپ پرزنتیشن واقعی برای شبکه‌های اجتماعی',
      'پروفایل عکس و کاور استاندارد صفحات اجتماعی',
    ],
  },
  {
    id: 'pkg-brand-pro',
    name: 'پکیج جامع هویت بصری',
    subtitle: 'کامل‌ترین انتخاب برای برندهای رو‌به‌رشد و شرکت‌ها',
    priceLabel: 'از ۱۴ میلیون تومان',
    budgetMatch: '۱۰ تا ۲۰ میلیون تومان',
    turnaround: '۱۰ تا ۱۴ روز کاری',
    revisions: '۳ مرحله اصلاح دقیق',
    recommended: true,
    serviceType: 'ست اداری',
    features: [
      'ارائه ۳ اتود استراتژیک لوگو و مونوگرام',
      'طراحی ست اداری کامل (کارت ویزیت، سربرگ، پاکت، فولدر)',
      'تدوین کتابچه راهنمای هویت بصری (Brand Book)',
      'طراحی ۶ قالب پایه پست و استوری هم‌راستا با برند',
      'آماده‌سازی فایل‌های چاپی CMYK و نظارت پیش‌چاپ',
    ],
  },
  {
    id: 'pkg-social-growth',
    name: 'پکیج رشد شبکه‌های اجتماعی',
    subtitle: 'ویژه فروشگاه‌ها و پیج‌های فعال اینستاگرام',
    priceLabel: 'از ۸.۵ میلیون تومان',
    budgetMatch: '۵ تا ۱۰ میلیون تومان',
    turnaround: '۴ تا ۶ روز کاری',
    revisions: '۲ مرحله اصلاح در هر بسته',
    serviceType: 'پکیج اینستاگرام',
    features: [
      'طراحی ۱۲ پست (تک‌صفحه‌ای و کاروسل تعاملی)',
      'طراحی ۱۰ قالب استوری فروش و اطلاع‌رسانی',
      'ساخت ۵ کاور اختصاصی ریلز و آیکون‌های هایلایت',
      'تحویل فایل‌های لایه‌باز قابل ویرایش در Figma یا PSD',
      'چیدمان و سناریوی بصری هماهنگ برای کل گرید پیج',
    ],
  },
];

export const STUDIO_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'آیا فایل‌های لایه‌باز و برداری در پایان کار تحویل داده می‌شود؟',
    answer:
      'بله؛ پس از تایید نهایی و تسویه، تمامی فایل‌های اصلی و لایه‌باز (AI، EPS، SVG، PSD یا Figma) به همراه نسخه‌های آماده چاپ (CMYK) و نسخه‌های بهینه وب و موبایل به‌طور کامل در اختیار شما قرار می‌گیرد.',
  },
  {
    id: 'faq-2',
    question: 'شرایط پرداخت هزینه پروژه‌ها به چه صورت است؟',
    answer:
      'پرداخت در ادمان گرافیک به‌صورت دو مرحله‌ای و شفاف انجام می‌شود: ۵۰٪ مبلغ پس از تایید بریف و پیش‌فاکتور برای شروع فرآیند اتودزنی و ۵۰٪ باقی‌مانده هم‌زمان با تایید نهایی و پیش از تحویل فایل‌های اصلی.',
  },
  {
    id: 'faq-3',
    question: 'در صورت نیاز به تغییر در اتودهای اولیه، چند مرحله اصلاح داریم؟',
    answer:
      'بسته به پکیج انتخابی بین ۲ تا ۳ مرحله بازبینی و اصلاح جزئی روی اتود منتخب وجود دارد تا خروجی دقیقاً مطابق سلیقه، هدف بازار و استانداردهای بصری برند شما نهایی شود.',
  },
  {
    id: 'faq-4',
    question: 'آیا امکان ثبت سفارش فوری (تحویل زیر ۵ روز) وجود دارد؟',
    answer:
      'بله؛ در فرم ثبت سفارش می‌توانید گزینه «فوری (۳ تا ۵ روز)» را انتخاب کنید. با توجه به اولویت‌بندی ظرفیت استودیو، زمان‌بندی دقیق و تعرفه فوری پیش از شروع به شما اعلام می‌شود.',
  },
  {
    id: 'faq-5',
    question: 'آیا فایل‌های بسته‌بندی و کاتالوگ مستقیماً قابل ارسال به چاپخانه هستند؟',
    answer:
      'کاملاً. تمامی پروژه‌های چاپی با پروفایل رنگ استاندارد CMYK، رزولوشن ۳۰۰ DPI، حاشیه برش (Bleed)، خطوط تا و دایکات دقیق آماده می‌شوند تا در چاپخانه بدون هیچ خطای فنی اجرا شوند.',
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '۰۱',
    title: 'مشاوره و دریافت بریف',
    description: 'بررسی دقیق هدف برند، مخاطب هدف، رقبا و سبک بصری مورد نظر شما.',
  },
  {
    number: '۰۲',
    title: 'ایده‌پردازی و اتود اولیه',
    description: 'اجرای کانسپت‌های اختصاصی و ارسال پیش‌نمایش روی موکاپ‌های واقعی.',
  },
  {
    number: '۰۳',
    title: 'بازبینی و اصلاح دقیق',
    description: 'اعمال نظرات شما با دقت میلی‌متری تا رسیدن به نتیجه بی‌نقص.',
  },
  {
    number: '۰۴',
    title: 'تحویل فایل‌های نهایی',
    description: 'ارسال کامل فایل‌های لایه‌باز، برداری، چاپی و نسخه‌های بهینه وب.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'بازطراحی هویت بصری و بسته‌بندی قهوه کایروس باعث شد در همان سه‌ماهه اول همکاری، فروش شعب و سفارش‌های سازمانی ما بیش از ۲ برابر رشد کند.',
    author: 'امیرحسین مرادی',
    role: 'هم‌بنیان‌گذار',
    company: 'برشته‌کاری کایروس',
    outcome: 'رشد ۱۲۰٪ فروش سازمانی در ۳ ماه',
  },
  {
    id: 't2',
    quote:
      'نظم در تحویل، درک عمیق از برندینگ مدرن و کیفیت خروجی پست‌ها و استوری‌های کمپین پاییزه، نرخ تعامل پیج ما را به‌شکل ملموسی متحول کرد.',
    author: 'نیلوفر شریفی',
    role: 'مدیر بازاریابی',
    company: 'پوشاک اربن‌اج',
    outcome: 'افزایش ۳.۲ برابری ذخیره پست‌ها',
  },
  {
    id: 't3',
    quote:
      'برای طراحی جعبه عطر ناکس به دنبال جزئیات دقیق چاپ و حس لوکس بودیم. خروجی فایل‌های دایکات و فویل بدون کوچک‌ترین خطا در چاپخانه اجرا شد.',
    author: 'سعید کبیری',
    role: 'مدیر محصول',
    company: 'خانه عطر ناکس',
    outcome: 'اجرای چاپی بدون خطا در تیراژ ۵۰۰۰ عددی',
  },
];

export const ORDER_SERVICE_OPTIONS: OrderServiceType[] = [
  'طراحی لوگو',
  'پکیج اینستاگرام',
  'پوستر تبلیغاتی',
  'ست اداری',
  'طراحی بسته‌بندی',
  'تدوین و موشن گرافیک',
  'سایر موارد',
];

export const ORDER_VISUAL_STYLES: string[] = [
  'مینیمال و لوکس',
  'مدرن و جسور',
  'کلاسیک و اصیل',
  'تایپوگرافی محور',
  'صنعتی و مهندسی',
];

export const BUDGET_OPTIONS: string[] = [
  'زیر ۵ میلیون تومان',
  '۵ تا ۱۰ میلیون تومان',
  '۱۰ تا ۲۰ میلیون تومان',
  'بالای ۲۰ میلیون تومان',
  'نیاز به مشاوره و برآورد',
];

export const DEADLINE_OPTIONS: { value: string; label: string; hint: string }[] = [
  { value: 'فوری (۳ تا ۵ روز)', label: 'فوری', hint: '۳ تا ۵ روز کاری' },
  { value: 'عادی (۱ تا ۲ هفته)', label: 'عادی', hint: '۱ تا ۲ هفته کاری' },
  { value: 'منعطف (بیش از ۲ هفته)', label: 'منعطف', hint: 'بیش از ۲ هفته' },
];

export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: 'instagram',
    name: 'اینستاگرام',
    handle: STUDIO_CONTACT.instagramHandle,
    copyValue: STUDIO_CONTACT.instagramHandle,
    copyLabel: 'کپی آیدی',
    actionLabel: 'مشاهده صفحه اینستاگرام',
    href: STUDIO_CONTACT.instagramUrl,
    description: 'نمونه‌کارهای روزانه، پشت‌صحنه طراحی و استوری‌های آموزشی برندینگ',
  },
  {
    id: 'whatsapp',
    name: 'واتس‌اپ',
    handle: STUDIO_CONTACT.whatsappDisplay,
    copyValue: STUDIO_CONTACT.whatsappCopyRaw,
    copyLabel: 'کپی شماره',
    actionLabel: 'شروع چت مستقیم در واتس‌اپ',
    href: `https://wa.me/${STUDIO_CONTACT.whatsappNumberInternational}?text=${encodeURIComponent(
      'سلام وقت بخیر، جهت مشاوره و ثبت سفارش طراحی گرافیک پیام می‌دهم.'
    )}`,
    description: 'پاسخ‌گویی سریع برای مشاوره پروژه، ارسال فایل و هماهنگی فوری سفارش‌ها',
  },
  {
    id: 'telegram',
    name: 'تلگرام',
    handle: STUDIO_CONTACT.telegramHandle,
    copyValue: STUDIO_CONTACT.telegramHandle,
    copyLabel: 'کپی آیدی',
    actionLabel: 'ارسال پیام در تلگرام',
    href: STUDIO_CONTACT.telegramUrl,
    description: 'ارسال فایل‌های بریف، عکس‌های باکیفیت و پیگیری مراحل اجرای پروژه',
  },
];

export const STUDIO_TOOLS = [
  { name: 'Adobe Illustrator', role: 'طراحی وکتور و لوگو' },
  { name: 'Adobe Photoshop', role: 'ادیت، موکاپ و گرافیک تبلیغاتی' },
  { name: 'Figma', role: 'سیستم طراحی و پکیج شبکه اجتماعی' },
  { name: 'Adobe InDesign', role: 'کاتالوگ، کتابچه برند و صفحه‌آرایی' },
  { name: 'After Effects', role: 'لوگوموشن و موشن‌گرافیک' },
  { name: 'Print Pre-Press', role: 'دایکات، فویل و نظارت چاپخانه' },
];

export const HERO_METRICS = [
  { value: '+۱۲۰', label: 'پروژه هویت بصری و گرافیک در ۵ سال' },
  { value: '۴۸ ساعت', label: 'میانگین زمان ارائه اتود اولیه' },
  { value: '۹۸٪', label: 'رضایت و همکاری مجدد کارفرمایان' },
  { value: '۱۰۰٪', label: 'تحویل فایل لایه‌باز و آماده چاپ' },
];
