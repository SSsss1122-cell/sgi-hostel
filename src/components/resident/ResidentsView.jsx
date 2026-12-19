'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import ResidentsTable from '@/components/resident/ResidentsTable'
import ResidentsGrid from '@/components/resident/ResidentsGrid'

export default function ResidentsView({ residents }) {
  const [view, setView] = useState('table')
  const [q, setQ] = useState('')
  const [status, setStatus] = useState('all')   // all | paid | due
  const [room, setRoom] = useState('all')
  const [course, setCourse] = useState('all')

  // Build unique filter options from data
  const rooms = useMemo(
    () =>
      [...new Set(residents.map((r) => r['Room']).filter((v) => v != null))]
        .sort((a, b) => a - b),
    [residents]
  )
  const courses = useMemo(
    () =>
      [...new Set(residents.map((r) => r['Course']).filter(Boolean))].sort(),
    [residents]
  )

  const filtered = useMemo(() => {
    const s = q.toLowerCase()
    return residents.filter((r) => {
      const matchQ =
        !q ||
        r['Resident Name']?.toLowerCase().includes(s) ||
        r['PRN/Mobile  Number']?.includes(q)
      const due = r['Due amount'] || 0
      const matchStatus =
        status === 'all' ||
        (status === 'paid' && due === 0) ||
        (status === 'due' && due > 0)
      const matchRoom = room === 'all' || String(r['Room']) === String(room)
      const matchCourse = course === 'all' || r['Course'] === course
      return matchQ && matchStatus && matchRoom && matchCourse
    })
  }, [residents, q, status, room, course])

  const clearFilters = () => {
    setQ('')
    setStatus('all')
    setRoom('all')
    setCourse('all')
  }
  const hasFilters = q || status !== 'all' || room !== 'all' || course !== 'all'

  return (
    <div>
      {/* Toolbar: search + filters on the left, view toggle + Add on the right.
          flex-wrap keeps everything visible on small screens. */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 mb-4">
        {/* Left: search + filters */}
        <div className="flex flex-wrap items-center gap-2">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="🔍 Search name or PRN…"
            className="border rounded-lg px-4 py-2 w-full sm:w-64"
          />
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border rounded-lg px-3 py-2 text-sm bg-white"
          >
            <option value="all">All status</option>
            <option value="paid">Paid</option>
            <option value="due">Due</option>
          </select>
          <select
            value={room}
            onChange={(e) => setRoom(e.target.value)}
            className="border rounded-lg px-3 py-2 text-sm bg-white"
          >
            <option value="all">All rooms</option>
            {rooms.map((rm) => (
              <option key={rm} value={rm}>
                Room {rm}
              </option>
            ))}
          </select>
          <select
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            className="border rounded-lg px-3 py-2 text-sm bg-white"
          >
            <option value="all">All courses</option>
            {courses.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {hasFilters && (
            <button
              onClick={clearFilters}
              className="text-sm text-indigo-600 hover:underline px-2"
            >
              Clear
            </button>
          )}
        </div>

        {/* Right: view toggle + Add button — never hidden */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="inline-flex rounded-xl border border-gray-200 bg-white p-1">
            <button
              onClick={() => setView('table')}
              className={`px-3 py-1.5 text-sm rounded-lg transition ${
                view === 'table'
                  ? 'bg-indigo-600 text-white'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              ▦ Table
            </button>
            <button
              onClick={() => setView('grid')}
              className={`px-3 py-1.5 text-sm rounded-lg transition ${
                view === 'grid'
                  ? 'bg-indigo-600 text-white'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              ⊞ Grid
            </button>
          </div>
          <Link
            href="/residents/new"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm whitespace-nowrap"
          >
            ➕ Add Resident
          </Link>
        </div>
      </div>

      {view === 'table' ? (
        <ResidentsTable residents={filtered} />
      ) : (
        <ResidentsGrid residents={filtered} />
      )}

      <p className="mt-2 text-xs text-gray-500">
        Showing {filtered.length} of {residents.length} resident
        {residents.length !== 1 ? 's' : ''}
      </p>
    </div>
  )
}