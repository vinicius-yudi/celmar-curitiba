import { type NextRequest, NextResponse } from 'next/server'

import { contatoSchema } from '@/lib/schemas/contato.schema'
import { CONTACT_EMAIL } from '@/lib/constants/contato'
import { SITE_NAME } from '@/lib/constants/seo'

export async function POST(request: NextRequest) {
  let body: unknown

  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Corpo da requisição inválido' }, { status: 400 })
  }

  const result = contatoSchema.safeParse(body)

  if (!result.success) {
    return NextResponse.json({ errors: result.error.flatten().fieldErrors }, { status: 400 })
  }

  const { nome, email, telefone, ambiente, mensagem } = result.data

  const resendApiKey = process.env.RESEND_API_KEY

  if (!resendApiKey) {
    return NextResponse.json({ error: 'Serviço de e-mail não configurado' }, { status: 500 })
  }

  const emailBody = `
    Nova mensagem de contato via ${SITE_NAME}

    Nome: ${nome}
    E-mail: ${email}
    Telefone: ${telefone}
    Ambiente de interesse: ${ambiente}

    Mensagem:
    ${mensagem}
  `

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${resendApiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: `${SITE_NAME} <onboarding@resend.dev>`,
      to: [CONTACT_EMAIL],
      subject: `Nova mensagem de ${nome} — ${SITE_NAME}`,
      text: emailBody,
      reply_to: email,
    }),
  })

  if (!response.ok) {
    return NextResponse.json({ error: 'Falha ao enviar e-mail' }, { status: 502 })
  }

  return NextResponse.json({ success: true })
}
