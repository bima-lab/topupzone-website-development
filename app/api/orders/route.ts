
import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { validateOrder } from '@/lib/data'

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const order = await validateOrder({
      game: body.gameSlug,
      item: body.item,
      uid: body.uid,
      zone: body.zone,
      pay: body.pay,
    })

    if (!order.ok) {
      return NextResponse.json(
        { error: order.error },
        { status: 400 }
      )
    }

    if (!order.game.id) {
      return NextResponse.json(
        { error: 'ID game tidak ditemukan' },
        { status: 500 }
      )
    }

    const orderCode = `TPZ-${crypto.randomUUID()
      .slice(0, 8)
      .toUpperCase()}`

    const { data, error } = await supabaseAdmin
      .from('orders')
      .insert({
        order_code: orderCode,
        game_id: order.game.id,
        product_id: order.product.id,
        product_name: order.product.label,
        player_id: order.uid,
        zone_id: order.zone ?? null,
        total_price: order.total,
        status: 'pending',
      })
      .select('order_code')
      .single()

    if (error) {
      console.error('Gagal menyimpan pesanan:', error)

      return NextResponse.json(
        { error: 'Gagal menyimpan pesanan' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      invoice: data.order_code,
    })
  } catch (error) {
    console.error('Kesalahan API:', error)

    return NextResponse.json(
      { error: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
