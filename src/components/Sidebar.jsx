'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/', label: 'Dashboard', icon: '📊' },
  { href: '/residents', label: 'Residents', icon: '🧑‍🎓' },
  { href: '/analytics', label: 'Analytics', icon: '📈' },
]

export default function Sidebar() {
  const path = usePathname()

  return (
    <aside className="w-64 bg-gradient-to-b from-slate-900 via-slate-900 to-indigo-950 text-gray-300 min-h-screen p-4 hidden md:flex flex-col">
      <div className="flex items-center gap-3 px-2 py-3 mb-8">
        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-xl shadow-lg shadow-indigo-500/30">
          🏠
        </div>
        <div>
          <h1 className="text-white font-bold">Hostel MS</h1>
          <p className="text-xs text-slate-400">Admin Panel</p>
        </div>
      </div>

      <nav className="space-y-2 flex-1">
        {links.map((l) => {
          const active = l.href === '/' ? path === '/' : path.startsWith(l.href)
          return (
            <Link
              key={l.href}
              href={l.href}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                active
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30'
                  : 'hover:bg-white/5 hover:text-white'
              }`}
            >
              <span>{l.icon}</span>
              <span>{l.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="px-4 py-3 text-xs text-slate-500 border-t border-white/10">
        v1.0.0
      </div>
    </aside>
  )
}