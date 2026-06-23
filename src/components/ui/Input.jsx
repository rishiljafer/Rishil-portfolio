export default function Input({ type = 'text', placeholder, value, onChange, name, required = false, className = '' }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      name={name}
      required={required}
      className={`w-full px-4 py-3 bg-neutral-950/40 border border-neutral-850 focus:border-white hover:border-neutral-700 focus:outline-none text-white transition-all duration-300 placeholder:text-neutral-500 text-sm ${className}`}
    />
  )
}
