'use client'

import { useState, useMemo, useTransition } from 'react'
import Link from 'next/link'
import { deleteResident } from '@/actions/residents'

const formatINR = (n) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(n || 0)

function StatusBadge({ due }) {
  if (!due)
    return <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-700">Paid</span>
  return <span className="px-2 py-1 rounded-full text-xs bg-red-100 text-red-700">Due</span>
}

function DeleteButton({ id }) {
  const [pending, start] = useTransition()
  const handle = () => {
    if (!confirm('Delete this resident?')) return
    start(() => deleteResident(id))
  }
  return (
    <button onClick={handle} disabled={pending} className="text-red-600 hover:underline text-xs">
      {pending ? '…' : 'Delete'}
    </button>
  )
}

export default function ResidentsTable({ residents }) {
  const [q, setQ] = useState('')
  const [sortKey, setSortKey] = useState('id')
  const [asc, setAsc] = useState(false)

  const filtered = useMemo(() => {
    let list = residents.filter(
      (r) =>
        !q ||
        r['Resident Name']?.toLowerCase().includes(q.toLowerCase()) ||
        r['PRN/Mobile  Number']?.includes(q)
    )
    return [...list].sort((a, b) => {
      const av = a[sortKey] ?? ''
      const bv = b[sortKey] ?? ''
      return asc ? (av > bv ? 1 : -1) : av < bv ? 1 : -1
    })
  }, [residents, q, sortKey, asc])

  const th = (key, label) => (
    <th
      onClick={() => {
        setSortKey(key)
        setAsc(sortKey === key ? !asc : true)
      }}
      className="px-3 py-3 text-left text-xs font-semibold text-gray-600 cursor-pointer select-none"
    >
      {label} {sortKey === key && (asc ? '▲' : '▼')}
    </th>
  )

  return (
    <div>
      <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="🔍 Search name or PRN…"
          className="border rounded-lg px-4 py-2 w-full sm:w-80"
        />
        <Link
          href="/residents/new"
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm"
        >
          ➕ Add Resident
        </Link>
      </div>

      <div className="overflow-x-auto bg-white rounded-xl shadow-sm border">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              {th('Resident Name', 'Name')}
              {th('PRN/Mobile  Number', 'PRN / Mobile')}
              {th('Room', 'Room')}
              {th('Total Amount', 'Total')}
              {th('Due amount', 'Due')}
              <th className="px-3 py-3 text-xs text-gray-600">Status</th>
              <th className="px-3 py-3 text-xs text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {filtered.map((r) => (
              <tr key={r.id} className="hover:bg-gray-50">
                <td className="px-3 py-3 font-medium">
                  <Link href={`/residents/${r.id}`} className="text-indigo-600 hover:underline">
                    {r['Resident Name']}
                  </Link>
                </td>
                <td className="px-3 py-3">{r['PRN/Mobile  Number']}</td>
                <td className="px-3 py-3">{r.Room}</td>
                <td className="px-3 py-3">{formatINR(r['Total Amount'])}</td>
                <td
                  className={`px-3 py-3 font-semibold ${
                    r['Due amount'] > 0 ? 'text-red-600' : 'text-green-600'
                  }`}
                >
                  {formatINR(r['Due amount'])}
                </td>
                <td className="px-3 py-3">
                  <StatusBadge due={r['Due amount']} />
                </td>
                <td className="px-3 py-3">
                  <div className="flex gap-2">
                    <Link href={`/residents/${r.id}/edit`} className="text-blue-600 hover:underline text-xs">
                      Edit
                    </Link>
                    <DeleteButton id={r.id} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <p className="text-center py-10 text-gray-400">No residents found.</p>
        )}
      </div>
      <p className="mt-2 text-xs text-gray-500">
        Showing {filtered.length} of {residents.length}
      </p>
    </div>
  )
}