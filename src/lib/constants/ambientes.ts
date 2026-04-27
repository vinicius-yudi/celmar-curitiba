import type { Ambiente, AmbienteSlug } from '@/lib/types/ambiente.types'

export const AMBIENTES_SLUGS: AmbienteSlug[] = [
  'cozinha',
  'dormitorio',
  'sala-de-estar',
  'banheiros',
  'area-de-servico',
]

export const AMBIENTES: Record<AmbienteSlug, Ambiente> = {
  cozinha: {
    slug: 'cozinha',
    title: 'Cozinha Planejada',
    shortTitle: 'Cozinha',
    description:
      'O espaço de preparação dos alimentos da sua família precisa de funcionalidade e projetos personalizados. Especializados em cozinhas que unem beleza e praticidade.',
    coverImage: {
      src: '/images/ambientes/cozinha/cover.jpg',
      alt: 'Cozinha planejada premium Celmar Curitiba',
      width: 1200,
      height: 800,
    },
    gallery: [],
    keywords: ['Design', 'Sofisticação', 'Tecnologia', 'Qualidade'],
  },
  dormitorio: {
    slug: 'dormitorio',
    title: 'Dormitório Planejado',
    shortTitle: 'Dormitório',
    description:
      'O local de descanso precisa atender a uma premissa básica: o conforto. Desenvolvemos o projeto dos quartos com estilo e modernidade, sem esquecer dos seus sonhos.',
    coverImage: {
      src: '/images/ambientes/dormitorio/cover.jpg',
      alt: 'Dormitório planejado premium Celmar Curitiba',
      width: 1200,
      height: 800,
    },
    gallery: [],
    keywords: ['Design', 'Sofisticação', 'Tecnologia', 'Qualidade'],
  },
  'sala-de-estar': {
    slug: 'sala-de-estar',
    title: 'Sala de Estar',
    shortTitle: 'Sala de Estar',
    description:
      'Os momentos de lazer e diversão com a família e os amigos precisam de conforto, estilo e tecnologia. Conheça os nossos móveis para a sua sala de estar.',
    coverImage: {
      src: '/images/ambientes/sala-de-estar/cover.jpg',
      alt: 'Sala de estar planejada Celmar Curitiba',
      width: 1200,
      height: 800,
    },
    gallery: [],
    keywords: ['Design', 'Sofisticação', 'Tecnologia', 'Qualidade'],
  },
  banheiros: {
    slug: 'banheiros',
    title: 'Banheiros',
    shortTitle: 'Banheiros',
    description:
      'O banheiro não precisa ser apenas mais um ambiente da sua casa, mas o local para você relaxar e se conectar. Agregue estilo sem esquecer da funcionalidade.',
    coverImage: {
      src: '/images/ambientes/banheiros/cover.jpg',
      alt: 'Banheiro planejado premium Celmar Curitiba',
      width: 1200,
      height: 800,
    },
    gallery: [],
    keywords: ['Design', 'Sofisticação', 'Tecnologia', 'Qualidade'],
  },
  'area-de-servico': {
    slug: 'area-de-servico',
    title: 'Área de Serviço',
    shortTitle: 'Área de Serviço',
    description:
      'Funcionalidade é a palavra-chave para a área de serviço, mas sem perder o estilo da sua família e da sua casa.',
    coverImage: {
      src: '/images/ambientes/area-de-servico/cover.jpg',
      alt: 'Área de serviço planejada Celmar Curitiba',
      width: 1200,
      height: 800,
    },
    gallery: [],
    keywords: ['Design', 'Sofisticação', 'Tecnologia', 'Qualidade'],
  },
}

export const AMBIENTES_SECTION_CTA = 'Ver ambiente'
export const CROSS_LINKS_TITLE = 'Veja outros ambientes'
export const CROSS_LINKS_TEXT =
  'Com uma equipe multidisciplinar, desenvolvemos os projetos de todos os ambientes da sua casa e do seu espaço comercial.'
