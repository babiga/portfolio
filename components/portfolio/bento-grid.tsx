'use client'

import MagicBento, { type MagicBentoItem } from '@/components/magic-bento/magic-bento'

export function BentoGrid({ items }: { items: MagicBentoItem[] }) {
  return (
    <MagicBento
      items={items}
      columns={4}
      rowHeight={212}
      gap={14}
      radius={24}
      theme="dark"
      glowColor="94, 207, 232"
      enableStars
      particleCount={18}
      enableTilt
    />
  )
}
