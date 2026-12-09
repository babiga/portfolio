'use client'

import { useState, type CSSProperties, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import type { ProjectCover, ProjectImage } from '@/lib/projects-data'

type DeviceFrameProps = {
  image: ProjectImage | ProjectCover
  expanded?: boolean
  priority?: boolean
  placeholder?: ReactNode
}

export function DeviceFrame({ image, expanded = false, priority = false, placeholder }: DeviceFrameProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  return (
    <div
      className={cn('project-image', expanded && 'project-image--expanded')}
      style={{ '--image-ratio': `${image.width} / ${image.height}`, '--image-scale': image.width / image.height } as CSSProperties}
      data-device={image.device}
    >
      {image.src && failedSrc !== image.src ? (
        <img ref={(element) => {
            if (element?.complete && !element.naturalWidth) setFailedSrc(image.src)
          }} src={image.src} alt={image.alt} width={image.width} height={image.height}
          loading={priority || expanded ? 'eager' : 'lazy'} decoding="async" draggable={false}
          onError={() => setFailedSrc(image.src)} />
      ) : (
        <div className="project-image__placeholder">
          {image.src ? <span className="p-4 text-center text-xs text-muted-foreground" role="img" aria-label={image.alt}>Unable to load image</span> : placeholder}
        </div>
      )}
    </div>
  )
}
