import type { MaterialCategory } from '@/lib/types/material.types'

export const MATERIAIS_HERO_TITLE = 'Tecnologia e Sofisticação'
export const MATERIAIS_HERO_SUBTITLE = 'Materiais & Acessórios'
export const MATERIAIS_INTRO =
  'Selecionamos os melhores materiais do mercado para garantir beleza, durabilidade e a qualidade que a Celmar assina com orgulho.'

export const MATERIAIS: MaterialCategory[] = [
  {
    tab: 'amadeirado',
    label: 'Amadeirado',
    description: 'Acabamentos em madeira e textura amadeirada com aparência natural e sofisticada.',
    items: [
      { id: 'ama-01', name: 'Carvalho Natural', description: 'Textura viva com veios marcantes', image: '/images/materiais/amadeirado-01.jpg' },
      { id: 'ama-02', name: 'Nogal Escuro', description: 'Tom escuro com elegância contemporânea', image: '/images/materiais/amadeirado-02.jpg' },
      { id: 'ama-03', name: 'Freijó Suave', description: 'Madeira clara para ambientes aconchegantes', image: '/images/materiais/amadeirado-03.jpg' },
      { id: 'ama-04', name: 'Teca Premium', description: 'Riqueza visual com alta resistência', image: '/images/materiais/amadeirado-04.jpg' },
    ],
  },
  {
    tab: 'ferragens',
    label: 'Ferragens',
    description: 'Dobradiças, corrediças e sistemas de abertura com tecnologia de última geração.',
    items: [
      { id: 'fer-01', name: 'Dobradiça Clip Top', description: 'Abertura suave e silenciosa', image: '/images/materiais/ferragens-01.jpg' },
      { id: 'fer-02', name: 'Corrediça Push', description: 'Abertura sem puxador por pressão', image: '/images/materiais/ferragens-02.jpg' },
      { id: 'fer-03', name: 'Sistema Soft Close', description: 'Fechamento amortecido automático', image: '/images/materiais/ferragens-03.jpg' },
      { id: 'fer-04', name: 'Trilho Embutido', description: 'Gaveta com movimento preciso', image: '/images/materiais/ferragens-04.jpg' },
    ],
  },
  {
    tab: 'pinturas',
    label: 'Pinturas',
    description: 'Ampla paleta de cores e acabamentos em laca, fosco, brilhante e texturizado.',
    items: [
      { id: 'pin-01', name: 'Laca Fosca Branca', description: 'Clássico atemporal e versátil', image: '/images/materiais/pinturas-01.jpg' },
      { id: 'pin-02', name: 'Cinza Grafite', description: 'Modernidade e sofisticação', image: '/images/materiais/pinturas-02.jpg' },
      { id: 'pin-03', name: 'Verde Salvia', description: 'Tendência que aquece os ambientes', image: '/images/materiais/pinturas-03.jpg' },
      { id: 'pin-04', name: 'Preto Matte', description: 'Elegância absoluta sem reflexo', image: '/images/materiais/pinturas-04.jpg' },
    ],
  },
  {
    tab: 'vidros',
    label: 'Vidros',
    description: 'Portas e painéis em vidro que ampliam visualmente os ambientes com leveza.',
    items: [
      { id: 'vid-01', name: 'Vidro Temperado Clear', description: 'Transparência total e resistência', image: '/images/materiais/vidros-01.jpg' },
      { id: 'vid-02', name: 'Vidro Fumê', description: 'Privacidade com charme moderno', image: '/images/materiais/vidros-02.jpg' },
      { id: 'vid-03', name: 'Vidro Serigrafado', description: 'Padrões exclusivos sob encomenda', image: '/images/materiais/vidros-03.jpg' },
      { id: 'vid-04', name: 'Espelho Bronze', description: 'Reflexo quente com profundidade visual', image: '/images/materiais/vidros-04.jpg' },
    ],
  },
  {
    tab: 'puxadores',
    label: 'Puxadores',
    description: 'Detalhes que fazem a diferença — modelos de puxadores e alças para todos os estilos.',
    items: [
      { id: 'pux-01', name: 'Perfil Gola', description: 'Elegância embutida sem visibilidade', image: '/images/materiais/puxadores-01.jpg' },
      { id: 'pux-02', name: 'Barra Dourada', description: 'Toque luxuoso com acabamento gold', image: '/images/materiais/puxadores-02.jpg' },
      { id: 'pux-03', name: 'Concha Inox', description: 'Clássico moderno e funcional', image: '/images/materiais/puxadores-03.jpg' },
      { id: 'pux-04', name: 'Ponto de Luz', description: 'Iluminação integrada ao puxador', image: '/images/materiais/puxadores-04.jpg' },
    ],
  },
]
