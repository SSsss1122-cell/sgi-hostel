import { logoutAction } from '@/actions/auth'

export default function LogoutButton() {
  return (
    <form action={logoutAction}>
      <button
        type="submit"
        className="text-sm font-medium bg-gray-100 hover:bg-red-50 hover:text-red-600 text-gray-700 px-4 py-2 rounded-xl transition-all"
      >
        Logout
      </button>
    </form>
  )
}