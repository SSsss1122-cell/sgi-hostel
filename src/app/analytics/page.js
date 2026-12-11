import { createClient } from '@/lib/supabase-server'

const formatINR = (n) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(n || 0)

const COURSE_GRADIENTS = [
  'from-indigo-500 to-purple-600',
  'from-blue-500 to-cyan-500',
  'from-emerald-500 to-teal-500',
  'from-orange-500 to-amber-500',
  'from-pink-500 to-rose-500',
  'from-violet-500 to-fuchsia-500',
]

const COURSE_BG = [
  'bg-indigo-50 text-indigo-700',
  'bg-blue-50 text-blue-700',
  'bg-emerald-50 text-emerald-700',
  'bg-orange-50 text-orange-700',
  'bg-pink-50 text-pink-700',
  'bg-violet-50 text-violet-700',
]

function StatCard({ label, value, subtext, icon, gradient }) {
  return (
    <div className="relative overflow-hidden bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-lg transition-all duration-300 group">
      <div className={`absolute -top-8 -right-8 w-32 h-32 ${gradient} opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition`} />
      <div className="relative">
        <div className={`inline-flex items-center justify-center w-11 h-11 rounded-xl ${gradient} text-xl mb-3`}>
          {icon}
        </div>
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{label}</p>
        <p className="text-2xl font-bold text-gray-800 mt-1">{value}</p>
        {subtext && <p className="text-xs text-gray-500 mt-1">{subtext}</p>}
      </div>
    </div>
  )
}

