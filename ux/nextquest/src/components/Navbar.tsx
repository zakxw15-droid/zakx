"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
import { navLinks } from "@/data/navigation"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? "glass shadow-sm border-b border-card-border/50"
            : "bg-transparent"
        }`}
      >
        <div className="container-site flex items-center justify-between py-3 md:py-4">
          <Link href="/" className="flex items-center gap-2 group">
            <img src="/logo.jpg" alt="NextQuest UG" className="h-10 w-auto" />
            <span className="text-lg font-bold tracking-tight transition-colors group-hover:text-light-blue"
              style={{ color: scrolled ? "#0B1220" : "white" }}>
              Next<span className="text-light-blue">Quest</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium transition-colors hover:text-light-blue"
                style={{ color: scrolled ? "#64748B" : "rgba(255,255,255,0.7)" }}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/kontakt"
              className="rounded-lg bg-red-accent px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-red-accent/20 transition-all hover:bg-red-accent-light hover:shadow-xl hover:shadow-red-accent/30"
            >
              Kostenlose Erstberatung
            </Link>
          </nav>

          <button
            className={`relative z-50 md:hidden ${scrolled ? "text-text-dark" : "text-white"}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menü öffnen"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-card-border/50 glass"
          >
            <nav className="container-site flex flex-col gap-2 py-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-4 py-3 text-sm font-medium text-muted transition-colors hover:bg-light-bg hover:text-deep-blue"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/kontakt"
                onClick={() => setMobileOpen(false)}
                className="mt-2 rounded-lg bg-red-accent px-5 py-3 text-center text-sm font-semibold text-white"
              >
                Kostenlose Erstberatung
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
