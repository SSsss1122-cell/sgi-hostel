import { createClient } from '@/lib/supabase-server'
import { redirect } from 'next/navigation'
import { logoutAction } from '@/actions/auth'

export default async function AppLayout({ children }) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center">
        <span className="font-bold text-lg">🏠 Hostel MS</span>

        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-300">{user.email}</span>
          <form action={logoutAction}>
            <button className="text-sm bg-gray-700 px-3 py-1 rounded hover:bg-gray-600 transition">
              Logout
            </button>
          </form>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto p-6">{children}</main>
    </div>
  )
}