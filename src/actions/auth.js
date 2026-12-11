'use server'

import { createClient } from '@/lib/supabase-server'
import { redirect } from 'next/navigation'

export async function loginAction(prevState, formData) {
  const mobile = formData.get('mobile')?.trim().replace(/\D/g, '').slice(-10)
  const password = formData.get('password')

  if (!mobile || !password) {
    return { error: 'Please enter mobile number and password' }
  }

  if (!/^[6-9]\d{9}$/.test(mobile)) {
    return { error: 'Enter a valid 10-digit mobile number' }
  }

  const supabase = await createClient()

  const { data: admin, error: lookupError } = await supabase
    .from('admins')
    .select('email, user_id')
    .eq('mobile_number', mobile)
    .single()

  if (lookupError || !admin?.email) {
    return { error: 'Invalid mobile number or password' }
  }

  const { error: authError } = await supabase.auth.signInWithPassword({
    email: admin.email,
    password,
  })

  if (authError) {
    return { error: 'Invalid mobile number or password' }
  }

  redirect('/')
}

// ⚠️ THIS WAS MISSING — ADD IT
export async function logoutAction() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/login')
}