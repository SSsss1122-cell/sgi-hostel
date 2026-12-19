'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import LiquidGlass from '../global/LiquidGlass'

const links = [
  { href: '/', label: 'Dashboard', icon: '📊' },
  { href: '/residents', label: 'Residents', icon: '🧑‍🎓' },
]

export default function Sidebar() {
  const path = usePathname()

  return (
    <aside className="sticky top-0 h-screen w-64 p-4 hidden md:flex flex-col bg-transparent shrink-0">
      {/* Brand */}
      <LiquidGlass className="p-3.5 mb-6 flex items-center gap-3" radius="18px">
        <div className="w-10 h-10 rounded-xl bg-white/90 border border-gray-200/80 flex items-center justify-center text-xl shadow-sm">
          🏠
        </div>
        <div>
          <h1 className="font-heading text-base font-extrabold tracking-tight text-gray-900">
            Hostel MS
          </h1>
          <p className="body-small text-[11px]">Admin Panel</p>
        </div>
      </LiquidGlass>

      {/* Nav — vertical Liquid Glass pills */}
      <nav className="flex flex-col gap-2 flex-1">
        {links.map((l) => {
          const active = l.href === '/' ? path === '/' : path.startsWith(l.href)
          return (
            <LiquidGlass
              key={l.href}
              className={`!rounded-xl transition-all ${active ? 'ring-1 ring-indigo-300/60' : ''}`}
              radius="12px"
            >
              <Link
                href={l.href}
                className={`relative z-20 flex items-center gap-3 px-4 py-3 text-sm font-semibold transition-colors ${
                  active ? 'text-indigo-700' : 'text-gray-700 hover:text-gray-900'
                }`}
              >
                <span className="text-lg">{l.icon}</span>
                <span className="font-heading">{l.label}</span>
              </Link>
            </LiquidGlass>
          )
        })}
      </nav>

      <div className="body-small text-[11px] text-center pt-3 opacity-70">
        v1.0.0
      </div>
    </aside>
  )
}