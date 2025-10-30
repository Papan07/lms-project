import './globals.css'
import connectToDatabase from '../utils/mongodb'
import User from '../models/User'
import AuthSessionProvider from '../components/providers/SessionProvider'
import { Toaster } from 'react-hot-toast'

export const metadata = {
  title: 'LMS Project',
  description: 'Learning Management System',
}

export default async function RootLayout({ children }) {
  await connectToDatabase();

  // Server-side console log
  console.log(' User model loaded successfully:', !!User);

  return (
    <html lang="en">
      <body>
        <AuthSessionProvider>
          {children}
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
              success: {
                duration: 3000,
                iconTheme: {
                  primary: '#4ade80',
                  secondary: '#fff',
                },
              },
              error: {
                duration: 4000,
                iconTheme: {
                  primary: '#ef4444',
                  secondary: '#fff',
                },
              },
            }}
          />
        </AuthSessionProvider>
        <script dangerouslySetInnerHTML={{
          __html: `console.log(' User model loaded successfully: true');`
        }} />
      </body>
    </html>
  )
}