'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

type Product = {
  id: string
  name: string
  amount_label: string
  price: number
  is_active: boolean
  product_code: string | null
  bonus: string | null
  is_popular: boolean
  game_id: string
  games: {
    name: string
  } | null
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [checkingAdmin, setCheckingAdmin] = useState(true)
  const [error, setError] = useState('')
  const [games, setGames] = useState<{ id: string; name: string }[]>([])
const [name, setName] = useState('')
const [amountLabel, setAmountLabel] = useState('')
const [price, setPrice] = useState('')
const [productCode, setProductCode] = useState('')
const [bonus, setBonus] = useState('')
const [gameId, setGameId] = useState('')
const [saving, setSaving] = useState(false)
const [success, setSuccess] = useState('')
const [editingProduct, setEditingProduct] = useState<Product | null>(null)
const [editPrice, setEditPrice] = useState('')

useEffect(() => {
  async function checkAdmin() {
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      window.location.href = '/admin'
      return false
    }

    const { data } = await supabase
      .from('admin_users')
      .select('user_id')
      .eq('user_id', user.id)
      .maybeSingle()

    if (!data) {
      await supabase.auth.signOut()
      window.location.href = '/admin'
      return false
    }

    setCheckingAdmin(false)
    return true
  }

async function loadGames() {
  const { data, error } = await supabase
    .from('games')
    .select('id, name')
    .eq('is_active', true)
    .order('sort_order')

  if (error) {
    setError(error.message)
    return
  }

  setGames(data ?? [])
}
  async function loadProducts() {
    const { data, error } = await supabase
      .from('products')
      .select(`
        id,
        name,
        amount_label,
        price,
        is_active,
        product_code,
        bonus,
        is_popular,
        game_id,
        games ( name )
      `)
      .order('created_at', { ascending: false })

    if (error) {
      setError(error.message)
    } else {
      setProducts((data ?? []) as unknown as Product[])
    }

    setLoading(false)
  }

  async function initialize() {
    const isAdmin = await checkAdmin()

    if (isAdmin) {
  await loadGames()
  await loadProducts()
    }
  }

  initialize()
}, [])

async function handleAddProduct(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault()
  setSaving(true)
  setError('')
  setSuccess('')

  const { error } = await supabase.from('products').insert({
    game_id: gameId,
    name,
    amount_label: amountLabel,
    price: Number(price),
    product_code: productCode || null,
    bonus: bonus || null,
    is_popular: false,
    is_active: true,
  })

  if (error) {
    setError(error.message)
    setSaving(false)
    return
  }

  setSuccess('Produk berhasil ditambahkan!')
  setName('')
  setAmountLabel('')
  setPrice('')
  setProductCode('')
  setBonus('')
  setGameId('')

  setSaving(false)
  window.location.reload()
}

