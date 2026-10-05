import type { ValueIconName } from '@/components/icons-values'

export const observatoryIntro = {
  subtitle: 'رصد عالمي ومنهجي',
  statement:
    'مرصد متخصص يتتبَّع مؤشرات الإلحاد عالمياً، ويصدر تقارير وتحليلات دورية لصنّاع القرار والباحثين والإعلاميين.',
  text: 'يعمل مرصد بصائر العالمي على بناء قاعدة بيانات مرجعية تتتبَّع تطور ظاهرة الإلحاد ومدارسها الفكرية في العالم الإسلامي والغرب، وتحلِّل أنماط انتشارها، وتقيس أثرها بأدوات بحثية حديثة.',
}

export const observatoryStats = [
  { value: 50, suffix: '+', label: 'منصة إلحادية مرصودة عالمياً' },
  { value: 12, suffix: '', label: 'دولة يغطّيها الرصد' },
  { value: 4, suffix: '', label: 'تيارات إلحادية رئيسية تُتابَع' },
  { value: 365, suffix: '', label: 'يوم رصد متواصل' },
]

export type IndicatorTone = 'gold' | 'primary' | 'ink' | 'muted'

export const indicators: {
  icon: ValueIconName
  title: string
  subtitle: string
  metricLabel: string
  metricValue: string
  barPercent: number
  text: string
  tone: IndicatorTone
}[] = [
  {
    icon: 'trendUp',
    title: 'مؤشر الانتشار الرقمي',
    subtitle: 'يقيس حجم المتابعة لمنصات الإلحاد',
    metricLabel: 'نمو سنوي',
    metricValue: '+42%',
    barPercent: 78,
    text: 'يتجاوز عدد المتابعين لأبرز منصات الإلحاد العربية الـ30 مليون مشترك، مع نمو متسارع على تيك توك ويوتيوب.',
    tone: 'gold',
  },
  {
    icon: 'users',
    title: 'مؤشر التوزّع العمري',
    subtitle: 'الفئات الأكثر تأثراً بالإلحاد',
    metricLabel: 'جيل Gen Z (18-30)',
    metricValue: '65%',
    barPercent: 65,
    text: 'الفئة العمرية 18-30 تمثّل غالبية متابعي المحتوى الإلحادي، مع تنامي واضح بين المراهقين دون 18 عاماً.',
    tone: 'primary',
  },
  {
    icon: 'globe',
    title: 'مؤشر التوزّع الجغرافي',
    subtitle: 'الدول والمناطق الأكثر تأثراً',
    metricLabel: 'الجاليات في الغرب',
    metricValue: 'حتى 22%',
    barPercent: 55,
    text: 'تصاعد ملحوظ في الشرق الأوسط وشمال إفريقيا، ووصول الإلحاد إلى قلب الجامعات الإسلامية في إندونيسيا وماليزيا.',
    tone: 'ink',
  },
  {
    icon: 'network',
    title: 'مؤشر التيارات الفكرية',
    subtitle: 'أبرز التيارات النشطة',
    metricLabel: '4 فروع رئيسية',
    metricValue: 'باطني / روحي / مادي / نسوي',
    barPercent: 100,
    text: 'تقسيم منهجي لأربعة فروع: الإلحاد الباطني (الشحرورية)، الروحي، المادي، والنسوي، مع تتبع أدبيات كل تيار.',
    tone: 'muted',
  },
]

export const annualReports = [
  {
    year: '2026',
    title: 'حال الإلحاد في العالم الإسلامي 2026',
    text: 'رصد شامل لأبرز التحولات والتيارات والمنصات خلال العام.',
    status: 'قادم قريباً',
  },
  {
    year: '2027',
    title: 'جيل Gen Z وتيارات الإلحاد الرقمي 2027',
    text: 'دراسة معمَّقة عن أنماط استهلاك المحتوى الإلحادي في الفئة العمرية الصاعدة.',
    status: 'قيد الإعداد',
  },
  {
    year: '2028',
    title: 'الإلحاد في الجاليات المسلمة بالغرب 2028',
    text: 'قراءة في ظاهرة الجيل الثاني الملحد، ومحفزاتها الاجتماعية والفكرية.',
    status: 'قيد الإعداد',
  },
]

export const analyses: {
  icon: ValueIconName
  tag: string
  title: string
  text: string
  wide?: boolean
}[] = [
  {
    icon: 'calendar',
    tag: 'تحليل أسبوعي',
    title: 'رصد المنصات الإلحادية',
    text: 'رصد أسبوعي لأبرز محتوى منصات الإلحاد العربية، مع تصنيف الموضوعات وقياس التفاعل.',
  },
  {
    icon: 'calendar',
    tag: 'تحليل شهري',
    title: 'قراءة في الفتاوى والمواقف',
    text: 'تحليل شهري لأبرز الفتاوى والمواقف الفكرية الصادرة من المنصات المختلفة وتقييمها.',
  },
  {
    icon: 'calendar',
    tag: 'تحليل فصلي',
    title: 'مؤشرات الإلحاد الفصلية',
    text: 'تقرير ربع سنوي يجمع مؤشرات الانتشار والتوزع العمري والجغرافي والتيارات الفكرية.',
  },
  {
    icon: 'graduate',
    tag: 'دراسة معمَّقة',
    title: 'تفكيك الشحرورية: قراءة منهجية',
    text: 'دراسة متخصصة لتفكيك أكبر فتنة باطنية في تاريخ الأمة، مع نقد منهجي لأطروحات محمد شحرور وأتباعه على قناة "مجتمع".',
    wide: true,
  },
  {
    icon: 'flask',
    tag: 'دراسة معمَّقة',
    title: 'الإلحاد الروحي والباراسيكولوجي',
    text: 'قراءة في موجة التناسخ والكارما والفيض التي تروَّج لها قنوات تجاوزت 174 مليون مشاهدة.',
    wide: true,
  },
]

export const methodology: {
  icon: ValueIconName
  title: string
  text: string
}[] = [
  {
    icon: 'search',
    title: '١. الرصد',
    text: 'رصد المنصات والمحتوى الإلحادي عبر أدوات متخصصة',
  },
  {
    icon: 'filter',
    title: '٢. التصنيف',
    text: 'تصنيف المحتوى ضمن التيارات الأربعة بمعايير محدّدة',
  },
  {
    icon: 'pieChart',
    title: '٣. التحليل',
    text: 'تحليل البيانات بأدوات إحصائية ومنهجية معتمدة',
  },
  {
    icon: 'fileChart',
    title: '٤. النشر',
    text: 'إصدار تقارير وتحليلات للباحثين وصنّاع القرار',
  },
]

export const observatoryCta = {
  title: 'اطلب تقريراً أو شارك بياناتك مع المرصد',
  text: 'للباحثين والإعلاميين وصنّاع القرار: تواصل مع المرصد للحصول على تقارير مخصَّصة أو للتعاون البحثي.',
  buttonLabel: 'تواصل مع المرصد',
}
