'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import ResidentsTable from '@/components/resident/ResidentsTable'
import LiquidGlass from '../../components/global/LiquidGlass'

export default function ResidentsView({ residents }) {
  const [q, setQ] = useState('')
  const [status, setStatus] = useState('all')
  const [room, setRoom] = useState('all')
  const [course, setCourse] = useState('all')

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
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 mb-5">
        
        {/* Glass Filter Bar */}
        <LiquidGlass className="p-2.5 flex flex-wrap items-center gap-2 !rounded-2xl" radius="16px">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="🔍 Search name or PRN…"
            className="bg-white/70 border border-white/80 rounded-xl px-4 py-2 w-full sm:w-56 text-sm outline-none focus:ring-2 focus:ring-indigo-400/50 transition"
          />
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="bg-white/70 border border-white/80 rounded-xl px-3 py-2 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-indigo-400/50 transition"
          >
            <option value="all">All status</option>
            <option value="paid">Paid</option>
            <option value="due">Due</option>
          </select>
          <select
            value={room}
            onChange={(e) => setRoom(e.target.value)}
            className="bg-white/70 border border-white/80 rounded-xl px-3 py-2 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-indigo-400/50 transition"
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
            className="bg-white/70 border border-white/80 rounded-xl px-3 py-2 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-indigo-400/50 transition"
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
              className="text-sm font-medium text-indigo-600 hover:text-indigo-800 bg-white/60 hover:bg-white/90 border border-white/80 px-3 py-2 rounded-xl transition"
            >
              Clear
            </button>
          )}
        </LiquidGlass>

        {/* Glass Add Resident Button */}
        <div className="flex items-center gap-2 shrink-0">
          <LiquidGlass className="!rounded-xl" radius="12px">
            <Link
              href="/residents/new"
              className="flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-indigo-700 hover:text-indigo-900 transition-colors"
            >
              <span>➕</span>
              <span>Add Resident</span>
            </Link>
          </LiquidGlass>
        </div>
      </div>

      <ResidentsTable residents={filtered} />

      <p className="mt-3 text-xs text-gray-500">
        Showing {filtered.length} of {residents.length} resident
        {residents.length !== 1 ? 's' : ''}
      </p>
    </div>
  )
}