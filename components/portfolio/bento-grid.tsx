'use client'

import MagicBento, { type MagicBentoItem } from '@/components/magic-bento/magic-bento'

export function BentoGrid({ items }: { items: MagicBentoItem[] }) {
  return (
    <MagicBento
      items={items}
      columns={6}
      rowHeight={210}
      gap={15}
      radius={28}
      theme="light"
      glowColor="24, 24, 27"
      enableStars
      particleCount={55}
      enableTilt
    />
  )
}
