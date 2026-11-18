
'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

type Game = {
  id: string
  name: string
  publisher: string
  category: string
  image_url: string | null
  is_active: boolean
}

export default function AdminGamesPage() {
  const [games, setGames] = useState<Game[]>([])
  const [loading, setLoading] = useState(true)
  const [checkingAdmin, setCheckingAdmin] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [saving, setSaving] = useState(false)

  const [name, setName] = useState('')
  const [slug, setSlug] = useState('')
  const [publisher, setPublisher] = useState('')
  const [category, setCategory] = useState('')
  const [imageUrl, setImageUrl] = useState('')

  async function loadGames() {
    const { data, error } = await supabase
      .from('games')
      .select('id, name, publisher, category, image_url, is_active')
      .order('sort_order', { ascending: true })

    if (error) {
      setError(error.message)
    } else {
      setGames(data ?? [])
    }

    setLoading(false)
  }

  useEffect(() => {
    async function checkAdmin() {
      const { data: { user } } = await supabase.auth.getUser()

      if (!user) {
        window.location.href = '/admin'
        return
      }

      const { data } = await supabase
        .from('admin_users')
        .select('user_id')
        .eq('user_id', user.id)
        .maybeSingle()

      if (!data) {
        await supabase.auth.signOut()
        window.location.href = '/admin'
        return
      }

      setCheckingAdmin(false)
      await loadGames()
    }

    checkAdmin()
  }, [])

  async function handleAddGame(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSaving(true)
    setError('')
    setSuccess('')

    const { error } = await supabase.from('games').insert({
      name,
      slug,
      publisher,
      category,
      image_url: imageUrl || null,
      is_active: true,
    })

    if (error) {
      setError(error.message)
    } else {
      setSuccess('Game berhasil ditambahkan!')
      setName('')
      setSlug('')
      setPublisher('')
      setCategory('')
      setImageUrl('')
      await loadGames()
    }

    setSaving(false)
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

        <h1 className="mt-6 text-3xl font-bold">Daftar Game</h1>
        <p className="mt-2 text-zinc-400">
          Kelola game yang tersimpan di database TopUpZone.
        </p>

        <form
          onSubmit={handleAddGame}
          className="mt-8 space-y-4 rounded-xl border border-zinc-800 bg-zinc-900 p-5"
        >
          <h2 className="text-xl font-bold">Tambah Game</h2>

          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama game"
            className="w-full rounded-lg bg-zinc-800 p-3"
          />

          <input
            required
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="Slug, contoh: mobile-legends"
            className="w-full rounded-lg bg-zinc-800 p-3"
          />

          <input
            required
            value={publisher}
            onChange={(e) => setPublisher(e.target.value)}
            placeholder="Publisher"
            className="w-full rounded-lg bg-zinc-800 p-3"
          />

          <input
            required
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Kategori"
            className="w-full rounded-lg bg-zinc-800 p-3"
          />

          <input
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="URL gambar (opsional)"
            className="w-full rounded-lg bg-zinc-800 p-3"
          />

          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-500 disabled:opacity-50"
          >
            {saving ? 'Menyimpan...' : 'Tambah Game'}
          </button>
        </form>

        {error && (
          <p className="mt-4 text-red-400">Error: {error}</p>
        )}

        {success && (
          <p className="mt-4 text-green-400">{success}</p>
        )}

        <h2 className="mt-10 text-xl font-bold">Game Tersimpan</h2>

        {loading && (
          <p className="mt-4 text-zinc-400">Memuat daftar game...</p>
        )}

        {!loading && (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {games.map((game) => (
              <div
                key={game.id}
                className="rounded-xl border border-zinc-800 bg-zinc-900 p-5"
              >
                <h3 className="text-lg font-bold">{game.name}</h3>
                <p className="mt-1 text-sm text-zinc-400">
                  {game.publisher} · {game.category}
                </p>
                <p className="mt-4 text-sm">
                  Status:{' '}
                  <span className={game.is_active ? 'text-green-400' : 'text-red-400'}>
                    {game.is_active ? 'Aktif' : 'Nonaktif'}
                  </span>
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
