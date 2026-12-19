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
      <span className="badge-text px-2 py-1 rounded-full bg-green-100 text-green-700">
        Paid
      </span>
    )
  return (
    <span className="badge-text px-2 py-1 rounded-full bg-red-100 text-red-700">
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
      className="btn-text text-red-600 hover:underline text-xs disabled:opacity-50"
    >
      {pending ? '…' : 'Delete'}
    </button>
  )
}

export default function ResidentsTable({ residents }) {
  if (residents.length === 0) {
    return <p className="body-small text-center py-10">No residents found.</p>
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
            <div className="md:col-span-3 min-w-0">
              <Link
                href={`/residents/${r.id}`}
                onClick={(e) => e.stopPropagation()}
                className="font-heading font-semibold text-indigo-600 hover:underline truncate block text-base"
              >
                {r['Resident Name'] || 'Unnamed'}
              </Link>
              <p className="meta-mono truncate mt-1">
                {r['PRN/Mobile  Number'] || '—'}
              </p>
            </div>

            <div className="md:col-span-1 table-cell">
              <span className="md:hidden label">Room: </span>
              {r.Room ?? '—'}
            </div>

            <div className="md:col-span-2 table-cell truncate">
              <span className="md:hidden label">Course: </span>
              {r['Course'] || '—'}
            </div>

            <div className="md:col-span-2 money text-gray-700">
              <span className="md:hidden label">Total: </span>
              {formatINR(r['Total Amount'])}
            </div>

            <div className={`md:col-span-2 money ${due > 0 ? 'text-red-600' : 'text-green-600'}`}>
              <span className="md:hidden label">Due: </span>
              {formatINR(due)}
            </div>

            <div className="md:col-span-1">
              <StatusBadge due={due} />
            </div>

            <div className="md:col-span-1 flex gap-3 md:justify-end">
              <Link
                href={`/residents/${r.id}/edit`}
                onClick={(e) => e.stopPropagation()}
                className="btn-text text-blue-600 hover:underline text-xs"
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