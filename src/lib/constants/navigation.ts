export interface NavItem {
  label: string
  href: string
  children?: NavItem[]
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Início', href: '/' },
  {
    label: 'Sobre',
    href: '/sobre',
  },
  {
    label: 'Ambientes',
    href: '/ambientes/cozinha',
    children: [
      { label: 'Cozinha', href: '/ambientes/cozinha' },
      { label: 'Dormitório', href: '/ambientes/dormitorio' },
      { label: 'Sala de Estar', href: '/ambientes/sala-de-estar' },
      { label: 'Banheiros', href: '/ambientes/banheiros' },
      { label: 'Área de Serviço', href: '/ambientes/area-de-servico' },
    ],
  },
  { label: 'Materiais', href: '/materiais' },
  { label: 'Contato', href: '/contato' },
]

export const SOCIAL_LINKS = {
  facebook: 'https://www.facebook.com/celmarmoveiscuritiba/',
  instagram: 'https://www.instagram.com/celmarcuritiba/',
  youtube: 'https://www.youtube.com/channel/UCPfJAfDZjiMUFlCYwXuy38A',
  whatsapp: 'https://api.whatsapp.com/send?phone=554199741269',
} as const