async function handleUpdateProduct() {
  if (!editingProduct) return

  setSaving(true)
  setError('')
  setSuccess('')

  const { error } = await supabase
    .from('products')
    .update({ price: Number(editPrice) })
    .eq('id', editingProduct.id)

  if (error) {
    setError(error.message)
    setSaving(false)
    return
  }

  setSuccess('Produk berhasil diperbarui!')
  setEditingProduct(null)
  setSaving(false)
  window.location.reload()
}
async function handleDeleteProduct(product: Product) {
  const confirmed = window.confirm(
    `Yakin ingin menghapus produk ${product.name}?`
  )

  if (!confirmed) return

  setError('')
  setSuccess('')

  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', product.id)

  if (error) {
    setError(error.message)
    return
  }

  setSuccess('Produk berhasil dihapus!')
  window.location.reload()
}

  if (checkingAdmin) {
  return (
    <main className="min-h-screen bg-zinc-950 flex items-center justify-center text-white">
      Memeriksa akses admin...
    </main>
  )
}
  return (
    <main className="min-h-screen bg-zinc-950 p-6 text-white">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/admin/dashboard"
          className="text-sm text-blue-400 hover:underline"
        >
          ← Kembali ke Dashboard
        </Link>

        <h1 className="mt-6 text-3xl font-bold">Daftar Produk</h1>
        <p className="mt-2 text-zinc-400">
          Semua nominal top up yang tersimpan di database.
        </p>
<form
  onSubmit={handleAddProduct}
  className="mt-8 space-y-4 rounded-xl border border-zinc-800 bg-zinc-900 p-6"
>
  <h2 className="text-xl font-bold">Tambah Produk</h2>

  <select
    required
    value={gameId}
    onChange={(e) => setGameId(e.target.value)}
    className="w-full rounded-lg bg-zinc-800 p-3"
  >
    <option value="">Pilih Game</option>
    {games.map((game) => (
      <option key={game.id} value={game.id}>
        {game.name}
      </option>
    ))}
  </select>

  <input
    required
    value={name}
    onChange={(e) => setName(e.target.value)}
    placeholder="Nama produk"
    className="w-full rounded-lg bg-zinc-800 p-3"
  />

  <input
    required
    value={amountLabel}
    onChange={(e) => setAmountLabel(e.target.value)}
    placeholder="Label nominal, contoh: 86 Diamonds"
    className="w-full rounded-lg bg-zinc-800 p-3"
  />

  <input
    required
    type="number"
    min="1"
    value={price}
    onChange={(e) => setPrice(e.target.value)}
    placeholder="Harga (contoh: 20000)"
    className="w-full rounded-lg bg-zinc-800 p-3"
  />

  <input
    value={productCode}
    onChange={(e) => setProductCode(e.target.value)}
    placeholder="Kode produk (opsional)"
    className="w-full rounded-lg bg-zinc-800 p-3"
  />

  <input
    value={bonus}
    onChange={(e) => setBonus(e.target.value)}
    placeholder="Bonus (opsional)"
    className="w-full rounded-lg bg-zinc-800 p-3"
  />

  <button
    type="submit"
    disabled={saving}
    className="w-full rounded-lg bg-blue-600 p-3 font-semibold hover:bg-blue-500 disabled:opacity-50"
  >
    {saving ? 'Menyimpan...' : 'Tambah Produk'}
  </button>
</form>
{editingProduct && (
  <div className="mt-8 rounded-xl border border-zinc-800 bg-zinc-900 p-6">
    <h2 className="text-xl font-bold">Edit Produk</h2>

    <p className="mt-2 text-sm text-zinc-400">
      Produk: {editingProduct.name}
    </p>

    <input
      type="number"
      value={editPrice}
      onChange={(e) => setEditPrice(e.target.value)}
      className="mt-4 w-full rounded-lg bg-zinc-800 p-3"
      placeholder="Harga"
    />

    <button
      type="button"
      onClick={handleUpdateProduct}
      disabled={saving}
      className="mt-4 mr-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold hover:bg-blue-500 disabled:opacity-50"
    >
      {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
    </button>

    <button
      type="button"
      onClick={() => setEditingProduct(null)}
      className="mt-4 rounded-lg bg-zinc-700 px-4 py-2 text-sm"
    >
      Batal
    </button>
  </div>
)}
        {loading && (
          <p className="mt-8 text-zinc-400">Memuat produk...</p>
        )}

        {error && (
          <p className="mt-8 text-red-400">Gagal memuat produk: {error}</p>
        )}

        {!loading && !error && (
          <div className="mt-8 overflow-x-auto rounded-xl border border-zinc-800">
            <table className="w-full text-left text-sm">
              <thead className="bg-zinc-900 text-zinc-400">
                <tr>
                  <th className="p-4">Produk</th>
                  <th className="p-4">Game</th>
                  <th className="p-4">Harga</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Aksi</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-t border-zinc-800">
                    <td className="p-4">
                      <p className="font-semibold">{product.amount_label || product.name}</p>
                      {product.bonus && (
                        <p className="mt-1 text-xs text-green-400">
                          {product.bonus}
                        </p>
                      )}
                    </td>
                    
                    <td className="p-4">
<button
  type="button"
  onClick={() => {
  setEditingProduct(product)
  setEditPrice(String(product.price))
}}
  className="rounded-lg bg-yellow-600 px-3 py-2 text-xs font-semibold hover:bg-yellow-500"
>
  Edit
</button>
</td>
<button
  type="button"
  onClick={() => handleDeleteProduct(product)}
  className="ml-2 rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold hover:bg-red-500"
>
  Hapus
</button>

                    <td className="p-4 text-zinc-300">
                      {product.games?.name ?? '-'}
                    </td>

                    <td className="p-4">
                      Rp{Number(product.price).toLocaleString('id-ID')}
                    </td>

                    <td className="p-4">
                      <span className={product.is_active ? 'text-green-400' : 'text-red-400'}>
                        {product.is_active ? 'Aktif' : 'Nonaktif'}
                      </span>
                    </td>
                  </tr>
                ))}

                {products.length === 0 && (
                  <tr>
                    <td colSpan={4} className="p-6 text-center text-zinc-400">
                      Belum ada produk.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  )
}