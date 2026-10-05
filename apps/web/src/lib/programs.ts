import type { ValueIconName } from '@/components/icons-values'

export type Tone = 'primary' | 'gold' | 'ink'

export const programsIntro = {
  subtitle: 'منظومة البرامج',
  statement:
    'برامج عملية متكاملة لمواجهة الإلحاد بفروعه الأربعة، ومساندة الشباب بمحتوى راسخ وموثّق وجذّاب.',
  text: 'تعمل بصائر عبر خمس وحدات برامجية تتكامل لتشكّل منظومة شاملة من الدراسات، والإفتاء، والدعم النفسي، والتدريب، والتعليم، تُقدَّم في إطار خطة زمنية قصيرة ومتوسطة وطويلة الأمد.',
}

export const units: {
  id: string
  icon: ValueIconName
  title: string
  text: string
  tone: Tone
}[] = [
  {
    id: 'research',
    icon: 'microscope',
    title: 'الدراسات والبحوث',
    text: 'إصدار دراسات أكاديمية محكّمة، وإنشاء قاعدة بيانات للشبهات والردود، وإعداد موسوعة علمية متكاملة في الرد على الإلحاد.',
    tone: 'primary',
  },
  {
    id: 'fatwa',
    icon: 'chat',
    title: 'الردود والاستشارات العقدية',
    text: 'استقبال أسئلة الشبهات والرد عليها بمنهجية شرعية وعقلية، وعقد جلسات خاصة للشباب المتشكّك بسرية تامة.',
    tone: 'gold',
  },
  {
    id: 'psychological',
    icon: 'heartPulse',
    title: 'الدعم النفسي والإرشاد',
    text: 'جلسات دعم نفسي وتربوي، وبرامج علاج الإلحاد الناتج من صدمات نفسية، وفريق متخصص لاحتواء أزمات الشك الوجودي.',
    tone: 'ink',
  },
  {
    id: 'training',
    icon: 'graduate',
    title: 'التدريب والتأهيل',
    text: 'دورات تخصصية للمحاورين والدعاة، وصناعة باحثين متخصصين في نقد الإلحاد وفلسفاته المعاصرة.',
    tone: 'primary',
  },
  {
    id: 'platform',
    icon: 'laptop',
    title: 'المنصة التعليمية',
    text: 'دورات في تحقيق الإيمان، ودراسات نقدية للفلسفات المادية، والرد على الإلحاد والفلسفات الحديثة بمحتوى متقن.',
    tone: 'gold',
  },
]

export const timeline: {
  id: string
  number: string
  badgeIcon: ValueIconName
  badge: string
  title: string
  items: string[]
  tone: Tone
}[] = [
  {
    id: 'short-term',
    number: '01',
    badgeIcon: 'bolt',
    badge: 'سريعة الأثر',
    title: 'البرامج القصيرة',
    items: [
      'إنتاج مقاطع قصيرة للرد على الشبهات المنتشرة',
      'تنظيم ندوات شهرية عبر الإنترنت',
      'إطلاق خط ساخن للاستشارات',
    ],
    tone: 'primary',
  },
  {
    id: 'medium-term',
    number: '02',
    badgeIcon: 'clock',
    badge: 'السنة الثانية والثالثة',
    title: 'البرامج المتوسطة',
    items: [
      'إصدار 20 بحثاً علمياً محكَّماً سنوياً',
      'إعداد مواد تعليمية للمدارس والجامعات',
      'برنامج "الباحث المتخصص في الإلحاد المعاصر"',
    ],
    tone: 'gold',
  },
  {
    id: 'long-term',
    number: '03',
    badgeIcon: 'infinity',
    badge: '3-5 سنوات وأكثر',
    title: 'البرامج الطويلة',
    items: [
      'مشروع "بصائر أكاديمي" لإصدار مقررات جامعية',
      'إعداد موسوعة معرفية في 30 مجلداً',
      'تأسيس مركز عالمي للدعم النفسي للشباب',
    ],
    tone: 'ink',
  },
]

export const programStats = [
  { value: 20, suffix: '+', label: 'بحث علمي محكَّم سنوياً' },
  { value: 1000, suffix: '', label: 'متخصص ومحاور سيُدرَّبون' },
  { value: 30, suffix: '', label: 'مجلد في الموسوعة المعرفية' },
  { value: 4, suffix: '', label: 'مكاتب إقليمية حول العالم' },
]

export const programsCta = {
  title: 'انضم إلى أحد برامجنا، أو ادعمها لتصل إلى من يحتاجها',
  text: 'للاستفسار عن الانضمام أو التعاون أو التمويل، تواصل مع فريق الهيئة مباشرة.',
}
