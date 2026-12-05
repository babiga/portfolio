import {
  GitPullRequest,
  Layers,
  PenTool,
  ShoppingBag,
  type LucideIcon,
} from 'lucide-react'

export const profile = {
  name: 'Baterdene Ochirbal',
  handle: 'babiga',
  role: 'Full-stack developer',
  location: 'Ulaanbaatar, Mongolia',
  timeZone: 'UTC+8',
  address: 'Sukhbaatar 3rd khoroo, Ulaanbaatar, Mongolia, 14252',
  email: 'babiga88@gmail.com',
  phone: '+976 99211730',
  cvUrl: 'https://babiga.github.io/babiga_cv_2026.pdf',
  photoUrl:
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/babiga-lnKVA1g3c2iyznom4dARgFtYwSxfyk.jpg',
  socials: [
    { label: 'Facebook', href: 'https://www.facebook.com/babigaa' },
    { label: 'Tumblr', href: 'https://babiga.tumblr.com' },
    { label: 'SoundCloud', href: 'https://soundcloud.com/babiga' },
  ],
}

export const stats: { value: string; label: string }[] = [
  { value: '5', label: 'Years employed' },
  { value: '22', label: 'Projects' },
  { value: '8+', label: 'Years experience' },
  { value: '11,000', label: 'Hours worked' },
]

export const skills: { name: string; level: number }[] = [
  { name: 'React, Next.js and frontend', level: 100 },
  { name: 'Express, TypeScript and backend', level: 100 },
  { name: 'Flutter and mobile apps', level: 95 },
  { name: 'UI/UX and graphic design', level: 80 },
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
