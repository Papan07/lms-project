import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 fixed w-full top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold">
          LMS Project
        </Link>
        <div className="space-x-4">
          <Link href="/dashboard" className="hover:text-blue-200">
            Dashboard
          </Link>
          <Link href="/login" className="hover:text-blue-200">
            Login
          </Link>
        </div>
      </div>
    </nav>
  )
}