export type AmbienteSlug =
  | 'cozinha'
  | 'dormitorio'
  | 'sala-de-estar'
  | 'banheiros'
  | 'area-de-servico'

export interface AmbienteImage {
  src: string
  alt: string
  width: number
  height: number
}

export interface Ambiente {
  slug: AmbienteSlug
  title: string
  shortTitle: string
  description: string
  coverImage: AmbienteImage
  gallery: AmbienteImage[]
  keywords: string[]
}
