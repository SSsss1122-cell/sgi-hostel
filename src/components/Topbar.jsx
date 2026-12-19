'use client'

import { createClient } from '../lib/supabase-browser'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import LiquidGlass from '../components/global/LiquidGlass'

export default function Topbar({ admin }) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()

  const handleLogout = () => {
    startTransition(async () => {
      const supabase = createClient()
      await supabase.auth.signOut()
      router.push('/login')
      router.refresh()
    })
  }

  const name = admin?.admin_name || 'Admin'

  return (
    <header className="sticky top-0 z-20 bg-transparent px-6 lg:px-8 py-4 flex justify-between items-center">
      {/* Left: Admin Identity */}
      <div className="flex items-center gap-3">
        {/* White / Neutral User Logo */}
        <div className="w-11 h-11 rounded-2xl bg-white/90 border border-gray-200/80 text-gray-600 flex items-center justify-center shadow-sm">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5"
          >
            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </div>

        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-gray-900">
            {name}
          </h2>
          <p className="text-xs font-medium text-gray-500 mt-0.5">
            Welcome back 👋
          </p>
        </div>
      </div>

      {/* Right: Logout Button inside Liquid Glass */}
      <LiquidGlass className="!rounded-xl" radius="10px">
        <button
          type="button"
          onClick={handleLogout}
          disabled={pending}
          className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:text-red-600 transition-colors bg-transparent border-0 disabled:opacity-50"
        >
          {pending ? 'Logging out…' : 'Logout'}
        </button>
      </LiquidGlass>
    </header>
  )
}