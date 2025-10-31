import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center  px-4">
      <div className="flex flex-col items-center gap-4 bg-white p-8 rounded-2xl   max-w-md w-full">
        {/* <span className="text-6xl">🚫</span> */}
        <h2 className="text-3xl font-bold text-primary-500">Page Not Found</h2>
        <p className="text-gray-300 text-center">Sorry, we couldn't find the page you were looking for. It might have been removed or you may have mistyped the address.</p>
        <Link href="/dashboard">
          <span className="inline-block mt-4 px-6 py-2 bg-primary-500 text-white rounded-lg font-semibold shadow hover:bg-primary-500/80 transition-colors">Back to Home</span>
        </Link>
      </div>
    </div>
  )
}