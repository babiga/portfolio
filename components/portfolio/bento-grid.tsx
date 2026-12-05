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
      theme="light"
      glowColor="24, 24, 27"
      enableStars
      particleCount={18}
      enableTilt
    />
  )
}
