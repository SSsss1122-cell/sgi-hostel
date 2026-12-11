'use server'

import { createClient } from '@/lib/supabase-server'
import { redirect } from 'next/navigation'

export async function loginAction(prevState, formData) {
  const mobile = formData.get('mobile')?.trim()
  const password = formData.get('password')

  console.log('🔍 [LOGIN] mobile:', mobile)
  console.log('🔍 [LOGIN] password length:', password?.length)

  if (!mobile || !password) {
    return { error: 'Please enter mobile number and password' }
  }

  const supabase = await createClient()

  // STEP 1: lookup
  const { data: admin, error: lookupError } = await supabase
    .from('admins')
    .select('email, user_id, admin_name, role')
    .eq('mobile_number', mobile)
    .single()

  console.log('🔍 [LOOKUP] admin:', admin)
  console.log('🔍 [LOOKUP] error:', lookupError)

  if (lookupError || !admin?.email) {
    return { error: 'Invalid mobile number or password' }
  }

  // STEP 2: sign in
  const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
    email: admin.email,
    password,
  })

  console.log('🔍 [AUTH] user:', authData?.user?.id)
  console.log('🔍 [AUTH] error:', authError)

  if (authError) {
    return { error: `Auth failed: ${authError.message}` }  // temp: show real error
  }

  redirect('/')
}