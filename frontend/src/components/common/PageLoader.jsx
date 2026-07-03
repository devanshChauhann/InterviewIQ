import Loader from './Loader'
import SkeletonCard from './SkeletonCard'

function PageLoader() {
  return (
    <main className="min-h-screen bg-[#0F172A] px-6 py-10 text-white lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex min-h-40 items-center justify-center rounded-lg border border-white/[0.06] bg-[#1E293B] backdrop-blur">
          <Loader label="Loading page" size="lg" />
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4" aria-hidden="true">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      </div>
    </main>
  )
}

export default PageLoader
