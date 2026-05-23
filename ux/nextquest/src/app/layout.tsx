import type { Metadata } from "next"
import { Inter } from "next/font/google"
import Script from "next/script"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import ScrollToTop from "@/components/ScrollToTop"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: {
    default: "NextQuest UG | Prozessautomatisierung für KMU in Stuttgart",
    template: "%s | NextQuest UG",
  },
  description:
    "NextQuest UG entwickelt mit AutoFlow praktische Automationslösungen für deutsche KMU: Power Automate, RPA, Live-OCR, SAP-GUI, Excel, E-Mail und Dashboards.",
  keywords: [
    "Prozessautomatisierung Stuttgart",
    "Automatisierung KMU",
    "Power Automate Dienstleister",
    "SAP GUI Automatisierung",
    "RPA Stuttgart",
    "Dokumentenverarbeitung OCR",
    "Workflow Automatisierung Mittelstand",
    "Microsoft Power Platform Beratung",
    "Excel Automatisierung Unternehmen",
    "DATEV Automatisierung",
  ],
  metadataBase: new URL("https://nextquest.de"),
  icons: { icon: "/favicon.svg" },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={inter.variable}>
      <head />
      <body className="flex min-h-screen flex-col antialiased">
        <Script
          id="schema-org"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "NextQuest UG",
              url: "https://nextquest.de",
              logo: "https://nextquest.de/logo.jpg",
              description:
                "Pragmatische Automatisierung für den deutschen Mittelstand. IT-Dienstleister für Prozessautomatisierung, Workflow-Automation, Live-OCR, RPA und Microsoft Power Platform.",
              address: { "@type": "PostalAddress", addressLocality: "Stuttgart", addressCountry: "DE" },
            }),
          }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  )
}
