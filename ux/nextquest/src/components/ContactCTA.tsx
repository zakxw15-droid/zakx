"use client"

import { motion } from "framer-motion"
import Link from "next/link"

export default function ContactCTA() {
  return (
    <section className="section-padding relative overflow-hidden bg-navy">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-40 -right-40 h-[400px] w-[400px] rounded-full opacity-10 blur-[100px]"
          style={{ background: "radial-gradient(circle, #DC2626, transparent)" }}
          animate={{ x: [0, -60, 0], y: [0, 40, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full opacity-10 blur-[100px]"
          style={{ background: "radial-gradient(circle, #38BDF8, transparent)" }}
          animate={{ x: [0, 60, 0], y: [0, -40, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      <div className="container-site relative text-center">
        <motion.h2
          className="mb-4 text-2xl font-bold text-white md:text-3xl lg:text-4xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Bereit für den ersten Schritt?
        </motion.h2>
        <motion.p
          className="mx-auto mb-8 max-w-xl text-base leading-relaxed text-gray-400"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          Vereinbaren Sie ein kostenloses Erstgespräch. Wir analysieren Ihren Prozess und zeigen Ihnen, was möglich ist
          – unverbindlich und ohne Druck.
        </motion.p>
        <motion.div
          className="flex flex-col items-center justify-center gap-3 sm:flex-row"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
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
            className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10"
          >
            Use Case besprechen
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
