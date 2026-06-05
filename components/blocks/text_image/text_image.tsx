import BlockShell from '@/components/generic/block_shell/block_shell'
import Button from '@/components/generic/button/button'
import ResponsiveImage from '@/components/generic/responsive_image/responsive_image'
import styles from './text_image.module.scss'
import type TextImageProps from './text_image.interface'

/**
 * Task A — Text + Image
 *
 * Left: image. Right: headline, copy, and two CTA buttons.
 * Receives all content via props; no hardcoded strings in JSX.
 */
const TextImageBlock = ({ title, lead, description, image, ctas }: TextImageProps) => (
  <BlockShell variant="panel">
    <div className={styles.grid}>
      <div className={styles.media}>
        <ResponsiveImage asset={image} className={styles.image} priority />
      </div>

      <div className={styles.content}>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.lead}>{lead}</p>
        <p className={styles.description}>{description}</p>

        <div className={styles.actions}>
          {ctas.map((cta) => (
            <Button
              key={cta.href}
              label={cta.label}
              href={cta.href}
              variant={cta.variant}
              ariaLabel={cta.ariaLabel}
            />
          ))}
        </div>
      </div>
    </div>
  </BlockShell>
)

export default TextImageBlock
