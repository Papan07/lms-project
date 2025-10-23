import Hero from '../components/sections/Hero'
import { CourseCard } from '../components'

export default function Home() {
  const featuredCourses = [
    { id: 1, title: 'React Fundamentals', description: 'Learn the basics of React', progress: 0 },
    { id: 2, title: 'Next.js Mastery', description: 'Master Next.js framework', progress: 0 },
    { id: 3, title: 'JavaScript Advanced', description: 'Advanced JavaScript concepts', progress: 0 }
  ]

  return (
    <div>
      <Hero />
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Featured Courses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCourses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}