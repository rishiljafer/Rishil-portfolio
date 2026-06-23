import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-6">
      <h1 className="text-8xl font-black text-neutral-800 tracking-tighter mb-2">404</h1>
      <h2 className="text-lg font-mono text-neutral-400 tracking-widest uppercase mb-8">Page Not Found</h2>
      <Link to="/" className="px-6 py-2.5 bg-white text-black font-semibold text-xs tracking-widest uppercase border border-white hover:bg-transparent hover:text-white transition-all duration-300">
        Go Back Home
      </Link>
    </div>
  )
}
