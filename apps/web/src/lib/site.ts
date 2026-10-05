export const site = {
  name: 'هيئة بصائر العالمية',
  tagline: 'تحصين.. هداية.. دعوة',
  mission: 'الرد على الإلحاد المعاصر وتحصين الهوية الإسلامية',
  phoneDisplay: '+(44) 7403 616120',
  phoneRaw: '447403616120',
  whatsapp: 'https://wa.me/447403616120',
  email: 'basaerfoundation.org@gmail.com',
  socials: [
    {
      name: 'فيسبوك',
      icon: 'facebook',
      href: 'https://www.facebook.com/profile.php?id=61588445396315',
    },
    { name: 'إكس', icon: 'x', href: 'https://x.com/basaerfound' },
    {
      name: 'إنستغرام',
      icon: 'instagram',
      href: 'https://www.instagram.com/basaerfoundation',
    },
    {
      name: 'يوتيوب',
      icon: 'youtube',
      href: 'https://www.youtube.com/@BasaerFoundation',
    },
    {
      name: 'تيك توك',
      icon: 'tiktok',
      href: 'https://www.tiktok.com/@basaer.foundation',
    },
  ],
} as const

export type SocialIcon = (typeof site.socials)[number]['icon']
