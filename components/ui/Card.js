export default function Card({ 
  children, 
  className = '', 
  padding = 'p-6',
  ...props 
}) {
  return (
    <div 
      className={`bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow ${padding} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}