"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import SectionHeader from "@/components/SectionHeader"
import ContactCTA from "@/components/ContactCTA"
import { useCases } from "@/data/useCases"
import { useTilt } from "@/hooks/useTilt"

function UseCaseDetailCard({ uc, index }: { uc: typeof useCases[0]; index: number }) {
  const [ref, tiltProps] = useTilt({ maxTilt: 3, scale: 1.003 })

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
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
          <uc.icon className="h-6 w-6" />
        </div>
        <h2 className="mb-4 text-xl font-bold text-text-dark group-hover:text-deep-blue transition-colors" style={{ transform: "translateZ(20px)" }}>
          {uc.title}
        </h2>
        <div className="mb-4 grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">Problem</h3>
            <p className="text-sm leading-relaxed text-text-dark">{uc.problem}</p>
          </div>
          <div>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">Lösung</h3>
            <p className="text-sm leading-relaxed text-text-dark">{uc.solution}</p>
          </div>
        </div>
        <div className="mb-4">
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">Typische Werkzeuge</h3>
          <div className="flex flex-wrap gap-2">
            {uc.tools.map((tool, j) => (
              <span
                key={j}
                className="rounded-md bg-light-bg px-2.5 py-1 text-xs font-medium text-muted"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted">Ergebnis</h3>
          <p className="text-sm font-medium text-gradient">{uc.result}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function UseCasesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy pb-16 pt-28 md:pt-36">
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full opacity-10 blur-[120px]"
            style={{ background: "radial-gradient(circle, #38BDF8, transparent)" }}
            animate={{ x: [0, -80, 0], y: [0, 60, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        <div className="container-site relative">
          <SectionHeader
            badge="Use Cases"
            title="Typische Automatisierungsprojekte"
            subtitle="Konkrete Beispiele aus der Praxis – ohne Werbeversprechen, mit realistischen Ergebnissen."
            light
          />
        </div>
      </section>
      <section className="section-padding bg-light-bg">
        <div className="container-site">
          <div className="mx-auto max-w-4xl space-y-8">
            {useCases.map((uc, i) => (
              <UseCaseDetailCard key={i} uc={uc} index={i} />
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
              Ihr Use Case besprechen
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </section>
      <ContactCTA />
    </>
  )
}
