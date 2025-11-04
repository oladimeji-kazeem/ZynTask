export default function Card({ children, className = "" }: any) {
  return <div className={`bg-white shadow p-4 rounded ${className}`}>{children}</div>
}
