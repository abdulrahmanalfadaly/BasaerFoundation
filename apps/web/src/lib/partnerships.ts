import type { ValueIconName } from '@/components/icons-values'
import type { Tone } from '@/lib/programs'

export const partnershipsIntro = {
  subtitle: 'معاً نواجه الإلحاد',
  statement:
    'شراكاتنا الدولية والأكاديمية هي عصب رسالتنا، ومكاتبنا الإقليمية ذراعنا الممتدة في أربع قارات.',
  text: 'نبني شبكة من العلاقات الدولية مع المؤسسات الإسلامية والمراكز البحثية، ونرحِّب بالمتطوعين، والشركاء، والداعمين، لنوصل المعرفة إلى كل من يحتاجها.',
}

export const relations: {
  id: string
  icon: ValueIconName
  title: string
  text: string
  items: string[]
  tone: Tone
}[] = [
  {
    id: 'international',
    icon: 'globe',
    title: 'العلاقات الدولية',
    text: 'بناء شبكة دولية من العلاقات مع المؤسسات الإسلامية والمراكز البحثية لتبادل الخبرات وتنسيق الجهود.',
    items: [
      'تحالفات دولية لنشر المعرفة',
      'تنسيق مع المنظمات الإسلامية العالمية',
      'مذكرات تفاهم مع الهيئات الدعوية',
    ],
    tone: 'primary',
  },
  {
    id: 'academic',
    icon: 'landmark',
    title: 'التعاون الأكاديمي',
    text: 'شراكات بحثية مع الجامعات والمراكز الأكاديمية، وتطوير مقررات جامعية في إطار مشروع "بصائر أكاديمي".',
    items: [
      'تطوير مقررات جامعية متخصصة',
      'تنسيق مع الجامعات والمراكز البحثية',
      'برامج تبادل للباحثين والمحاضرين',
    ],
    tone: 'gold',
  },
]

export const offices: {
  icon: ValueIconName
  name: string
  text: string
  tone: Tone
}[] = [
  {
    icon: 'mosque',
    name: 'الخليج',
    text: 'يخدم دول الخليج العربي ويرتبط بالمؤسسات الدينية والأكاديمية في المنطقة.',
    tone: 'primary',
  },
  {
    icon: 'moon',
    name: 'تركيا',
    text: 'قاعدة عمل للوصول إلى آسيا الوسطى وأوروبا الشرقية بلغات متعددة.',
    tone: 'gold',
  },
  {
    icon: 'landmark',
    name: 'أوروبا',
    text: 'يخدم الجاليات المسلمة في الغرب ويواجه ظاهرة الجيل الثاني الملحد.',
    tone: 'ink',
  },
  {
    icon: 'globe',
    name: 'شرق آسيا',
    text: 'يربطنا بالجامعات الإسلامية في إندونيسيا وماليزيا والمنطقة المحيطة.',
    tone: 'primary',
  },
]

export const engage: {
  id: string
  icon: ValueIconName
  title: string
  text: string
  buttonLabel: string
  gradient: string
  buttonText: string
}[] = [
  {
    id: 'volunteer',
    icon: 'heart',
    title: 'التطوع',
    text: 'انضم إلى فريق المتطوعين في الترجمة، البحث، المونتاج، التصميم، أو الدعم النفسي. مكانك معنا.',
    buttonLabel: 'تطوّع معنا',
    gradient: 'from-primary to-[#1a2e1f]',
    buttonText: 'text-primary',
  },
  {
    id: 'donate',
    icon: 'gift',
    title: 'التبرع',
    text: 'دعمك لنا يصل المحتوى إلى ملايين الشباب حول العالم. كل تبرع يصنع فرقاً في معركة العقل والإيمان.',
    buttonLabel: 'تبرَّع الآن',
    gradient: 'from-gold to-[#8a6c2f]',
    buttonText: 'text-gold',
  },
  {
    id: 'endowment',
    icon: 'tree',
    title: 'صندوق الوقف',
    text: 'صدقة جارية لضمان استدامة المشروع لأجيال قادمة. وقفك معنا يبني تاريخاً يستمر بعدك.',
    buttonLabel: 'شارك في الوقف',
    gradient: 'from-ink-soft to-ink',
    buttonText: 'text-ink',
  },
]

export const partnershipsCta = {
  title: 'رسالتنا أكبر من أن نحملها وحدنا. كن جزءاً منها.',
  text: 'شارك، تطوّع، تبرَّع، أو فقط ساعدنا في نشر الرسالة لمن يحتاجها.',
}
