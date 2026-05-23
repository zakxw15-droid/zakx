"use client"

import { motion } from "framer-motion"
import Link from "next/link"

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy pb-20 pt-28 md:pb-28 md:pt-36">
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full opacity-20 blur-[120px]"
          style={{ background: "radial-gradient(circle, #1D4ED8, transparent)" }}
          animate={{ x: [0, 80, 0], y: [0, -60, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full opacity-15 blur-[120px]"
          style={{ background: "radial-gradient(circle, #38BDF8, transparent)" }}
          animate={{ x: [0, -80, 0], y: [0, 60, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-10 blur-[100px]"
          style={{ background: "radial-gradient(circle, #DC2626, transparent)" }}
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Subtle grid overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />

      <div className="container-site relative">
        <motion.div
          className="max-w-3xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <motion.span
            className="mb-5 inline-block rounded-full border border-deep-blue/20 bg-deep-blue/10 px-4 py-1 text-xs font-medium text-light-blue backdrop-blur-sm"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            Prozessautomatisierung für KMU
          </motion.span>
          <motion.h1
            className="mb-6 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Automatisierung für KMU, die mit{" "}
            <span className="text-gradient">echten Systemen</span> arbeiten – nicht mit Wunschdenken.
          </motion.h1>
          <motion.p
            className="mb-8 max-w-2xl text-base leading-relaxed text-gray-400 md:text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            NextQuest UG aus Stuttgart entwickelt mit AutoFlow praktische Automationslösungen für Rechnungen,
            Dokumente, Excel, E-Mail, SAP-GUI und Microsoft 365. Schnell eingeführt, verständlich erklärt und auf
            messbaren Nutzen ausgelegt.
          </motion.p>
          <motion.div
            className="flex flex-col gap-3 sm:flex-row"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <Link
              href="/kontakt"
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-lg bg-red-accent px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-red-accent/25 transition-all hover:shadow-xl hover:shadow-red-accent/30"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-red-accent to-red-light opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="relative">Kostenlose Erstberatung anfragen</span>
            </Link>
            <Link
              href="/use-cases"
              className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10 hover:border-white/30"
            >
              Use Cases ansehen
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
