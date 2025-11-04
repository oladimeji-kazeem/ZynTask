import "./globals.css"
import ReactQueryProvider from "@/components/providers/ReactQueryProvider"

export const metadata = {
  title: "Task Tracker",
  description: "Task Tracker App using Next.js + Django + PostgreSQL",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <ReactQueryProvider>{children}</ReactQueryProvider>
      </body>
    </html>
  )
}
