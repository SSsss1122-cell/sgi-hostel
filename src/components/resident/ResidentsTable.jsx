'use client'

import { useTransition } from 'react'
import Link from 'next/link'
import { deleteResident } from '@/actions/residents'
import AnimatedList from './AnimatedList'

const formatINR = (n) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(n || 0)

function StatusBadge({ due }) {
  if (!due)
    return (
      <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-700">
        Paid
      </span>
    )
  return (
    <span className="px-2 py-1 rounded-full text-xs bg-red-100 text-red-700">
      Due
    </span>
  )
}

function DeleteButton({ id }) {
  const [pending, start] = useTransition()
  const handle = (e) => {
    e.stopPropagation()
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

export default function ResidentsTable({ residents }) {
  if (residents.length === 0) {
    return <p className="text-center py-10 text-gray-400">No residents found.</p>
  }

  return (
    <AnimatedList
      items={residents}
      animation="pop"
      theme="light"
      frame={false}
      showGradients={false}
      displayScrollbar={true}
      width="100%"
      maxHeight="calc(100vh - 260px)"
      radius={24}
      gap={17}
      className="w-full"
      renderItem={(r) => {
        const due = r['Due amount'] || 0
        return (
          <div className="w-full grid grid-cols-2 md:grid-cols-12 gap-4 items-center py-1">
            {/* Name + PRN */}
            <div className="md:col-span-3 min-w-0">
              <Link
                href={`/residents/${r.id}`}
                onClick={(e) => e.stopPropagation()}
                className="font-semibold text-indigo-600 hover:underline truncate block text-base"
              >
                {r['Resident Name'] || 'Unnamed'}
              </Link>
              <p className="text-xs text-gray-500 truncate mt-1">
                {r['PRN/Mobile  Number'] || '—'}
              </p>
            </div>

            {/* Room */}
            <div className="md:col-span-1 text-sm text-gray-700">
              <span className="md:hidden text-gray-500 text-xs">Room: </span>
              {r.Room ?? '—'}
            </div>

            {/* Course */}
            <div className="md:col-span-2 text-sm text-gray-700 truncate">
              <span className="md:hidden text-gray-500 text-xs">Course: </span>
              {r['Course'] || '—'}
            </div>

            {/* Total */}
            <div className="md:col-span-2 text-sm text-gray-700">
              <span className="md:hidden text-gray-500 text-xs">Total: </span>
              {formatINR(r['Total Amount'])}
            </div>

            {/* Due */}
            <div
              className={`md:col-span-2 text-sm font-semibold ${
                due > 0 ? 'text-red-600' : 'text-green-600'
              }`}
            >
              <span className="md:hidden text-gray-500 text-xs font-normal">
                Due:{' '}
              </span>
              {formatINR(due)}
            </div>

            {/* Status */}
            <div className="md:col-span-1">
              <StatusBadge due={due} />
            </div>

            {/* Actions */}
            <div className="md:col-span-1 flex gap-3 md:justify-end">
              <Link
                href={`/residents/${r.id}/edit`}
                onClick={(e) => e.stopPropagation()}
                className="text-blue-600 hover:underline text-xs"
              >
                Edit
              </Link>
              <DeleteButton id={r.id} />
            </div>
          </div>
        )
      }}
    />
  )
}