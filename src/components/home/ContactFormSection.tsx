'use client'

import { useState } from 'react'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'

import { Button } from '@/components/ui/Button'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { CONTACT_SECTION_EYEBROW, CONTACT_SECTION_TITLE, CONTACT_SECTION_TEXT } from '@/lib/constants/home'
import { contatoSchema } from '@/lib/schemas/contato.schema'
import type { ContatoFormData, FormStatus } from '@/lib/types/form.types'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { STAGGER_CONTAINER, FADE_UP } from '@/lib/constants/animations'

const AMBIENTE_OPTIONS = [
  { value: 'cozinha', label: 'Cozinha' },
  { value: 'dormitorio', label: 'Dormitório' },
  { value: 'sala-de-estar', label: 'Sala de Estar' },
  { value: 'banheiros', label: 'Banheiros' },
  { value: 'area-de-servico', label: 'Área de Serviço' },
  { value: 'outro', label: 'Outro' },
] as const

const SUCCESS_MESSAGE = 'Mensagem enviada! Entraremos em contato em breve.'
const ERROR_MESSAGE = 'Erro ao enviar. Tente novamente ou entre em contato pelo WhatsApp.'
const SUBMIT_LABEL = 'Enviar mensagem'
const SENDING_LABEL = 'Enviando...'

const INPUT_CLASSES =
  'w-full border-b border-border-subtle bg-transparent py-3 text-sm text-ink placeholder-subtle outline-none transition-colors duration-300 focus:border-gold'

export function ContactFormSection() {
  const [status, setStatus] = useState<FormStatus>('idle')
  const { ref, isInView } = useScrollReveal()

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
    <section className="section-y border-t border-border-subtle bg-elevated">
      <div className="container-x">
        <div className="grid gap-16 md:grid-cols-2">
          <motion.div
            ref={ref}
            variants={STAGGER_CONTAINER}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="flex flex-col gap-5"
          >
            <motion.div variants={FADE_UP}>
              <SectionLabel label={CONTACT_SECTION_EYEBROW} />
            </motion.div>
            <motion.h2 variants={FADE_UP} className="font-display text-4xl text-ink md:text-5xl">
              {CONTACT_SECTION_TITLE}
            </motion.h2>
            <motion.p variants={FADE_UP} className="text-base leading-relaxed text-muted">
              {CONTACT_SECTION_TEXT}
            </motion.p>
          </motion.div>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6">
            <div>
              <input
                {...register('nome')}
                type="text"
                placeholder="Seu nome *"
                autoComplete="name"
                className={INPUT_CLASSES}
              />
              {errors.nome && (
                <p className="mt-1 text-xs text-red-400">{errors.nome.message}</p>
              )}
            </div>

            <div>
              <input
                {...register('email')}
                type="email"
                placeholder="Seu e-mail *"
                autoComplete="email"
                className={INPUT_CLASSES}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
              )}
            </div>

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

            <div>
              <textarea
                {...register('mensagem')}
                rows={4}
                placeholder="Sua mensagem *"
                className={`${INPUT_CLASSES} resize-none`}
              />
              {errors.mensagem && (
                <p className="mt-1 text-xs text-red-400">{errors.mensagem.message}</p>
              )}
            </div>

            {status === 'success' && (
              <p className="text-sm text-green-400">{SUCCESS_MESSAGE}</p>
            )}
            {status === 'error' && (
              <p className="text-sm text-red-400">{ERROR_MESSAGE}</p>
            )}

            <Button
              type="submit"
              disabled={status === 'loading'}
              variant="primary"
              className="self-start"
            >
              {status === 'loading' ? SENDING_LABEL : SUBMIT_LABEL}
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
