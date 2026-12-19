import { createClient } from '@/lib/supabase-server'
import { updateResident } from '@/actions/residents'
import ResidentForm from '@/components/resident/ResidentForm'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import LiquidGlass from '../../../../../components/global/LiquidGlass'

export default async function EditResidentPage({ params }) {
  const { id } = await params
  const supabase = await createClient()

  const { data: resident, error } = await supabase
    .from('Hostel new')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !resident) notFound()

  const initialData = {
    resident_name: resident['Resident Name'] ?? '',
    prn_mobile: resident['PRN/Mobile  Number'] ?? '',
    course: resident['Course'] ?? '',
    batch: resident['Batch'] ?? '',
    room: resident['Room'] ?? '',
    sharing: resident['Sharing'] ?? '',
    total_amount: resident['Total Amount'] ?? '',
    due_amount: resident['Due amount'] ?? '',
    fees_due_date: resident['Fees Due Date(DD-MM-YY)'] ?? '',
    admission_date: resident['Admission Date'] ?? '',
    fees_paid_date: resident['Fees Paid Date'] ?? '',
    upcoming_fee_structure: resident['Upcomming Fee Structure'] ?? '',
  }

  const updateAction = updateResident.bind(null, id)

  return (
    <div className="space-y-6">
      {/* Glass Header — buttons NOT inside nested LiquidGlass */}
      <LiquidGlass className="p-4" radius="18px">
        <div className="relative z-20 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Edit Resident</h1>
            <p className="text-xs text-gray-600 mt-0.5">
              Updating details for{' '}
              <span className="font-semibold text-gray-800">
                {resident['Resident Name']}
              </span>
            </p>
          </div>

          <div className="flex gap-2 items-center">
            <Link
              href="/residents"
              className="text-sm text-gray-700 hover:text-indigo-700 px-3.5 py-2 rounded-xl bg-white/80 border border-gray-200 hover:bg-white font-medium transition-colors shadow-sm"
            >
              ← Back to List
            </Link>
            <Link
              href={`/residents/${resident.id}`}
              className="text-sm text-indigo-700 hover:text-indigo-900 px-3.5 py-2 rounded-xl bg-white/80 border border-gray-200 hover:bg-white font-medium transition-colors shadow-sm"
            >
              View Details
            </Link>
          </div>
        </div>
      </LiquidGlass>

      {/* Form inside glass — inner content has relative z-10 */}
      <LiquidGlass className="p-2" radius="22px">
        <div className="relative z-10 bg-white/80 rounded-2xl p-6">
          <ResidentForm action={updateAction} initialData={initialData} />
        </div>
      </LiquidGlass>
    </div>
  )
}