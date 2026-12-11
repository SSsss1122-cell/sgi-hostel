import { createClient } from '@/lib/supabase-server'

export default async function Dashboard() {
  const supabase = await createClient()

  const { data: residents, error } = await supabase
    .from('Hostel new')
    .select('*')

  if (error) {
    return (
      <div className="bg-red-50 text-red-700 p-4 rounded-lg">
        Error loading data: {error.message}
      </div>
    )
  }

  const totalResidents = residents?.length || 0
  const totalExpected =
    residents?.reduce((s, r) => s + (r['Total Amount'] || 0), 0) || 0
  const totalDue =
    residents?.reduce((s, r) => s + (r['Due amount'] || 0), 0) || 0
  const totalPaid = totalExpected - totalDue

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Residents" value={totalResidents} />
        <StatCard label="Expected" value={`₹${totalExpected.toLocaleString('en-IN')}`} />
        <StatCard label="Collected" value={`₹${totalPaid.toLocaleString('en-IN')}`} />
        <StatCard label="Outstanding Due" value={`₹${totalDue.toLocaleString('en-IN')}`} />
      </div>

      <div className="mt-8 bg-white rounded-xl shadow-sm border p-6">
        <h2 className="font-semibold text-gray-700 mb-4">Recent Residents</h2>
        {residents?.length === 0 ? (
          <p className="text-gray-500 text-sm">No residents found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left px-3 py-2">Name</th>
                  <th className="text-left px-3 py-2">Course</th>
                  <th className="text-left px-3 py-2">Room</th>
                  <th className="text-right px-3 py-2">Due</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {residents?.slice(0, 10).map((r) => (
                  <tr key={r.id} className="hover:bg-gray-50">
                    <td className="px-3 py-2 font-medium">{r['Resident Name']}</td>
                    <td className="px-3 py-2">{r.Course}</td>
                    <td className="px-3 py-2">{r.Room}</td>
                    <td className="px-3 py-2 text-right text-red-600">
                      ₹{(r['Due amount'] || 0).toLocaleString('en-IN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

function StatCard({ label, value }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border p-5">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-2xl font-bold mt-2">{value}</p>
    </div>
  )
}