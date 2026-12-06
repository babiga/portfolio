'use client'

import MagicBento, { type MagicBentoItem } from '@/components/magic-bento/magic-bento'

export function BentoGrid({ items }: { items: MagicBentoItem[] }) {
  return (
    <MagicBento
      items={items}
      columns={4}
      rowHeight={200}
      gap={15}
      radius={28}
      theme="light"
      glowColor="239, 191, 5"
      enableStars
      particleCount={56}
      enableTilt
    />
  )
}
