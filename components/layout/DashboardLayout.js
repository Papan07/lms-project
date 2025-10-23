import Navbar from './Navbar'

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="pt-16 flex">
        <aside className="w-64 bg-white shadow-sm h-screen sticky top-16 hidden md:block">
          <nav className="p-4">
            <ul className="space-y-2">
              <li><a href="/dashboard" className="block p-2 rounded hover:bg-gray-100">Overview</a></li>
              <li><a href="/dashboard/courses" className="block p-2 rounded hover:bg-gray-100">My Courses</a></li>
              <li><a href="/dashboard/progress" className="block p-2 rounded hover:bg-gray-100">Progress</a></li>
              <li><a href="/dashboard/settings" className="block p-2 rounded hover:bg-gray-100">Settings</a></li>
            </ul>
          </nav>
        </aside>
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  )
} 