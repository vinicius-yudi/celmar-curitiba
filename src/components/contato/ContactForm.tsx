'use client'

import { useState } from 'react'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { Button } from '@/components/ui/Button'
import { contatoSchema } from '@/lib/schemas/contato.schema'
import type { ContatoFormData, FormStatus } from '@/lib/types/form.types'

const AMBIENTE_OPTIONS = [
  { value: 'cozinha', label: 'Cozinha' },
  { value: 'dormitorio', label: 'Dormitório' },
  { value: 'sala-de-estar', label: 'Sala de Estar' },
  { value: 'banheiros', label: 'Banheiros' },
  { value: 'area-de-servico', label: 'Área de Serviço' },
  { value: 'outro', label: 'Outro' },
] as const

const SUCCESS_MESSAGE = 'Mensagem enviada com sucesso! Entraremos em contato em breve.'
const ERROR_MESSAGE = 'Erro ao enviar. Tente novamente ou entre em contato pelo WhatsApp.'
const SUBMIT_LABEL = 'Enviar mensagem'
const SENDING_LABEL = 'Enviando...'

const INPUT_CLASSES =
  'w-full border-b border-border-subtle bg-transparent py-3 text-sm text-ink placeholder-subtle outline-none transition-colors duration-300 focus:border-gold'

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>('idle')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContatoFormData>({
    resolver: zodResolver(contatoSchema),
  })

  const onSubmit = async (data: ContatoFormData) => {
    setStatus('loading')
    try {
      const response = await fetch('/api/contato', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        setStatus('error')
        return
      }

      setStatus('success')
      reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <input
            {...register('nome')}
            type="text"
            placeholder="Seu nome *"
            autoComplete="name"
            className={INPUT_CLASSES}
          />
          {errors.nome && <p className="mt-1 text-xs text-red-400">{errors.nome.message}</p>}
        </div>

        <div>
          <input
            {...register('email')}
            type="email"
            placeholder="Seu e-mail *"
            autoComplete="email"
            className={INPUT_CLASSES}
          />
          {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <input
            {...register('telefone')}
            type="tel"
            placeholder="Seu telefone *"
            autoComplete="tel"
            className={INPUT_CLASSES}
          />
          {errors.telefone && (
            <p className="mt-1 text-xs text-red-400">{errors.telefone.message}</p>
          )}
        </div>

        <div>
          <select
            {...register('ambiente')}
            defaultValue=""
            className={`${INPUT_CLASSES} cursor-pointer`}
          >
            <option value="" disabled className="bg-elevated text-muted">
              Ambiente de interesse *
            </option>
            {AMBIENTE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value} className="bg-elevated text-ink">
                {opt.label}
              </option>
            ))}
          </select>
          {errors.ambiente && (
            <p className="mt-1 text-xs text-red-400">{errors.ambiente.message}</p>
          )}
        </div>
      </div>

      <div>
        <textarea
          {...register('mensagem')}
          rows={5}
          placeholder="Sua mensagem *"
          className={`${INPUT_CLASSES} resize-none`}
        />
        {errors.mensagem && (
          <p className="mt-1 text-xs text-red-400">{errors.mensagem.message}</p>
        )}
      </div>

      {status === 'success' && <p className="text-sm text-green-400">{SUCCESS_MESSAGE}</p>}
      {status === 'error' && <p className="text-sm text-red-400">{ERROR_MESSAGE}</p>}

      <Button type="submit" disabled={status === 'loading'} variant="primary" className="self-start">
        {status === 'loading' ? SENDING_LABEL : SUBMIT_LABEL}
      </Button>
    </form>
  )
}
