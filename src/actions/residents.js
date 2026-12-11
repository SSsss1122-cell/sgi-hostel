'use server'

import { createClient } from '@/lib/supabase-server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

async function requireAdmin() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')
  return supabase
}

function mapForm(formData) {
  return {
    'Resident Name': formData.get('resident_name'),
    'PRN/Mobile  Number': formData.get('prn_mobile'),
    Course: formData.get('course'),
    Batch: formData.get('batch'),
    Room: Number(formData.get('room')) || null,
    Sharing: Number(formData.get('sharing')) || null,
    'Total Amount': Number(formData.get('total_amount')) || 0,
    'Due amount': Number(formData.get('due_amount')) || 0,
    'Fees Due Date(DD-MM-YY)': formData.get('fees_due_date'),
    'Admission Date': formData.get('admission_date'),
    'Fees Paid Date': formData.get('fees_paid_date'),
    'Upcomming Fee Structure': formData.get('upcoming_fee_structure'),
  }
}

export async function createResident(prev, formData) {
  const supabase = await requireAdmin()
  const { error } = await supabase.from('Hostel new').insert(mapForm(formData))
  if (error) return { error: error.message }
  revalidatePath('/residents')
  redirect('/residents')
}

export async function updateResident(id, prev, formData) {
  const supabase = await requireAdmin()
  const { error } = await supabase.from('Hostel new').update(mapForm(formData)).eq('id', id)
  if (error) return { error: error.message }
  revalidatePath('/residents')
  redirect('/residents')
}

export async function deleteResident(id) {
  const supabase = await requireAdmin()
  await supabase.from('Hostel new').delete().eq('id', id)
  revalidatePath('/residents')
}