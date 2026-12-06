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
  cvUrl: 'https://babiga.github.io/babiga_cv_2026.pdf',
  photoUrl:
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/babiga-lnKVA1g3c2iyznom4dARgFtYwSxfyk.jpg',
}

export type PortfolioLink = {
  label: string
  href: string
  logo?: string
  icon?: LucideIcon
}

export const links: PortfolioLink[] = [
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

export const skillGroups: { title: string; icon: LucideIcon; items: string[] }[] = [
  {
    title: 'Frontend & Mobile',
    icon: Code2,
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
    items: [
      'End-to-end product ownership',
      'UX/UI design (Figma)',
      'Technical SEO',
      'Community & moderation architecture',
    ],
  },
]

export const interests: { label: string; icon: LucideIcon }[] = [
  { label: 'E-commerce projects', icon: ShoppingBag },
  { label: 'B2B SaaS', icon: Layers },
  { label: 'Open source', icon: GitPullRequest },
  { label: 'Designing', icon: PenTool },
]

// Placeholder logos: replace with your own project logos in /public/logos.
export const projects: { name: string; logo: string }[] = [
  { name: 'Project 01', logo: '/logos/nextdotjs.svg' },
  { name: 'Project 02', logo: '/logos/react.svg' },
  { name: 'Project 03', logo: '/logos/flutter.svg' },
]
