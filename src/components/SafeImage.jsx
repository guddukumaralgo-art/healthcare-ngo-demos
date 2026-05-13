import { memo, useState } from 'react'
import { getFallbackImage } from '../utils/fallbackImages'

function SafeImage({ src, alt, className, businessType, width = 1200, style, eager = false }) {
  const fallback = getFallbackImage(businessType || 'hospital', width)
  const [imgSrc, setImgSrc] = useState(() => {
    if (!src || src === 'undefined' || src === 'null' || src === '') return fallback
    return src
  })

  return (
    <img
      src={imgSrc}
      alt={alt || ''}
      className={className}
      style={style}
      onError={() => setImgSrc(fallback)}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}

export default memo(SafeImage)
