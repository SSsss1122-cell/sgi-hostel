'use client'

import { useActionState } from 'react'

const fields = [
  { name: 'resident_name', label: 'Resident Name', type: 'text', required: true },
  { name: 'prn_mobile', label: 'PRN / Mobile', type: 'text', required: true },
  { name: 'course', label: 'Course', type: 'text' },
  { name: 'batch', label: 'Batch', type: 'text' },
  { name: 'room', label: 'Room', type: 'number' },
  { name: 'sharing', label: 'Sharing', type: 'number' },
  { name: 'total_amount', label: 'Total Amount', type: 'number', required: true },
  { name: 'due_amount', label: 'Due Amount', type: 'number' },
  { name: 'fees_due_date', label: 'Fees Due Date (DD-MM-YY)', type: 'text' },
  { name: 'admission_date', label: 'Admission Date', type: 'text' },
  { name: 'fees_paid_date', label: 'Fees Paid Date', type: 'text' },
  { name: 'upcoming_fee_structure', label: 'Upcoming Fee Structure', type: 'text' },
]

export default function ResidentForm({ action, initialData = {} }) {
  const [state, formAction, pending] = useActionState(action, null)

  return (
    <form action={formAction} className="bg-white rounded-xl shadow-sm border p-6 max-w-2xl">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {fields.map((f) => (
          <div key={f.name}>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {f.label} {f.required && <span className="text-red-500">*</span>}
            </label>
            <input
              name={f.name}
              type={f.type}
              required={f.required}
              defaultValue={initialData[f.name] ?? ''}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>
        ))}
      </div>

      {state?.error && (
        <p className="mt-4 text-sm text-red-600 bg-red-50 px-3 py-2 rounded">{state.error}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="mt-6 bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
      >
        {pending ? 'Saving…' : 'Save'}
      </button>
    </form>
  )
}