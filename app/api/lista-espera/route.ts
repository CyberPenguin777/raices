import { NextResponse } from 'next/server'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'
import { sendWaitlistConfirmationEmail } from '@/lib/email'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, targetDate, experienceOrPackage, notes } = body

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Correo electrónico inválido' },
        { status: 400 }
      )
    }

    const cleanEmail = email.trim().toLowerCase()
    if (!supabase) {
      return NextResponse.json(
        { error: 'El servicio no está disponible. Intenta de nuevo más tarde.' },
        { status: 503 }
      )
    }

    const { error } = await supabase.from('lista_espera').insert([
      {
        email: cleanEmail,
        target_date: targetDate || null,
        notes: experienceOrPackage
          ? `Interés en: ${experienceOrPackage}${notes ? ` - ${notes}` : ''}`
          : notes || null,
        status: 'pendiente',
      },
    ])

    if (error) {
      return NextResponse.json(
        { error: 'No se pudo guardar la solicitud.' },
        { status: 500 }
      )
    }

    await sendWaitlistConfirmationEmail({
      email: cleanEmail,
      targetDate: targetDate || null,
      experienceOrPackage,
    })

    return NextResponse.json({
      success: true,
      persisted: true,
      message: 'Solicitud registrada y confirmación por correo procesada.',
    })
  } catch (err: unknown) {
    console.error('Error en /api/lista-espera:', err)
    return NextResponse.json(
      { error: 'Error interno al registrar solicitud' },
      { status: 500 }
    )
  }
}
