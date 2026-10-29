import { Gamepad2, LayoutDashboard, ReceiptText } from 'lucide-react'

export const navLinks = [
  { href: '/', label: 'Beranda', icon: Gamepad2 },
  { href: '/cek-transaksi', label: 'Cek Transaksi', icon: ReceiptText },
  { href: '/admin', label: 'Admin', icon: LayoutDashboard },
]

export function isActivePath(pathname: string, href: string) {
  if (href === '/') return pathname === '/' || pathname.startsWith('/game')
  return pathname.startsWith(href)
}
