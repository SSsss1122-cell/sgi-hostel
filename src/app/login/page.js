'use client'

import { useActionState, useState } from 'react'
import { loginAction } from '@/actions/auth'
import LiquidGlass from '@/components/global/LiquidGlass'

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(loginAction, null)
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-white px-4">
      {/* Dotted grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
      />

      {/* Soft blurred spheres */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full bg-gray-200/80 blur-[80px]" />
        <div className="absolute top-1/4 -right-32 w-[520px] h-[520px] rounded-full bg-gray-300/70 blur-[90px]" />
        <div className="absolute -bottom-32 left-1/4 w-[440px] h-[440px] rounded-full bg-gray-200/80 blur-[80px]" />
        <div className="absolute top-10 left-1/2 w-[300px] h-[300px] rounded-full bg-white blur-[60px]" />
      </div>

      {/* Glass card */}
      <LiquidGlass className="relative w-full max-w-md p-8" radius="28px">
        <div className="relative z-10">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-white/90 border border-gray-200/80 rounded-2xl flex items-center justify-center shadow-sm">
              <svg className="w-8 h-8 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
          </div>

          {/* Heading */}
          <div className="text-center mb-8">
            <h1 className="page-title">Welcome Back</h1>
            <p className="body-small mt-2">Sign in to your hostel dashboard</p>
          </div>

          <form action={formAction} className="space-y-5">
            {/* Mobile */}
            <div>
              <label htmlFor="mobile" className="label block mb-2">
                Mobile Number
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10">
                  <span className="text-gray-500 font-medium text-sm">+91</span>
                  <span className="mx-2 text-gray-300">|</span>
                </div>
                <input
                  id="mobile"
                  name="mobile"
                  type="tel"
                  required
                  maxLength={10}
                  pattern="[6-9][0-9]{9}"
                  placeholder="9876543210"
                  autoComplete="tel"
                  className="body-text w-full pl-20 pr-4 py-3 bg-white/75 border border-white/90 rounded-xl text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-indigo-400/50 focus:border-transparent focus:bg-white transition"
                />
              </div>
            </div>

            {/* Password with proper working eye toggle */}
            <div>
              <label htmlFor="password" className="label block mb-2">
                Password
              </label>

              <div className="relative">
                {/* Left lock icon */}
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>

                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  className="body-text w-full pl-12 pr-12 py-3 bg-white/75 border border-white/90 rounded-xl text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-indigo-400/50 focus:border-transparent focus:bg-white transition"
                />

                {/* Right eye toggle button — z-20 so it is never blocked */}
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  title={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute inset-y-0 right-0 z-20 flex items-center justify-center px-4 text-gray-500 hover:text-gray-800 transition-colors cursor-pointer"
                >
                  {showPassword ? (
                    <svg className="w-5 h-5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 3l18 18M10.477 10.486a3 3 0 104.04 4.04M9.88 5.09A10.94 10.94 0 0112 5c5.5 0 9 4.5 10 7-.36 1-1.3 2.6-2.87 4M6.6 6.6C4.4 8 3 10.2 2 12c1 2.5 4.5 7 10 7 1.4 0 2.7-.3 3.9-.8" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                      <circle cx="12" cy="12" r="3" strokeWidth={1.8} />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Error */}
            {state?.error && (
              <div className="flex items-start gap-2 bg-red-50/80 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <span>{state.error}</span>
              </div>
            )}

            {/* Submit */}
            <LiquidGlass className="!rounded-xl" radius="12px">
              <button
                type="submit"
                disabled={pending}
                className="btn-text relative z-20 w-full px-4 py-3 text-indigo-700 hover:text-indigo-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors bg-transparent border-0"
              >
                {pending ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Signing in…
                  </span>
                ) : (
                  'Sign In'
                )}
              </button>
            </LiquidGlass>
          </form>

          <p className="body-small text-center mt-6 text-[11px] opacity-70">
            Protected by Supabase Auth · Powered by Next.js
          </p>
        </div>
      </LiquidGlass>
    </div>
  )
}