import ResidentForm from '@/components/resident/ResidentForm'
import { createResident } from '@/actions/residents'
import Link from 'next/link'

export default function NewResidentPage() {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Add Resident</h1>
        <Link href="/residents" className="text-sm text-gray-600 hover:underline">
          ← Back
        </Link>
      </div>
      <ResidentForm action={createResident} />
    </div>
  )
}