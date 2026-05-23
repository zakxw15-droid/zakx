"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import SectionHeader from "@/components/SectionHeader"
import ContactCTA from "@/components/ContactCTA"
import { services } from "@/data/services"
import { useTilt } from "@/hooks/useTilt"

function ServiceDetailCard({ service, index }: { service: typeof services[0]; index: number }) {
  const [ref, tiltProps] = useTilt({ maxTilt: 4, scale: 1.005 })

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
    >
      <div
        ref={ref}
        {...tiltProps}
        className="group cursor-pointer rounded-xl border border-card-border bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-deep-blue/5 md:p-8"
        style={{ transformStyle: "preserve-3d", willChange: "transform" }}
      >
        <div
          className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-deep-blue to-light-blue p-3 text-white shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl"
          style={{ transform: "translateZ(30px)" }}
        >
          <service.icon className="h-6 w-6" />
        </div>
        <h2 className="mb-3 text-xl font-bold text-text-dark" style={{ transform: "translateZ(20px)" }}>
          {service.title}
        </h2>
        <p className="mb-4 text-base leading-relaxed text-muted" style={{ transform: "translateZ(10px)" }}>
          {service.description}
        </p>
        <ul className="space-y-2">
          {service.details.map((detail, j) => (
            <li key={j} className="flex items-start gap-2 text-sm text-text-dark">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-deep-blue" />
              {detail}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}

export default function LeistungenPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy pb-16 pt-28 md:pt-36">
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full opacity-10 blur-[120px]"
            style={{ background: "radial-gradient(circle, #1D4ED8, transparent)" }}
            animate={{ x: [0, 80, 0], y: [0, -60, 0] }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        <div className="container-site relative">
          <SectionHeader
            badge="Leistungen"
            title="Was wir für Sie tun können"
            subtitle="Von der ersten Analyse bis zum laufenden Betrieb – wir begleiten Sie auf dem Weg zur praktischen Automatisierung."
            light
          />
        </div>
      </section>
      <section className="section-padding bg-light-bg">
        <div className="container-site">
          <div className="mx-auto max-w-4xl space-y-8">
            {services.map((service, i) => (
              <ServiceDetailCard key={i} service={service} index={i} />
            ))}
          </div>
          <motion.div
            className="mt-10 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link
              href="/kontakt"
              className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-deep-blue to-light-blue px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-deep-blue/20 transition-all hover:shadow-xl hover:shadow-deep-blue/30"
            >
              Kostenlose Erstberatung anfragen
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </section>
      <ContactCTA />
    </>
  )
}
