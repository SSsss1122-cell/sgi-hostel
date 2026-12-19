'use client'

import { usePathname, useRouter } from 'next/navigation'
import GooeyNav from './GooeyNav'

const items = [
  { label: 'Dashboard', icon: '📊' },
  { label: 'Residents', icon: '🧑‍🎓' },
]

export default function Sidebar() {
  const path = usePathname()
  const router = useRouter()

  const activeIndex = path.startsWith('/residents') ? 1 : 0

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

      <div className="flex-1 flex flex-col">
        <GooeyNav
          items={items}
          activeIndex={activeIndex}
          onChange={(index) => {
            router.push(index === 0 ? '/' : '/residents')
          }}
          theme="dark"
          size="md"
          frame
         particleCount={10}     /* was 15 */
spread={36}            /* was 56 — fewer pixels affected */
animationTime={500}    /* was 600 — shorter animation = less time in loop */
timeVariance={200}     /* was 300 */
          gooeyness={0.5}
          wobble={0.5}
          hoverEffect
          className="sidebar-gooey"
        />
      </div>

      <div className="px-4 py-3 text-xs text-slate-500 border-t border-white/10">
        v1.0.0
      </div>
    </aside>
  )
}