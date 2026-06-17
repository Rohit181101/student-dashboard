export default function Loading() {
  return (
    <main className="min-h-screen bg-black text-white p-6 lg:p-8">
      <div className="flex gap-6">

        {/* Sidebar skeleton */}
        <div className="hidden lg:flex w-64 flex-col gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-14 rounded-2xl bg-zinc-800 animate-pulse"
            />
          ))}
        </div>

        {/* Main grid skeleton */}
        <div className="flex-1 grid gap-6 md:grid-cols-2 xl:grid-cols-3">

          {/* Hero skeleton */}
          <div className="md:col-span-2 h-48 rounded-3xl bg-zinc-800 animate-pulse" />

          {/* Course skeletons */}
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-40 rounded-3xl bg-zinc-800 animate-pulse"
            />
          ))}

          {/* Activity skeleton */}
          <div className="md:col-span-2 h-56 rounded-3xl bg-zinc-800 animate-pulse" />

        </div>
      </div>
    </main>
  );
}