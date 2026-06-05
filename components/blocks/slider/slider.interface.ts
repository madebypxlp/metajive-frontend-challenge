import type Asset from '@/interfaces/asset'

export interface Slide extends Asset {
  caption?: string
}

export default interface SliderProps {
  headline: string
  copy: string
  slides: Slide[]
}
