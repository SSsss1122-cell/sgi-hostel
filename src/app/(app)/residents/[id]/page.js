    import { createClient } from '@/lib/supabase-server'
import { notFound } from 'next/navigation'
import Link from 'next/link'

const formatINR = (n) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(n || 0)

export default async function ResidentDetailPage({ params }) {
  const { id } = await params
  const supabase = await createClient()
  const { data: r } = await supabase
    .from('Hostel new')
    .select('*')
    .eq('id', id)
    .single()

  if (!r) notFound()

  const paid = (r['Total Amount'] || 0) - (r['Due amount'] || 0)

  const rows = [
    ['PRN / Mobile', r['PRN/Mobile  Number']],
    ['Course', r.Course],
    ['Batch', r.Batch],
    ['Room', r.Room],
    ['Sharing', r.Sharing],
    ['Admission Date', r['Admission Date']],
    ['Fees Due Date', r['Fees Due Date(DD-MM-YY)']],
    ['Fees Paid Date', r['Fees Paid Date']],
    ['Upcoming Fee Structure', r['Upcomming Fee Structure']],
  ]

  return (
    <div className="max-w-3xl">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">{r['Resident Name']}</h1>
        <div className="flex gap-2">
          <Link href="/residents" className="text-sm text-gray-600 hover:underline px-3 py-2">
            ← Back
          </Link>
          <Link
            href={`/residents/${r.id}/edit`}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-700"
          >
            ✏️ Edit
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-purple-50 p-4 rounded-xl">
          <p className="text-xs text-gray-500">Total</p>
          <p className="text-xl font-bold text-purple-700">{formatINR(r['Total Amount'])}</p>
        </div>
        <div className="bg-green-50 p-4 rounded-xl">
          <p className="text-xs text-gray-500">Paid</p>
          <p className="text-xl font-bold text-green-700">{formatINR(paid)}</p>
        </div>
        <div className="bg-red-50 p-4 rounded-xl">
          <p className="text-xs text-gray-500">Due</p>
          <p className="text-xl font-bold text-red-700">{formatINR(r['Due amount'])}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between px-5 py-3 border-b last:border-0">
            <span className="text-gray-500 text-sm">{k}</span>
            <span className="font-medium text-sm">{v ?? '—'}</span>
          </div>
        ))}
      </div>
    </div>
  )
}