import DashboardLayout from '../../components/layout/DashboardLayout'
import DashboardStats from '../../components/sections/DashboardStats'
import CourseCard from '../../components/sections/CourseCard'

export default function Dashboard() {
  const courses = [
    { id: 1, title: 'JavaScript Fundamentals', description: 'Learn the basics of JavaScript', progress: 75 },
    { id: 2, title: 'React Development', description: 'Build modern web applications', progress: 45 },
    { id: 3, title: 'Node.js Backend', description: 'Server-side development with Node.js', progress: 20 }
  ]

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-8">Student Dashboard</h1>
      <DashboardStats />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map(course => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </DashboardLayout>
  )
}