import { createClient } from '@/lib/supabase-server'
import Link from 'next/link'
import DashboardCharts from '../../components/DashboardCharts'
import LiquidGlass from '../../components/global/LiquidGlass'
import CountUp from '../../components/global/CountUp'

const formatINR = (n) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(n || 0)

function StatCard({ label, value, icon, gradient, isNumber = false, prefix = '', suffix = '' }) {
  return (
    <LiquidGlass className="p-6 group transition-all duration-300 hover:-translate-y-0.5">
      <div className="relative">
        <span className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${gradient} text-2xl mb-4 shadow-sm`}>
          {icon}
        </span>
        <p className="text-sm text-gray-600 font-medium">{label}</p>

        <p className="text-3xl font-bold mt-1 text-gray-900">
          {isNumber ? (
            <>
              {prefix}
              <CountUp from={0} to={Number(value) || 0} duration={1.2} separator="," />
              {suffix}
            </>
          ) : (
            value
          )}
        </p>
      </div>
    </LiquidGlass>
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
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Overview of your hostel operations</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          label="Total Residents"
          value={total}
          icon="👥"
          gradient="bg-blue-100 text-blue-600"
          isNumber
        />
        <StatCard
          label="Expected Revenue"
          value={expected}
          icon="💰"
          gradient="bg-purple-100 text-purple-600"
          isNumber
          prefix="₹"
        />
        <StatCard
          label="Collected"
          value={paid}
          icon="✅"
          gradient="bg-green-100 text-green-600"
          isNumber
          prefix="₹"
        />
        <StatCard
          label="Outstanding"
          value={due}
          icon="⚠️"
          gradient="bg-red-100 text-red-600"
          isNumber
          prefix="₹"
        />
      </div>

      <LiquidGlass className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-semibold text-gray-900">Collection Rate</h2>
          <span className="text-2xl font-bold text-indigo-600">
            <CountUp from={0} to={collectionRate} duration={1.2} suffix="%" />
          </span>
        </div>
        <div className="w-full bg-white/50 rounded-full h-3 overflow-hidden border border-white/60">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-1000"
            style={{ width: `${collectionRate}%` }}
          />
        </div>
        <p className="text-xs text-gray-600 mt-3">
          {formatINR(paid)} collected out of {formatINR(expected)} expected
        </p>
      </LiquidGlass>

      <DashboardCharts paymentData={paymentData} occupancyData={occupancyData} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <LiquidGlass className="p-6">
          <Link href="/residents" className="block">
            <div className="text-3xl mb-3">🧑‍🎓</div>
            <h2 className="font-semibold text-lg text-gray-900">Manage Residents</h2>
            <p className="text-sm text-gray-600 mt-1">Add, edit, or remove records →</p>
          </Link>
        </LiquidGlass>

        <LiquidGlass className="p-6">
          <Link href="/residents/new" className="block">
            <div className="text-3xl mb-3">➕</div>
            <h2 className="font-semibold text-lg text-gray-900">Add New Resident</h2>
            <p className="text-sm text-gray-600 mt-1">Onboard a new student →</p>
          </Link>
        </LiquidGlass>
      </div>
    </div>
  )
}