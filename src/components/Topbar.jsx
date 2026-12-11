import LogoutButton from './LogoutButton'

export default function Topbar({ admin }) {
  return (
    <header className="bg-white/80 backdrop-blur-xl border-b border-gray-200/60 px-6 py-4 flex justify-between items-center sticky top-0 z-10">
      <div>
        <h2 className="text-lg font-semibold text-gray-800">
          {admin?.admin_name || 'Admin'}
        </h2>
        <p className="text-xs text-gray-500">Welcome back 👋</p>
      </div>
      <LogoutButton />
    </header>
  )
}