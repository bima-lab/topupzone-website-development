'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { isActivePath, navLinks } from '@/lib/nav'
import { cn } from '@/lib/utils'

export function MobileNav() {
  const pathname = usePathname()
  if (pathname.startsWith('/game/')) return null

  return (
    <nav
      aria-label="Navigasi bawah"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border/60 bg-background/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
    >
      <ul className="grid grid-cols-3">
        {navLinks.map((link) => {
          const active = isActivePath(pathname, link.href)
          const Icon = link.icon
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-medium text-muted-foreground transition-colors',
                  active && 'text-primary',
                )}
              >
                <Icon className="size-5" aria-hidden="true" />
                {link.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
