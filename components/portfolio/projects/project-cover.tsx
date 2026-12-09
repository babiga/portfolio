'use client'

import { useState } from 'react'
import type { ProjectCover as CoverImage } from '@/lib/projects-data'

export function ProjectCover({ image, priority = false }: { image: CoverImage; priority?: boolean }) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)

  return (
    <div className="project-showcase__cover">
      {image.src && failedSrc !== image.src ? (
        <img
          ref={(element) => {
            if (element?.complete && !element.naturalWidth) setFailedSrc(image.src)
          }}
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailedSrc(image.src)}
        />
      ) : (
        <span className="text-xs text-muted-foreground">
          {image.src ? 'Unable to load cover image' : 'Cover image coming soon'}
        </span>
      )}
    </div>
  )
}
