export type NavLink = { label: string; href: string }

export type NavColumn = { title?: string; links: NavLink[] }

export type NavCard = { label: string; href: string; image: string }

export type NavPromo = { title: string; cta: string; href: string }

export type NavItem = {
  label: string
  href: string
  /** simple dropdown list */
  submenu?: NavLink[]
  /** grouped mega menu columns */
  columns?: NavColumn[]
  /** image-card mega menu */
  cards?: NavCard[]
  /** promo blocks inside a mega menu */
  promos?: NavPromo[]
}

export const nav: NavItem[] = [
  {
    label: 'عن بصائر',
    href: '/about',
    columns: [
      {
        links: [
          { label: 'من نحن', href: '/about' },
          { label: 'الرؤية', href: '/about#vision' },
          { label: 'الرسالة', href: '/about#vision' },
          { label: 'القيم', href: '/about#vision' },
        ],
      },
      {
        links: [
          { label: 'مجلس الأمناء', href: '/about#members' },
          { label: 'مجلس الإدارة', href: '/about#management' },
          { label: 'الهيكل التنظيمي', href: '/about#structure' },
        ],
      },
    ],
    promos: [
      {
        title: 'هيئة بصائر العالمية',
        cta: 'تواصل الآن',
        href: '/partnerships#contact',
      },
    ],
  },
  {
    label: 'التحديات',
    href: '/challenges',
    cards: [
      {
        label: 'الإحصائيات',
        href: '/challenges#stats',
        image: '/img/menu/challenges-stats.jpg',
      },
      {
        label: 'أوجه الخطورة',
        href: '/challenges#risks',
        image: '/img/menu/challenges-risks.jpg',
      },
      {
        label: 'الشحرورية',
        href: '/challenges#shahrouri',
        image: '/img/menu/challenges-shahrouri.jpg',
      },
      {
        label: 'الإلحاد الرقمي',
        href: '/challenges#digital',
        image: '/img/menu/challenges-digital.jpg',
      },
      {
        label: 'تقارير وتحليلات الظاهرة',
        href: '/challenges#reports',
        image: '/img/menu/challenges-reports.jpg',
      },
    ],
  },
  {
    label: 'الإنتاج',
    href: '/programs',
    columns: [
      {
        title: 'البرامج',
        links: [
          { label: 'الدراسات والبحوث', href: '/programs#research' },
          { label: 'الردود والاستشارات العقدية', href: '/programs#fatwa' },
          { label: 'الدعم النفسي والإرشاد', href: '/programs#psychological' },
          { label: 'التدريب والتأهيل', href: '/programs#training' },
          { label: 'المنصة التعليمية', href: '/programs#platform' },
          { label: 'القصيرة', href: '/programs#short-term' },
          { label: 'المتوسطة', href: '/programs#medium-term' },
          { label: 'الطويلة', href: '/programs#long-term' },
        ],
      },
      {
        title: 'الإعلام',
        links: [
          { label: 'البرامج الوثائقية', href: '/media#documentary' },
          { label: 'الفيديوهات', href: '/media#videos' },
          { label: 'بودكاست بصائر', href: '/media#podcast' },
          { label: 'الحملات العالمية', href: '/media#campaigns' },
          { label: 'البيانات والأخبار', href: '/media#news' },
          { label: 'الفعاليات والمؤتمرات', href: '/media#events' },
        ],
      },
    ],
    promos: [
      {
        title: 'مسارات معرفية لبناء اليقين',
        cta: 'البرامج',
        href: '/programs',
      },
      {
        title: 'الرسوخ العلمي والخطاب المتجدد',
        cta: 'الإعلام',
        href: '/media',
      },
    ],
  },
  {
    label: 'المرصد',
    href: '/observatory',
    submenu: [
      { label: 'مرصد بصائر العالمي', href: '/observatory#observatory' },
      { label: 'مؤشرات الإلحاد', href: '/observatory#indicators' },
      { label: 'التقارير السنوية', href: '/observatory#annual-reports' },
      { label: 'التحليلات الدورية', href: '/observatory#analyses' },
    ],
  },
  {
    label: 'الشراكات',
    href: '/partnerships',
    submenu: [
      { label: 'العلاقات الدولية', href: '/partnerships#international' },
      { label: 'التعاون الأكاديمي', href: '/partnerships#academic' },
      { label: 'المكاتب الإقليمية', href: '/partnerships#offices' },
      { label: 'التطوع', href: '/partnerships#volunteer' },
      { label: 'التبرع', href: '/partnerships#donate' },
      { label: 'صندوق الوقف', href: '/partnerships#endowment' },
      { label: 'التواصل', href: '/partnerships#contact' },
    ],
  },
]

export const footerQuickLinks: NavLink[] = [
  { label: 'من نحن', href: '/about' },
  { label: 'الشحرورية', href: '/challenges#shahrouri' },
  { label: 'البرامج', href: '/programs' },
  { label: 'التطوع', href: '/partnerships#volunteer' },
  { label: 'القنوات', href: '/media#podcast' },
  { label: 'التواصل', href: '/partnerships#contact' },
]
