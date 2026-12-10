import { NextResponse } from 'next/server';
import { procesarRecordatorios } from '@/lib/recordatorios';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

/**
 * Revisa y envía recordatorios. Seguro de llamar muchas veces: nunca repite un aviso.
 * - Supabase (pg_cron) la llama cada 15 minutos → respeta la hora de cada persona y los "Recordar el".
 * - Vercel (vercel.json) la llama una vez al día como respaldo.
 */
export async function GET(request: Request) {
  const auth = request.headers.get('authorization');
  if (!process.env.CRON_SECRET || auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
  }
  // La respuesta queda guardada en la base (net._http_response de pg_net), que Supabase deja leer a
  // cualquier usuario de la base, incluido el de dashboards de la plataforma. Por eso solo lleva
  // conteos: ni nombres, ni tareas, ni mensajes de error (esos van al registro de Vercel).
  try {
    const r = await procesarRecordatorios();
    return NextResponse.json({ ok: true, fecha: r.fecha, hora: r.hora, diarios: r.diarios.length, puntuales: r.puntuales.length });
  } catch (e) {
    console.error('recordatorios:', e);
    return NextResponse.json({ ok: false, error: 'error_interno' }, { status: 500 });
  }
}
