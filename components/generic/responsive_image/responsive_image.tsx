import Image from 'next/image'
import styles from './responsive_image.module.scss'
import type ResponsiveImageProps from './responsive_image.interface'

const ResponsiveImage = ({ asset, className = '', priority = false }: ResponsiveImageProps) => (
  <Image
    src={asset.src}
    alt={asset.alt}
    width={asset.width}
    height={asset.height}
    className={[styles.image, className].filter(Boolean).join(' ')}
    priority={priority}
  />
)

export default ResponsiveImage
