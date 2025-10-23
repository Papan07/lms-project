import Card from '../ui/Card'

export default function DashboardStats() {
  const stats = [
    { title: 'Enrolled Courses', value: '12', icon: '📚' },
    { title: 'Completed', value: '8', icon: '✅' },
    { title: 'In Progress', value: '4', icon: '⏳' },
    { title: 'Certificates', value: '6', icon: '🏆' }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <Card key={index} className="text-center">
          <div className="text-3xl mb-2">{stat.icon}</div>
          <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
          <p className="text-gray-600">{stat.title}</p>
        </Card>
      ))}
    </div>
  )
}