export default async function AnalyticsPage() {
  const supabase = await createClient()
  const { data } = await supabase.from('Hostel new').select('*')

  const residents = data || []

  // Aggregate by course
  const byCourse = {}
  residents.forEach((r) => {
    const c = r.Course || 'Unknown'
    byCourse[c] = byCourse[c] || { count: 0, due: 0, total: 0 }
    byCourse[c].count++
    byCourse[c].due += r['Due amount'] || 0
    byCourse[c].total += r['Total Amount'] || 0
  })

  // Aggregate by room
  const byRoom = {}
  residents.forEach((r) => {
    if (!r.Room) return
    byRoom[r.Room] = byRoom[r.Room] || { count: 0, due: 0, sharing: r.Sharing }
    byRoom[r.Room].count++
    byRoom[r.Room].due += r['Due amount'] || 0
  })

  // Global totals
  const totalResidents = residents.length
  const totalExpected = residents.reduce((s, r) => s + (r['Total Amount'] || 0), 0)
  const totalDue = residents.reduce((s, r) => s + (r['Due amount'] || 0), 0)
  const totalPaid = totalExpected - totalDue
  const collectionRate = totalExpected > 0 ? Math.round((totalPaid / totalExpected) * 100) : 0
  const paidCount = residents.filter((r) => !r['Due amount'] || r['Due amount'] === 0).length
  const dueCount = totalResidents - paidCount

  const courses = Object.entries(byCourse).sort((a, b) => b[1].count - a[1].count)
  const maxCourseCount = Math.max(...courses.map(([, v]) => v.count), 1)

  const rooms = Object.entries(byRoom).sort((a, b) => Number(a[0]) - Number(b[0]))
  const totalRooms = rooms.length
  const fullRooms = rooms.filter(([, v]) => v.count >= (v.sharing || 3)).length

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
        <p className="text-gray-500 mt-1">Real-time insights into your hostel operations</p>
      </div>

      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          label="Total Residents"
          value={totalResidents}
          subtext={`${paidCount} paid · ${dueCount} with dues`}
          icon="👥"
          gradient="bg-indigo-100 text-indigo-600"
        />
        <StatCard
          label="Collection Rate"
          value={`${collectionRate}%`}
          subtext={`${formatINR(totalPaid)} of ${formatINR(totalExpected)}`}
          icon="💸"
          gradient="bg-green-100 text-green-600"
        />
        <StatCard
          label="Outstanding"
          value={formatINR(totalDue)}
          subtext={`Across ${dueCount} residents`}
          icon="⚠️"
          gradient="bg-red-100 text-red-600"
        />
        <StatCard
          label="Rooms Occupied"
          value={`${totalRooms}`}
          subtext={`${fullRooms} at full capacity`}
          icon="🚪"
          gradient="bg-purple-100 text-purple-600"
        />
      </div>

      {/* Collection Progress Bar */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">Fee Collection Progress</h2>
            <p className="text-sm text-gray-500 mt-0.5">Overall collection health</p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold text-indigo-600">{collectionRate}%</p>
            <p className="text-xs text-gray-500">collected</p>
          </div>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-4 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full transition-all duration-1000 flex items-center justify-end pr-2"
            style={{ width: `${Math.max(collectionRate, 5)}%` }}
          >
            {collectionRate > 10 && (
              <span className="text-xs font-bold text-white">{collectionRate}%</span>
            )}
          </div>
        </div>
        <div className="flex justify-between text-xs text-gray-500 mt-3">
          <span>✅ Collected: {formatINR(totalPaid)}</span>
          <span>⚠️ Pending: {formatINR(totalDue)}</span>
        </div>
      </div>

      {/* Course Breakdown */}
      <section className="bg-white rounded-2xl border border-gray-100 p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">📚 Course Distribution</h2>
            <p className="text-sm text-gray-500 mt-0.5">Residents grouped by course</p>
          </div>
          <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full font-medium">
            {courses.length} courses
          </span>
        </div>

        <div className="space-y-5">
          {courses.map(([course, data], i) => {
            const pct = Math.round((data.count / maxCourseCount) * 100)
            const paymentPct =
              data.total > 0
                ? Math.round(((data.total - data.due) / data.total) * 100)
                : 0

            return (
              <div key={course} className="group">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-lg ${COURSE_BG[i % COURSE_BG.length]} flex items-center justify-center text-xs font-bold`}
                    >
                      {data.count}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">{course}</p>
                      <p className="text-xs text-gray-500">
                        {formatINR(data.due)} due of {formatINR(data.total)}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-semibold text-gray-700">
                      {paymentPct}% paid
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="flex-1 bg-gray-100 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${COURSE_GRADIENTS[i % COURSE_GRADIENTS.length]} rounded-full transition-all duration-700`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>
            )
          })}
          {courses.length === 0 && (
            <div className="text-center py-8">
              <p className="text-4xl mb-2">📭</p>
              <p className="text-gray-400 text-sm">No course data yet</p>
            </div>
          )}
        </div>
      </section>

      {/* Room Occupancy Grid */}
      <section className="bg-white rounded-2xl border border-gray-100 p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">🚪 Room Occupancy</h2>
            <p className="text-sm text-gray-500 mt-0.5">Live view of room usage</p>
          </div>
          <div className="flex gap-2 text-xs">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full" /> Available
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 bg-red-500 rounded-full" /> Full
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3">
          {rooms.map(([room, v]) => {
            const capacity = v.sharing || 3
            const isFull = v.count >= capacity
            const occupancy = Math.min(100, Math.round((v.count / capacity) * 100))

            return (
              <div
                key={room}
                className={`relative rounded-xl p-3 border transition-all hover:shadow-md hover:-translate-y-0.5 ${
                  isFull
                    ? 'bg-red-50 border-red-200 hover:border-red-300'
                    : 'bg-green-50 border-green-200 hover:border-green-300'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <p className="text-xs font-medium text-gray-500">Room</p>
                  <span
                    className={`w-2 h-2 rounded-full ${isFull ? 'bg-red-500' : 'bg-green-500'}`}
                  />
                </div>
                <p className="text-xl font-bold text-gray-800">{room}</p>
                <div className="mt-2">
                  <div className="w-full bg-white rounded-full h-1.5 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${isFull ? 'bg-red-500' : 'bg-green-500'}`}
                      style={{ width: `${occupancy}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-600 mt-1.5 font-medium">
                    {v.count}/{capacity} beds
                  </p>
                </div>
                {v.due > 0 && (
                  <p className="text-xs text-red-600 font-semibold mt-1 truncate">
                    {formatINR(v.due)}
                  </p>
                )}
              </div>
            )
          })}
          {rooms.length === 0 && (
            <div className="col-span-full text-center py-8">
              <p className="text-4xl mb-2">🏚️</p>
              <p className="text-gray-400 text-sm">No room data yet</p>
            </div>
          )}
        </div>
      </section>

      {/* Payment Status Summary */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border border-green-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center text-2xl shadow-lg shadow-green-500/30">
              ✅
            </div>
            <div>
              <p className="text-sm text-gray-600 font-medium">Fully Paid</p>
              <p className="text-2xl font-bold text-green-700">{paidCount} residents</p>
            </div>
          </div>
          <p className="text-sm text-gray-600">
            Contributing <span className="font-semibold text-green-700">{formatINR(totalPaid)}</span> to total collection
          </p>
        </div>

        <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl border border-red-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center text-2xl shadow-lg shadow-red-500/30">
              ⚠️
            </div>
            <div>
              <p className="text-sm text-gray-600 font-medium">With Outstanding Dues</p>
              <p className="text-2xl font-bold text-red-700">{dueCount} residents</p>
            </div>
          </div>
          <p className="text-sm text-gray-600">
            Owing <span className="font-semibold text-red-700">{formatINR(totalDue)}</span> in pending fees
          </p>
        </div>
      </section>
    </div>
  )
}