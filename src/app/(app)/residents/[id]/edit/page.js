

import { createClient } from '@/lib/supabase-server'
import { notFound } from 'next/navigation'
import ResidentForm from '@/components/resident/ResidentForm'
import { updateResident } from '@/actions/residents'
import Link from 'next/link'

export default async function EditResidentPage({ params }) {
  const { id } = await params
  const supabase = await createClient()
  const { data: r } = await supabase
    .from('Hostel new')
    .select('*')
    .eq('id', id)
    .single()

  if (!r) notFound()

  const action = updateResident.bind(null, r.id)

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Edit Resident</h1>
        <Link href={`/residents/${r.id}`} className="text-sm text-gray-600 hover:underline">
          ← Back
        </Link>
      </div>
      <ResidentForm
        action={action}
        initialData={{
          resident_name: r['Resident Name'],
          prn_mobile: r['PRN/Mobile  Number'],
          course: r.Course,
          batch: r.Batch,
          room: r.Room,
          sharing: r.Sharing,
          total_amount: r['Total Amount'],
          due_amount: r['Due amount'],
          fees_due_date: r['Fees Due Date(DD-MM-YY)'],
          admission_date: r['Admission Date'],
          fees_paid_date: r['Fees Paid Date'],
          upcoming_fee_structure: r['Upcomming Fee Structure'],
        }}
      />
    </div>
  )
}