import { createClient } from '@/lib/supabase-server'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import LiquidGlass from '../../../../components/global/LiquidGlass'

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
    <div className="max-w-3xl space-y-5">
      <LiquidGlass className="p-5" radius="20px">
        <div className="relative z-20 flex justify-between items-center">
          <div>
            <h1 className="page-title">{r['Resident Name']}</h1>
            <p className="body-small mt-0.5">Resident details & fee summary</p>
          </div>
          <div className="flex gap-2 items-center">
            <Link
              href="/residents"
              className="btn-text text-gray-700 hover:text-indigo-700 px-3.5 py-2 rounded-xl bg-white/80 border border-gray-200 hover:bg-white transition-colors shadow-sm"
            >
              ← Back
            </Link>
            <Link
              href={`/residents/${r.id}/edit`}
              className="btn-text text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-xl transition-colors shadow-sm"
            >
              ✏️ Edit
            </Link>
          </div>
        </div>
      </LiquidGlass>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <LiquidGlass className="p-4 group" radius="20px">
          <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full bg-purple-300/40 blur-2xl group-hover:opacity-80 transition" />
          <div className="relative z-10">
            <p className="label">Total</p>
            <p className="stat-number text-purple-700 mt-1">{formatINR(r['Total Amount'])}</p>
          </div>
        </LiquidGlass>

        <LiquidGlass className="p-4 group" radius="20px">
          <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full bg-green-300/40 blur-2xl group-hover:opacity-80 transition" />
          <div className="relative z-10">
            <p className="label">Paid</p>
            <p className="stat-number text-green-700 mt-1">{formatINR(paid)}</p>
          </div>
        </LiquidGlass>

        <LiquidGlass className="p-4 group" radius="20px">
          <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full bg-red-300/40 blur-2xl group-hover:opacity-80 transition" />
          <div className="relative z-10">
            <p className="label">Due</p>
            <p className="stat-number text-red-700 mt-1">{formatINR(r['Due amount'])}</p>
          </div>
        </LiquidGlass>
      </div>

      <LiquidGlass className="p-2" radius="22px">
        <div className="relative z-10 bg-white/75 rounded-2xl divide-y divide-gray-200/70">
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between items-center px-5 py-3.5">
              <span className="body-small">{k}</span>
              <span className="table-cell font-semibold">{v ?? '—'}</span>
            </div>
          ))}
        </div>
      </LiquidGlass>
    </div>
  )
}