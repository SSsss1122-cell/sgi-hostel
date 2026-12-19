'use client'

import { useTransition } from 'react'
import Link from 'next/link'
import { deleteResident } from '@/actions/residents'

const formatINR = (n) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(n || 0)

function DeleteButton({ id }) {
  const [pending, start] = useTransition()
  const handle = () => {
    if (!confirm('Delete this resident?')) return
    start(() => deleteResident(id))
  }
  return (
    <button
      onClick={handle}
      disabled={pending}
      className="text-red-600 hover:underline text-xs disabled:opacity-50"
    >
      {pending ? '…' : 'Delete'}
    </button>
  )
}

export default function ResidentsGrid({ residents }) {
  if (!residents.length) {
    return (
      <p className="text-center py-10 text-gray-400">No residents found.</p>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {residents.map((r) => {
        const due = r['Due amount'] || 0
        const paid = due === 0
        return (
          <div
            key={r.id}
            className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-lg transition-all flex flex-col"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="w-11 h-11 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-lg">
                {(r['Resident Name'] || '?').charAt(0).toUpperCase()}
              </div>
              <span
                className={`text-xs font-medium px-2 py-1 rounded-full ${
                  paid ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}
              >
                {paid ? 'Paid' : 'Due'}
              </span>
            </div>

            <Link
              href={`/residents/${r.id}`}
              className="font-semibold text-gray-800 truncate hover:text-indigo-600"
            >
              {r['Resident Name'] || 'Unnamed'}
            </Link>
            <p className="text-xs text-gray-500 truncate mt-0.5">
              {r['PRN/Mobile  Number'] || '—'}
            </p>

            <div className="mt-4 space-y-1.5 text-sm flex-1">
              <div className="flex justify-between">
                <span className="text-gray-500">Room</span>
                <span className="font-medium text-gray-800">{r['Room'] ?? '—'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Course</span>
                <span className="font-medium text-gray-800 truncate max-w-[60%] text-right">
                  {r['Course'] || '—'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Total</span>
                <span className="font-medium text-gray-800">
                  {formatINR(r['Total Amount'])}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Due</span>
                <span
                  className={`font-semibold ${
                    due > 0 ? 'text-red-600' : 'text-green-600'
                  }`}
                >
                  {formatINR(due)}
                </span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-gray-100 flex gap-3">
              <Link
                href={`/residents/${r.id}/edit`}
                className="text-blue-600 hover:underline text-xs"
              >
                Edit
              </Link>
              <DeleteButton id={r.id} />
            </div>
          </div>
        )
      })}
    </div>
  )
}