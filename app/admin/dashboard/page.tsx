'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function AdminDashboard() {
  const router = useRouter()
  const [checkingAdmin, setCheckingAdmin] = useState(true)
  useEffect(() => {
  async function checkAdmin() {
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      router.replace('/admin')
      return
    }

    const { data } = await supabase
      .from('admin_users')
      .select('user_id')
      .eq('user_id', user.id)
      .maybeSingle()

    if (!data) {
      await supabase.auth.signOut()
      router.replace('/admin')
      return
    }
    setCheckingAdmin(false)
  }

  checkAdmin()
}, [router])

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push('/admin')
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
        <header className="flex items-center justify-between border-b border-zinc-800 pb-6">
          <div>
            <h1 className="text-3xl font-bold">TopUpZone Admin</h1>
            <p className="mt-1 text-sm text-zinc-400">
              Kelola toko top up game kamu.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold hover:bg-red-500"
          >
            Logout
          </button>
        </header>

        <section className="mt-8 grid gap-4 md:grid-cols-2">
          <Link
  href="/admin/games"
  className="block rounded-xl border border-zinc-800 bg-zinc-900 p-6 transition hover:border-blue-500"
>
  <p className="text-sm text-zinc-400">Manajemen Game</p>
  <h2 className="mt-2 text-xl font-bold">Daftar Game</h2>
  <p className="mt-2 text-sm text-zinc-400">
    Tambah, ubah, dan kelola game di TopUpZone.
  </p>
</Link>

          <Link
  href="/admin/products"
  className="block rounded-xl border border-zinc-800 bg-zinc-900 p-6 transition hover:border-blue-500"
>
  <p className="text-sm text-zinc-400">Manajemen Produk</p>
  <h2 className="mt-2 text-xl font-bold">Daftar Produk</h2>
  <p className="mt-2 text-sm text-zinc-400">
    Atur nominal, harga, dan bonus produk.
  </p>
</Link>
        </section>
      </div>
    </main>
  )
}