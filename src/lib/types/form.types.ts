import type { z } from 'zod'

import type { contatoSchema } from '@/lib/schemas/contato.schema'

export type ContatoFormData = z.infer<typeof contatoSchema>

export type FormStatus = 'idle' | 'loading' | 'success' | 'error'
