import Button from '../ui/Button'

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Learn Without Limits
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
          Access thousands of courses, track your progress, and achieve your learning goals with our comprehensive LMS platform.
        </p>
        <div className="space-x-4">
          <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
            Get Started
          </Button>
          <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-600">
            Learn More
          </Button>
        </div>
      </div>
    </section>
  )
}