import type { ValueIconName } from '@/components/icons-values'
import type { Tone } from '@/lib/programs'

export const mediaIntro = {
  subtitle: 'منظومة الإعلام',
  statement:
    'محتوى إعلامي عالمي يخاطب العقل والوجدان، ويواجه الإلحاد بمنهج رصين ولغة معاصرة.',
  text: 'من البرامج الوثائقية إلى البودكاست والحملات العالمية، تعمل بصائر على تقديم محتوى متعدد القوالب واللغات يصل إلى الشباب أينما كانوا.',
}

export const mediaCategories: {
  id: string
  icon: ValueIconName
  title: string
  text: string
  tone: Tone
}[] = [
  {
    id: 'documentary',
    icon: 'film',
    title: 'البرامج الوثائقية',
    text: 'إنتاج وثائقيات عالية الجودة ترصد ظاهرة الإلحاد المعاصر وتقدّم ردوداً منهجية رصينة.',
    tone: 'primary',
  },
  {
    id: 'videos',
    icon: 'playCircle',
    title: 'الفيديوهات',
    text: 'مقاطع قصيرة للرد على أبرز الشبهات المنتشرة، مصمَّمة لمنصات التواصل وجيل Gen Z.',
    tone: 'gold',
  },
  {
    id: 'podcast',
    icon: 'mic',
    title: 'بودكاست بصائر',
    text: 'حوارات معمّقة مع متخصصين وباحثين حول الفلسفات المعاصرة وقضايا الإيمان والشك.',
    tone: 'ink',
  },
  {
    id: 'campaigns',
    icon: 'bullhorn',
    title: 'الحملات العالمية',
    text: 'حملات توعية ممنهَجة بلغات متعددة، مصمَّمة لحماية الهوية الإيمانية للمجتمعات المسلمة.',
    tone: 'primary',
  },
  {
    id: 'news',
    icon: 'newspaper',
    title: 'البيانات والأخبار',
    text: 'بيانات رسمية وأخبار محدَّثة عن جهود الهيئة، وأبرز التطورات في ملف الإلحاد عالمياً.',
    tone: 'gold',
  },
  {
    id: 'events',
    icon: 'calendar',
    title: 'الفعاليات والمؤتمرات',
    text: 'مؤتمرات دولية سنوية ولقاءات تخصصية تجمع الباحثين والدعاة من حول العالم.',
    tone: 'ink',
  },
]

export const podcastItems = [
  {
    title: 'الرد على أقوى شبهات الإلحاد المعاصر',
    image: '/img/home/podcast-1.jpg',
    author: 'بصائر',
    date: 'قريباً',
  },
  {
    title: 'تفكيك الفتنة الشحرورية والإلحاد الباطني',
    image: '/img/home/podcast-2.jpg',
    author: 'بصائر',
    date: 'قريباً',
  },
]

export const upcomingEvents = [
  {
    date: 'قريباً 2026',
    title: 'المؤتمر العالمي الأول لمواجهة الإلحاد المعاصر',
    location: 'المملكة المتحدة',
  },
  {
    date: 'قريباً 2026',
    title: 'ورشة "صناعة باحث متخصص في نقد الإلحاد"',
    location: 'عبر الإنترنت',
  },
  {
    date: 'قريباً 2026',
    title: 'ندوة شهرية: قراءة في تيارات الإلحاد الرقمي',
    location: 'عبر الإنترنت',
  },
]

export const mediaCta = {
  title: 'شارك المحتوى، انشر المعرفة، احمِ جيلاً',
  text: 'ساهم في نشر محتوى بصائر، أو تواصل معنا لاقتراح موضوع أو تعاون إعلامي.',
}
