import { z } from 'zod'

export const contatoSchema = z.object({
  nome: z.string().min(2, 'Nome deve ter ao menos 2 caracteres'),
  email: z.string().email('E-mail inválido'),
  telefone: z.string().min(10, 'Telefone deve ter ao menos 10 dígitos'),
  ambiente: z.enum([
    'cozinha',
    'dormitorio',
    'sala-de-estar',
    'banheiros',
    'area-de-servico',
    'outro',
  ]),
  mensagem: z.string().min(10, 'Mensagem deve ter ao menos 10 caracteres'),
})
