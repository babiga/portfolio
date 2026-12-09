import {
  Award,
  Briefcase,
  Cloud,
  Code2,
  FileText,
  FolderKanban,
  GitPullRequest,
  Layers,
  Palette,
  PenTool,
  Server,
  ShoppingBag,
  Timer,
  type LucideIcon,
} from 'lucide-react'

export const profile = {
  name: 'Baterdene Ochirbal',
  handle: 'babiga',
  role: 'Full-stack product engineer',
  location: 'Ulaanbaatar, Mongolia',
  timeZone: 'UTC+8',
  address: 'Sukhbaatar 3rd khoroo, Ulaanbaatar, Mongolia, 14252',
  email: 'babiga88@gmail.com',
  phone: '+976 99211730',
  cvUrl: '/Babiga_Fullstack_Product_Engineer_CV.pdf',
  photoUrl:
    'babiga.jpg',
}

export type PortfolioLink = {
  label: string
  href: string
  logo?: string
  icon?: LucideIcon
}

export const links: PortfolioLink[] = [
  { label: 'KhangalHugo - Artist persona', href: 'https://www.khangalhugo.art', logo: '/logos/khangalhugo.png' },
  { label: 'Facebook', href: 'https://www.facebook.com/babigaa', logo: '/logos/facebook.svg' },
  { label: 'Tumblr', href: 'https://babiga.tumblr.com', logo: '/logos/tumblr.svg' },
  { label: 'SoundCloud', href: 'https://soundcloud.com/babiga', logo: '/logos/soundcloud.svg' },
  { label: 'CV', href: profile.cvUrl, icon: FileText },
]

export const stats: { value: string; label: string; icon: LucideIcon }[] = [
  { value: '5', label: 'Years employed', icon: Briefcase },
  { value: '22', label: 'Projects', icon: FolderKanban },
  { value: '8+', label: 'Years experience', icon: Award },
  { value: '11,000', label: 'Hours worked', icon: Timer },
]

export type SkillTone = 'frontend' | 'backend' | 'data' | 'product'

export const skillGroups: { title: string; icon: LucideIcon; tone: SkillTone; items: string[] }[] = [
  {
    title: 'Frontend & Mobile',
    icon: Code2,
    tone: 'frontend',
    items: [
      'TypeScript',
      'JavaScript (ES6+)',
      'React',
      'Next.js',
      'Flutter (iOS & Android)',
      'Tailwind CSS',
      'Progressive Web Apps',
    ],
  },
  {
    title: 'Backend & Real-time',
    icon: Server,
    tone: 'backend',
    items: [
      'Node.js',
      'Express.js',
      'Socket.IO',
      'REST APIs',
      'DRM media streaming',
      'Authentication & anonymous identity',
    ],
  },
  {
    title: 'Data & DevOps',
    icon: Cloud,
    tone: 'data',
    items: [
      'PostgreSQL',
      'Prisma',
      'Firebase',
      'Docker',
      'Nginx',
      'PM2',
      'Linux server administration',
      'Vercel',
      'CI/CD',
    ],
  },
  {
    title: 'Product & Design',
    icon: Palette,
    tone: 'product',
    items: [
      'End-to-end product ownership',
      'UX/UI design (Figma)',
      'Technical SEO',
      'Community & moderation architecture',
    ],
  },
]

export const interests: { label: string; icon: LucideIcon; iconClassName: string }[] = [
  { label: 'E-commerce projects', icon: ShoppingBag, iconClassName: 'text-interest-commerce' },
  { label: 'B2B SaaS', icon: Layers, iconClassName: 'text-interest-saas' },
  { label: 'Open source', icon: GitPullRequest, iconClassName: 'text-interest-oss' },
  { label: 'Designing', icon: PenTool, iconClassName: 'text-interest-design' },
]

export const projects: { name: string; logo: string }[] = [
  { name: 'Nyatwork', logo: '/logos/nyatwork-logo.png' },
  { name: 'Cineger', logo: '/logos/cineger-logo.png' },
  { name: 'Effictiv', logo: '/logos/effictiv-logo.png' },
  { name: 'Hubwyn', logo: '/logos/hubwyn-logo.png' },
  { name: 'Khurs', logo: '/logos/khurs-logo.png' },
  { name: 'UFE Training', logo: '/logos/ufe-logo.png' },
]
