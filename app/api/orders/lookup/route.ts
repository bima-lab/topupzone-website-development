
import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const invoice = (searchParams.get('invoice') ?? '').trim().toUpperCase()

    if (!/^TPZ-[A-Z0-9]{8}$/.test(invoice)) {
      return NextResponse.json(
        { error: 'Format invoice tidak valid.' },
        { status: 400 }
      )
    }

    const { data, error } = await supabaseAdmin
      .from('orders')
      .select(`
        order_code,
        product_name,
        player_id,
        zone_id,
        total_price,
        status,
        created_at,
        games ( name )
      `)
      .eq('order_code', invoice)
      .maybeSingle()

    if (error) throw error

    if (!data) {
      return NextResponse.json(
        { error: 'Transaksi tidak ditemukan.' },
        { status: 404 }
      )
    }

    return NextResponse.json({ success: true, order: data })
  } catch (error) {
    console.error('Lookup invoice error:', error)

    return NextResponse.json(
      { error: 'Gagal mengambil data transaksi.' },
      { status: 500 }
    )
  }
}
