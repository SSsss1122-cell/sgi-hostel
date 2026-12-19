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
      {/* Glass Header */}
      <LiquidGlass className="p-5 flex justify-between items-center" radius="20px">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{r['Resident Name']}</h1>
          <p className="text-xs text-gray-500 mt-0.5">Resident details & fee summary</p>
        </div>
        <div className="flex gap-2 items-center">
          <LiquidGlass className="!rounded-xl" radius="10px">
            <Link
              href="/residents"
              className="block text-sm text-gray-700 hover:text-indigo-700 px-3 py-2 font-medium transition-colors"
            >
              ← Back
            </Link>
          </LiquidGlass>
          <LiquidGlass className="!rounded-xl" radius="10px">
            <Link
              href={`/residents/${r.id}/edit`}
              className="block text-sm text-indigo-700 hover:text-indigo-900 px-4 py-2 font-semibold transition-colors"
            >
              ✏️ Edit
            </Link>
          </LiquidGlass>
        </div>
      </LiquidGlass>

      {/* 3 Glass KPI Cards (Total / Paid / Due) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <LiquidGlass className="p-4 group" radius="20px">
          <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full bg-purple-300/40 blur-2xl group-hover:opacity-80 transition" />
          <div className="relative z-10">
            <p className="text-xs font-medium text-gray-600 uppercase tracking-wide">Total</p>
            <p className="text-2xl font-bold text-purple-700 mt-1">{formatINR(r['Total Amount'])}</p>
          </div>
        </LiquidGlass>

        <LiquidGlass className="p-4 group" radius="20px">
          <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full bg-green-300/40 blur-2xl group-hover:opacity-80 transition" />
          <div className="relative z-10">
            <p className="text-xs font-medium text-gray-600 uppercase tracking-wide">Paid</p>
            <p className="text-2xl font-bold text-green-700 mt-1">{formatINR(paid)}</p>
          </div>
        </LiquidGlass>

        <LiquidGlass className="p-4 group" radius="20px">
          <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full bg-red-300/40 blur-2xl group-hover:opacity-80 transition" />
          <div className="relative z-10">
            <p className="text-xs font-medium text-gray-600 uppercase tracking-wide">Due</p>
            <p className="text-2xl font-bold text-red-700 mt-1">{formatINR(r['Due amount'])}</p>
          </div>
        </LiquidGlass>
      </div>

      {/* Glass Details Card */}
      <LiquidGlass className="p-2" radius="22px">
        <div className="bg-white/75 rounded-2xl divide-y divide-gray-200/70">
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between items-center px-5 py-3.5">
              <span className="text-gray-600 text-sm">{k}</span>
              <span className="font-semibold text-sm text-gray-900">{v ?? '—'}</span>
            </div>
          ))}
        </div>
      </LiquidGlass>
    </div>
  )
}