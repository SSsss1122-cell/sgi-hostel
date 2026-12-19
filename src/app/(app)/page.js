import { createClient } from '@/lib/supabase-server'
import Link from 'next/link'
import DashboardCharts from '@/components/DashboardChats'

const formatINR = (n) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(n || 0)

function StatCard({ label, value, icon, gradient }) {
  return (
    <div className="relative overflow-hidden bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition-all duration-300 group">
      <div className={`absolute top-0 right-0 w-32 h-32 ${gradient} opacity-5 rounded-full blur-2xl group-hover:opacity-10 transition`} />
      <div className="relative">
        <span className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${gradient} text-2xl mb-4`}>
          {icon}
        </span>
        <p className="text-sm text-gray-500 font-medium">{label}</p>
        <p className="text-3xl font-bold mt-1 text-gray-800">{value}</p>
      </div>
    </div>
  )
}

export default async function Dashboard() {
  const supabase = await createClient()
  const { data: residents } = await supabase.from('Hostel new').select('*')
  const rows = residents || []

  const total = rows.length
  const expected = rows.reduce((s, r) => s + (r['Total Amount'] || 0), 0)
  const due = rows.reduce((s, r) => s + (r['Due amount'] || 0), 0)
  const paid = expected - due
  const collectionRate = expected > 0 ? Math.round((paid / expected) * 100) : 0

  const paymentData = [
    { name: 'Collected', value: paid },
    { name: 'Outstanding', value: due },
  ].filter((d) => d.value > 0)

  // Room occupancy — "Room" is bigint
  const roomCounts = {}
  rows.forEach((r) => {
    const room = r['Room']
    if (room === null || room === undefined || room === '') return
    const key = `Room ${room}`
    roomCounts[key] = (roomCounts[key] || 0) + 1
  })

  const occupancyData = Object.entries(roomCounts)
    .map(([room, count]) => ({ room, residents: count }))
    .sort((a, b) => {
      const na = parseInt(a.room.replace('Room ', ''), 10)
      const nb = parseInt(b.room.replace('Room ', ''), 10)
      return (na || 0) - (nb || 0)
    })
    .slice(0, 10)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-500 mt-1">Overview of your hostel operations</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard label="Total Residents" value={total} icon="👥" gradient="bg-blue-100 text-blue-600" />
        <StatCard label="Expected Revenue" value={formatINR(expected)} icon="💰" gradient="bg-purple-100 text-purple-600" />
        <StatCard label="Collected" value={formatINR(paid)} icon="✅" gradient="bg-green-100 text-green-600" />
        <StatCard label="Outstanding" value={formatINR(due)} icon="⚠️" gradient="bg-red-100 text-red-600" />
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-semibold text-gray-800">Collection Rate</h2>
          <span className="text-2xl font-bold text-indigo-600">{collectionRate}%</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-1000"
            style={{ width: `${collectionRate}%` }}
          />
        </div>
        <p className="text-xs text-gray-500 mt-3">
          {formatINR(paid)} collected out of {formatINR(expected)} expected
        </p>
      </div>

      <DashboardCharts
        paymentData={paymentData}
        occupancyData={occupancyData}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Link
          href="/residents"
          className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-6 text-white hover:shadow-xl hover:shadow-indigo-500/30 transition-all group"
        >
          <div className="text-3xl mb-3">🧑‍🎓</div>
          <h2 className="font-semibold text-lg">Manage Residents</h2>
          <p className="text-sm text-white/80 mt-1">Add, edit, or remove records →</p>
        </Link>

        <Link
          href="/analytics"
          className="bg-gradient-to-br from-slate-50 to-indigo-50/50 rounded-2xl border border-gray-100 p-6 hover:border-indigo-200 transition"
        >
          <div className="text-3xl mb-3">📈</div>
          <h2 className="font-semibold text-lg text-gray-800">Analytics</h2>
          <p className="text-sm text-gray-500 mt-1">Full collection trends and reports →</p>
        </Link>
      </div>
    </div>
  )
}