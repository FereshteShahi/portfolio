import type React from "react"
import type { Metadata } from "next"
import { JetBrains_Mono, PT_Sans, PT_Serif } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const sans = PT_Sans({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-sans" })
const serif = PT_Serif({ subsets: ["latin"], weight: ["700"], variable: "--font-serif" })
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" })

export const metadata: Metadata = {
  title: "Fereshte Shahi | Full-Stack-Entwicklerin",
  description: "Portfolio von Fereshte Shahi, Full-Stack-Entwicklerin in München",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de" className="motion-safe:scroll-smooth" suppressHydrationWarning>
      <body className={`${sans.variable} ${serif.variable} ${mono.variable} font-sans`}>
        <ThemeProvider attribute="class" forcedTheme="light" enableSystem={false} disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
