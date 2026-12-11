import { createClient } from '@/lib/supabase-server'
import ResidentsTable from '@/components/ResidentsTable'

export default async function ResidentsPage() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('Hostel new')
    .select('*')
    .order('id', { ascending: false })

  if (error) return <div className="text-red-600">Error: {error.message}</div>

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Residents</h1>
      <ResidentsTable residents={data || []} />
    </div>
  )
}