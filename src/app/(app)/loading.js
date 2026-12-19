export default function Loading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-9 w-48 bg-gray-200/80 rounded-lg" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-32 bg-gray-200/80 rounded-2xl" />
        ))}
      </div>
      <div className="h-24 bg-gray-200/80 rounded-2xl" />
      <div className="h-72 bg-gray-200/80 rounded-2xl" />
    </div>
  )
}