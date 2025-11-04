"use client"

import "./globals.css"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ReactNode, useState } from "react"

export default function RootLayout({ children }: { children: ReactNode }) {
  // ✅ useState ensures QueryClient is not recreated on every render
  const [qc] = useState(() => new QueryClient())

  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <QueryClientProvider client={qc}>{children}</QueryClientProvider>
      </body>
    </html>
  )
}
