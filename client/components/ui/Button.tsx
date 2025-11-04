export default function Button({ children, className = "", ...props }: any) {
  return (
    <button
      {...props}
      className={`bg-black text-white rounded px-4 py-2 hover:bg-gray-800 transition ${className}`}
    >
      {children}
    </button>
  )
}
