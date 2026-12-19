import ResidentForm from '@/components/resident/ResidentForm'
import { createResident } from '@/actions/residents'
import Link from 'next/link'
import LiquidGlass from '../../../../components/global/LiquidGlass'

export default function NewResidentPage() {
  return (
    <div className="space-y-6">
      {/* Liquid Glass Header Bar */}
      <LiquidGlass className="p-4 flex justify-between items-center" radius="18px">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Add Resident</h1>
          <p className="text-xs text-gray-600 mt-0.5">Fill in the details to onboard a new student</p>
        </div>

        <LiquidGlass className="!rounded-xl" radius="10px">
          <Link
            href="/residents"
            className="flex items-center gap-1 px-3.5 py-1.5 text-sm font-medium text-gray-700 hover:text-indigo-700 transition-colors"
          >
            ← Back
          </Link>
        </LiquidGlass>
      </LiquidGlass>

      {/* Resident Form inside LiquidGlass */}
      <LiquidGlass className="p-2" radius="22px">
        <div className="bg-white/80 rounded-2xl p-6">
          <ResidentForm action={createResident} />
        </div>
      </LiquidGlass>
    </div>
  )
}