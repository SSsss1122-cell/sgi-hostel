export default function Loading() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="h-9 w-40 bg-gray-200/80 rounded-lg" />
      <div className="h-14 bg-gray-200/80 rounded-2xl" />
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="h-20 bg-gray-200/80 rounded-2xl" />
      ))}
    </div>
  )
}