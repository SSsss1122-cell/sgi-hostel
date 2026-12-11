import { createClient } from '@/lib/supabase-server'

const formatINR = (n) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(n || 0)

const COLORS = [
  'from-indigo-500 to-purple-600',
  'from-blue-500 to-cyan-500',
  'from-green-500 to-emerald-500',
  'from-orange-500 to-red-500',
  'from-pink-500 to-rose-500',
]

export default async function AnalyticsPage() {
  const supabase = await createClient()
  const { data } = await supabase.from('Hostel new').select('*')

  const byCourse = {}
  data?.forEach((r) => {
    const c = r.Course || 'Unknown'
    byCourse[c] = byCourse[c] || { count: 0, due: 0, total: 0 }
    byCourse[c].count++
    byCourse[c].due += r['Due amount'] || 0
    byCourse[c].total += r['Total Amount'] || 0
  })

  const byRoom = {}
  data?.forEach((r) => {
    if (!r.Room) return
    byRoom[r.Room] = byRoom[r.Room] || { count: 0, due: 0 }
    byRoom[r.Room].count++
    byRoom[r.Room].due += r['Due amount'] || 0
  })

  const courses = Object.entries(byCourse).sort((a, b) => b[1].count - a[1].count)
  const maxCount = Math.max(...courses.map(([, v]) => v.count), 1)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Analytics</h1>
        <p className="text-gray-500 mt-1">Insights into hostel performance</p>
      </div>

      {/* Course Breakdown */}
      <section className="bg-white rounded-2xl border border-gray-100 p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-6">📚 Course-wise Breakdown</h2>
        <div className="space-y-5">
          {courses.map(([course, data], i) => {
            const pct = Math.round((data.count / maxCount) * 100)
            return (
              <div key={course}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium text-gray-700">{course}</span>
                  <span className="text-gray-500">
                    {data.count} students · <span className="text-red-600 font-semibold">{formatINR(data.due)}</span> due
                  </span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${COLORS[i % COLORS.length]} rounded-full`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            )
          })}
          {courses.length === 0 && (
            <p className="text-gray-400 text-sm text-center py-6">No data yet</p>
          )}
        </div>
      </section>

      {/* Room Occupancy */}
      <section className="bg-white rounded-2xl border border-gray-100 p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-6">🚪 Room Occupancy</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {Object.entries(byRoom)
            .sort((a, b) => Number(a[0]) - Number(b[0]))
            .map(([room, v]) => (
              <div
                key={room}
                className="relative bg-gradient-to-br from-slate-50 to-indigo-50 rounded-xl p-4 border border-gray-100 hover:border-indigo-300 hover:shadow-md transition"
              >
                <p className="text-xs text-gray-500 font-medium">Room</p>
                <p className="text-xl font-bold text-gray-800">{room}</p>
                <div className="mt-2 flex items-center gap-1 text-xs">
                  <span className="text-indigo-600 font-semibold">{v.count}</span>
                  <span className="text-gray-500">resident{v.count !== 1 ? 's' : ''}</span>
                </div>
                {v.due > 0 && (
                  <p className="text-xs text-red-600 mt-1 font-semibold">{formatINR(v.due)}</p>
                )}
              </div>
            ))}
          {Object.keys(byRoom).length === 0 && (
            <p className="col-span-full text-gray-400 text-sm text-center py-6">No room data yet</p>
          )}
        </div>
      </section>
    </div>
  )
}