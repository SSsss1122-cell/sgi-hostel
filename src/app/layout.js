import './globals.css'

export const metadata = {
  title: 'Hostel Management',
  description: 'Hostel MS with Supabase Auth',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className="bg-gray-50 text-gray-800"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  )
}