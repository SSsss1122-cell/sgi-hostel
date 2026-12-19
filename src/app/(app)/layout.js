import { createClient } from '@/lib/supabase-server'
import { redirect } from 'next/navigation'
import Sidebar from '@/components/side-bar-effects/Sidebar'
import Topbar from '@/components/Topbar'

export default async function AppLayout({ children }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: admin } = await supabase
    .from('admins')
    .select('admin_name, role')
    .eq('user_id', user.id)
    .single()

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Topbar admin={admin} />
        <main className="p-6 lg:p-8 flex-1 max-w-[1400px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  )
}