'use client'

import { useState, useTransition } from 'react'
import Link from 'next/link'
import { deleteResident } from '@/actions/residents'
import AnimatedList from './AnimatedList'
import LiquidGlass from '../global/LiquidGlass'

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

export default function ResidentsTable({ residents }) {
  const [pending, start] = useTransition()
  const [deleteTarget, setDeleteTarget] = useState(null)

  const confirmDelete = () => {
    if (!deleteTarget) return
    const id = deleteTarget.id
    setDeleteTarget(null)
    start(() => deleteResident(id))
  }

  if (residents.length === 0) {
    return <p className="body-small text-center py-10">No residents found.</p>
  }

  return (
    <>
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
                  className="font-heading font-semibold text-indigo-600 hover:underline truncate block text-base"
                >
                  {r['Resident Name'] || 'Unnamed'}
                </Link>
                <p className="meta-mono truncate mt-1">
                  {r['PRN/Mobile  Number'] || '—'}
                </p>
              </div>

              {/* Room */}
              <div className="md:col-span-1 table-cell">
                <span className="md:hidden label">Room: </span>
                {r.Room ?? '—'}
              </div>

              {/* Course */}
              <div className="md:col-span-2 table-cell truncate">
                <span className="md:hidden label">Course: </span>
                {r['Course'] || '—'}
              </div>

              {/* Total */}
              <div className="md:col-span-2 money text-gray-700">
                <span className="md:hidden label">Total: </span>
                {formatINR(r['Total Amount'])}
              </div>

              {/* Due */}
              <div className={`md:col-span-2 money ${due > 0 ? 'text-red-600' : 'text-green-600'}`}>
                <span className="md:hidden label">Due: </span>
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
                  className="btn-text text-blue-600 hover:underline text-xs"
                >
                  Edit
                </Link>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setDeleteTarget(r)
                  }}
                  disabled={pending}
                  className="btn-text text-red-600 hover:underline text-xs disabled:opacity-50"
                >
                  Delete
                </button>
              </div>
            </div>
          )
        }}
      />

      {/* Liquid Glass Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]"
          onClick={() => setDeleteTarget(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm animate-[popIn_0.25s_cubic-bezier(0.34,1.56,0.64,1)]"
          >
            <LiquidGlass className="p-6" radius="22px">
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-11 h-11 rounded-2xl bg-red-50 border border-red-200 flex items-center justify-center text-xl shadow-sm">
                    ⚠️
                  </div>
                  <div>
                    <h3 className="section-title">Delete Resident?</h3>
                    <p className="body-small mt-0.5">This action cannot be undone</p>
                  </div>
                </div>

                <p className="body-text text-sm mt-2">
                  You are about to permanently delete{' '}
                  <span className="font-heading font-semibold text-gray-900">
                    {deleteTarget['Resident Name'] || 'this resident'}
                  </span>
                  .
                </p>

                <div className="flex justify-end gap-2 mt-6">
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(null)}
                    className="btn-text px-4 py-2 rounded-xl bg-white/80 border border-gray-200 text-gray-700 hover:bg-white transition-colors shadow-sm"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={confirmDelete}
                    disabled={pending}
                    className="btn-text px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white transition-colors shadow-sm disabled:opacity-50"
                  >
                    {pending ? 'Deleting…' : 'Delete'}
                  </button>
                </div>
              </div>
            </LiquidGlass>
          </div>
        </div>
      )}
    </>
  )
}