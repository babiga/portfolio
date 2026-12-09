'use client'

import { Component, type ReactNode } from 'react'
import { Pin } from 'lucide-react'
import { Map, MapMarker, MarkerContent } from '@/components/ui/map'

// MapLibre coordinates are [longitude, latitude].
const SUKHBAATAR_SQUARE: [number, number] = [106.9176, 47.9185]
const MAP_STYLES = {
  light: 'https://basemaps.cartocdn.com/gl/positron-nolabels-gl-style/style.json',
}

class MapBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="flex h-full items-center justify-center p-4 text-center text-sm text-muted-foreground">
          Газрын зураг ачаалагдсангүй
        </div>
      )
    }

    return this.props.children
  }
}

export function LocationMap() {
  return (
    <div
      role="region"
      aria-label="Улаанбаатарын газрын зураг. Сүхбаатарын талбайг улаан хатгуураар тэмдэглэв."
      className="absolute inset-0 bg-muted/60 [&_.maplibregl-ctrl-bottom-right]:top-12 [&_.maplibregl-ctrl-bottom-right]:bottom-auto"
    >
      <MapBoundary>
        <Map
          center={SUKHBAATAR_SQUARE}
          zoom={10}
          theme="light"
          styles={MAP_STYLES}
          interactive={false}
          attributionControl={{ compact: true }}
          canvasContextAttributes={{ antialias: true }}
        >
          <MapMarker
            longitude={SUKHBAATAR_SQUARE[0]}
            latitude={SUKHBAATAR_SQUARE[1]}
            anchor="bottom"
            offset={[0, 2]}
          >
            <MarkerContent className="cursor-default!">
              <Pin
                aria-hidden="true"
                className="size-8 fill-red-600 text-red-700 drop-shadow-[0_2px_2px_rgba(0,0,0,0.18)]"
                strokeWidth={1.5}
              />
              <span className="sr-only">Сүхбаатарын талбай</span>
            </MarkerContent>
          </MapMarker>
        </Map>
      </MapBoundary>
    </div>
  )
}
