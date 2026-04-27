export type MaterialTab =
  | 'amadeirado'
  | 'ferragens'
  | 'pinturas'
  | 'vidros'
  | 'puxadores'

export interface MaterialItem {
  id: string
  name: string
  description: string
  image: string
}

export interface MaterialCategory {
  tab: MaterialTab
  label: string
  description: string
  items: MaterialItem[]
}
