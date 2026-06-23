export default function Button({ children, onClick, type = 'button', className = '' }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`px-6 py-2.5 bg-white text-black font-semibold border border-white hover:bg-transparent hover:text-white transition-all duration-300 tracking-wide text-xs uppercase ${className}`}
    >
      {children}
    </button>
  )
}
