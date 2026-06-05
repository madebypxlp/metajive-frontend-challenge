import type Asset from '@/interfaces/asset'
import type CTA from '@/interfaces/cta'

export default interface TextImageProps {
  title: string
  /** Short attention-grabbing line rendered in accent colour. */
  lead: string
  description: string
  image: Asset
  ctas: CTA[]
}
