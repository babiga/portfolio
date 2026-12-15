export type ProjectDevice = "desktop" | "mobile";

export type ProjectImage = {
  id: string;
  src: string;
  alt: string;
  device: ProjectDevice;
  width: number;
  height: number;
};

export type ProjectCover = Omit<ProjectImage, "src"> & { src: string | null };

export type PortfolioProject = {
  slug: string;
  name: string;
  description?: string;
  url?: string;
  logo: string;
  cover: ProjectCover;
  media: ProjectImage[];
};

// Set description and url on any project to show its summary and website link.
// Leave them empty to hide them.
// Add the original image URL and dimensions here when a cover is ready.
// Media uses the same fields, with a unique id and a non-empty src:
// { id: 'home', src: '/projects/example/home.webp', alt: 'Home screen',
//   device: 'desktop', width: 1440, height: 900 }
// Use device: 'mobile' for phone screenshots (for example, 390 × 844).
const emptyCover = (name: string): ProjectCover => ({
  id: "cover",
  src: null,
  alt: `${name} — cover image`,
  device: "desktop",
  width: 2000,
  height: 1000,
});

export const projects: PortfolioProject[] = [
  {
    slug: "nyatwork",
    name: "Nyatwork - n3t",
    description: "An anonymous social networking app",
    url: "https://nyatwork.vercel.app",
    logo: "/logos/nyatwork-logo.png",
    cover: {
      id: "cover",
      src: "/projects/nyatwork/cover.png",
      alt: `Nyatwork — cover image`,
      device: "desktop",
      width: 2000,
      height: 1000,
    },
    media: [
      {
        id: "1",
        src: "/projects/nyatwork/1.png",
        alt: `Nyatwork — media 1`,
        device: "mobile",
        width: 432,
        height: 768,
      },
      {
        id: "2",
        src: "/projects/nyatwork/2.png",
        alt: `Nyatwork — media 2`,
        device: "mobile",
        width: 432,
        height: 768,
      },
      {
        id: "3",
        src: "/projects/nyatwork/3.png",
        alt: `Nyatwork — media 3`,
        device: "mobile",
        width: 432,
        height: 768,
      },
      {
        id: "4",
        src: "/projects/nyatwork/4.png",
        alt: `Nyatwork — media 4`,
        device: "mobile",
        width: 432,
        height: 768,
      },
      {
        id: "5",
        src: "/projects/nyatwork/5.png",
        alt: `Nyatwork — media 5`,
        device: "mobile",
        width: 432,
        height: 768,
      },
      {
        id: "6",
        src: "/projects/nyatwork/6.png",
        alt: `Nyatwork — media 6`,
        device: "mobile",
        width: 432,
        height: 768,
      },
    ],
  },
  {
    slug: "membro",
    name: "Membro XP",
    description: "Customer experience & membership card system",
    url: "https://card.mogulic.com",
    logo: "/logos/membro-logo.png",
    cover: {
      id: "cover",
      src: "/projects/membro/cover.jpg",
      alt: `Membro — cover image`,
      device: "desktop",
      width: 1920,
      height: 1080,
    },
    media: [
      {
        id: "1",
        src: "/projects/membro/1.jpg",
        alt: `Membro — media 1`,
       device: "desktop",
      width: 1920,
      height: 1080,
      },
      {
        id: "2",
        src: "/projects/membro/2.jpg",
        alt: `Membro — media 2`,
       device: "desktop",
      width: 1920,
      height: 1080,
      },
      {
        id: "3",
        src: "/projects/membro/3.jpg",
        alt: `Membro — media 3`,
       device: "desktop",
      width: 1920,
      height: 1080,
      },
      {
        id: "4",
        src: "/projects/membro/4.jpg",
        alt: `Membro — media 4`,
       device: "desktop",
      width: 1920,
      height: 1080,
      },
      {
        id: "5",
        src: "/projects/membro/5.jpg",
        alt: `Membro — media 5`,
       device: "desktop",
      width: 1920,
      height: 1080,
      },
    ],
  },
  {
    slug: "cineger",
    name: "Cineger",
    description: "Mongolian indie & art films streaming platform",
    url: "https://www.cineger.art",
    logo: "/logos/cineger-logo.png",
    cover: {
      id: "cover",
      src: "/projects/cineger/cover.jpg",
      alt: `Nyatwork — cover image`,
      device: "desktop",
      width: 1920,
      height: 1080,
    },
    media: [
      {
        id: "1",
        src: "/projects/cineger/1.jpg",
        alt: `Cineger — media 1`,
        device: "mobile",
        width: 420,
        height: 908,
      },
      {
        id: "2",
        src: "/projects/cineger/3.jpg",
        alt: `Cineger — media 3`,
        device: "desktop",
        width: 1000,
        height: 1000,
      },
      {
        id: "3",
        src: "/projects/cineger/2.jpg",
        alt: `Cineger — media 2`,
        device: "desktop",
        width: 1440,
        height: 920,
      },
    ],
  },
  {
    slug: "effictiv",
    name: "Effictiv",
    description: "Open-source software energy intelligence dashboard",
    url: "https://effictiv-landing.vercel.app",
    logo: "/logos/effictiv-logo.png",
    cover: {
      id: "cover",
      src: "/projects/effictiv/cover.jpg",
      alt: `Effictiv — cover image`,
      device: "desktop",
      width: 1200,
      height: 630,
    },
    media: [
      {
        id: "1",
        src: "/projects/effictiv/1.jpg",
        alt: `Effictiv — media 1`,
        device: "desktop",
        width: 1920,
        height: 1080,
      },
      {
        id: "2",
        src: "/projects/effictiv/2.png",
        alt: `Effictiv — media 2`,
        device: "desktop",
        width: 1440,
        height: 920,
      },
    ],
  },
  {
    slug: "azibeauty",
    name: "AziBeauty",
    description: "Multi-domain e-commerce & CRM platform",
    url: "https://www.azibeauty.mn",
    logo: "/logos/azibeauty-logo.png",
    cover: {
      id: "cover",
      src: "/projects/azibeauty/cover.jpg",
      alt: `Azibeauty — cover image`,
      device: "desktop",
      width: 1260,
      height: 630,
    },
    media: [
      {
        id: "2",
        src: "/projects/azibeauty/2.jpg",
        alt: `Azibeauty — media 2`,
        device: "desktop",
        width: 1000,
        height: 1000,
      },
      {
        id: "3",
        src: "/projects/azibeauty/3.jpg",
        alt: `Azibeauty — media 3`,
        device: "desktop",
        width: 1000,
        height: 1000,
      },
      {
        id: "4",
        src: "/projects/azibeauty/4.jpg",
        alt: `Azibeauty — media 4`,
        device: "mobile",
        width: 387,
        height: 838,
      },
      {
        id: "5",
        src: "/projects/azibeauty/5.jpg",
        alt: `Azibeauty — media 5`,
        device: "mobile",
        width: 387,
        height: 838,
      },
      {
        id: "6",
        src: "/projects/azibeauty/6.jpg",
        alt: `Azibeauty — media 6`,
        device: "mobile",
        width: 387,
        height: 838,
      },
      {
        id: "7",
        src: "/projects/azibeauty/7.jpg",
        alt: `Azibeauty — media 7`,
        device: "mobile",
        width: 387,
        height: 838,
      },
      {
        id: "8",
        src: "/projects/azibeauty/8.jpg",
        alt: `Azibeauty — media 8`,
        device: "mobile",
        width: 387,
        height: 838,
      },
      {
        id: "9",
        src: "/projects/azibeauty/9.jpg",
        alt: `Azibeauty — media 9`,
        device: "desktop",
        width: 1440,
        height: 920,
      },
      {
        id: "10",
        src: "/projects/azibeauty/10.jpg",
        alt: `Azibeauty — media 10`,
        device: "desktop",
        width: 1440,
        height: 920,
      },
      {
        id: "11",
        src: "/projects/azibeauty/11.jpg",
        alt: `Azibeauty — media 11`,
        device: "desktop",
        width: 1440,
        height: 920,
      },
    ],
  },
  {
    slug: "khurs",
    name: "Khurs",
    description: "B2B orders and inventory management system",
    url: "https://www.khurs.mn",
    logo: "/logos/khurs-logo.png",
    cover: {
      id: "cover",
      src: "/projects/khurs/cover.webp",
      alt: `Khurs — cover image`,
      device: "desktop",
      width: 1536,
      height: 1024,
    },
    media: [
       {
        id: "1",
        src: "/projects/khurs/1.jpg",
        alt: `Khurs — media 1`,
        device: "desktop",
        width: 1024,
        height: 1366,
      },
       {
        id: "2",
        src: "/projects/khurs/2.jpg",
        alt: `Khurs — media 2`,
        device: "desktop",
        width: 1440,
        height: 920,
      },
       {
        id: "3",
        src: "/projects/khurs/3.jpg",
        alt: `Khurs — media 3`,
        device: "desktop",
        width: 1440,
        height: 920,
      },
    ],
  },
  {
    slug: "ufe-training",
    name: "UFE Training",
    description: "Short courses LMS for University of Finance and Economics",
    url: "https://training.ufe.edu.mn",
    logo: "/logos/ufe-logo.jpg",
    cover: {
      id: "cover",
      src: "/projects/ufe/cover.jpg",
      alt: `Ufe — cover image`,
      device: "desktop",
      width: 1640,
      height: 820,
    },
    media: [],
  },
  {
    slug: "emonos",
    name: "emonos.mn",
    description: "Online pharmacy and health e-commerce platform",
    url: "https://emonos.mn",
    logo: "/logos/emonos-logo.jpg",
    cover: {
      id: "cover",
      src: "/projects/emonos/cover.jpg",
      alt: `emonos — cover image`,
      device: "desktop",
      width: 3089,
      height: 1356,
    },
    media: [],
  },
];

export function projectMediaHref(slug: string, mediaId: string) {
  const params = new URLSearchParams({ project: slug, media: mediaId });
  return `/projects?${params.toString()}#${slug}`;
}
