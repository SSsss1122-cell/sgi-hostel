'use client'

import { useActionState, useEffect, useState } from 'react'
import LiquidGlass from '../global/LiquidGlass'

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
  const [showSaving, setShowSaving] = useState(false)

  // Show glass modal while server action is pending
  useEffect(() => {
    if (pending) setShowSaving(true)
    else {
      // Keep the modal up briefly so the animation feels smooth on success
      const t = setTimeout(() => setShowSaving(false), 350)
      return () => clearTimeout(t)
    }
  }, [pending])

  return (
    <>
      <form action={formAction} className="max-w-2xl w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {fields.map((f) => (
            <div key={f.name}>
              <label className="label block mb-1">
                {f.label} {f.required && <span className="text-red-500">*</span>}
              </label>
              <input
                name={f.name}
                type={f.type}
                required={f.required}
                defaultValue={initialData[f.name] ?? ''}
                className="body-text w-full border border-white/90 bg-white/75 rounded-xl px-3.5 py-2.5 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-indigo-400/50 focus:outline-none transition"
              />
            </div>
          ))}
        </div>

        {state?.error && (
          <p className="mt-4 text-sm text-red-600 bg-red-50/80 border border-red-200 px-3 py-2 rounded-xl">
            {state.error}
          </p>
        )}

        {/* Glass Save Button */}
        <LiquidGlass className="!rounded-xl mt-6 inline-block" radius="12px">
          <button
            type="submit"
            disabled={pending}
            className="btn-text relative z-20 px-6 py-2.5 text-indigo-700 hover:text-indigo-900 disabled:opacity-50 transition-colors bg-transparent border-0"
          >
            {pending ? 'Saving…' : 'Save'}
          </button>
        </LiquidGlass>
      </form>

      {/* Liquid Glass Saving Modal */}
      {showSaving && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]">
          <div className="w-full max-w-xs animate-[popIn_0.25s_cubic-bezier(0.34,1.56,0.64,1)]">
            <LiquidGlass className="p-6" radius="22px">
              <div className="relative z-10 flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-200 flex items-center justify-center shadow-sm">
                  <svg
                    className="w-6 h-6 text-indigo-600 animate-spin"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                </div>
                <h3 className="section-title">
                  {pending ? 'Saving Resident…' : 'Saved!'}
                </h3>
                <p className="body-small">
                  {pending
                    ? 'Please wait while we update the details.'
                    : 'Redirecting…'}
                </p>
              </div>
            </LiquidGlass>
          </div>
        </div>
      )}
    </>
  )
}