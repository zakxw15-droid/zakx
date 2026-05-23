"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Check, ArrowRight } from "lucide-react"
import SectionHeader from "@/components/SectionHeader"
import ContactCTA from "@/components/ContactCTA"
import { packages } from "@/data/packages"
import { useTilt } from "@/hooks/useTilt"

function PackageDetailCard({ pkg, index }: { pkg: typeof packages[0]; index: number }) {
  const [ref, tiltProps] = useTilt({ maxTilt: 5, scale: 1.01 })

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.5 }}
    >
      <div
        ref={ref}
        {...tiltProps}
        className={`group relative flex flex-col rounded-xl border bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-xl ${
          pkg.featured
            ? "border-deep-blue/30 ring-1 ring-deep-blue/10 hover:shadow-deep-blue/10"
            : "border-card-border hover:shadow-deep-blue/5"
        }`}
        style={{ transformStyle: "preserve-3d", willChange: "transform" }}
      >
        {pkg.featured && (
          <span className="absolute -top-3 left-6 rounded-full bg-gradient-to-r from-deep-blue to-light-blue px-3 py-0.5 text-xs font-medium text-white shadow-lg">
            Empfohlen
          </span>
        )}
        <h1 className="mb-1 text-xl font-bold text-text-dark" style={{ transform: "translateZ(25px)" }}>
          {pkg.name}
        </h1>
        <p className="mb-3 text-sm text-muted" style={{ transform: "translateZ(20px)" }}>
          {pkg.subtitle}
        </p>
        <p className="mb-4 text-sm leading-relaxed text-muted" style={{ transform: "translateZ(15px)" }}>
          {pkg.description}
        </p>
        <div className="mb-4" style={{ transform: "translateZ(20px)" }}>
          <div className="text-lg font-bold text-gradient">{pkg.price}</div>
          {pkg.supportPrice && <div className="text-sm text-muted">{pkg.supportPrice}</div>}
        </div>
        <div className="mb-4" style={{ transform: "translateZ(10px)" }}>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
            Typische Use Cases
          </p>
          <ul className="space-y-1">
            {pkg.useCases.map((uc, j) => (
              <li key={j} className="flex items-start gap-2 text-xs text-muted">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted" />
                {uc}
              </li>
            ))}
          </ul>
        </div>
        <ul className="mb-6 space-y-2" style={{ transform: "translateZ(10px)" }}>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">Enthalten</p>
          {pkg.features.map((feat, j) => (
            <li key={j} className="flex items-start gap-2 text-sm text-text-dark">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-deep-blue" />
              {feat}
            </li>
          ))}
        </ul>
        <Link
          href="/kontakt"
          className={`mt-auto flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all ${
            pkg.featured
              ? "bg-gradient-to-r from-deep-blue to-light-blue text-white shadow-lg shadow-deep-blue/20 hover:shadow-xl hover:shadow-deep-blue/30"
              : "border border-deep-blue text-deep-blue hover:bg-deep-blue/5"
          }`}
          style={{ transform: "translateZ(30px)" }}
        >
          {pkg.cta}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </motion.div>
  )
}

export default function PreisePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy pb-16 pt-28 md:pt-36">
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full opacity-10 blur-[120px]"
            style={{ background: "radial-gradient(circle, #DC2626, transparent)" }}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        <div className="container-site relative">
          <SectionHeader
            badge="Pakete & Preise"
            title="AutoFlow im Überblick"
            subtitle="Alle Preise sind Richtwerte. Das konkrete Angebot hängt vom Prozess, Systemumfeld und Sicherheitsanforderungen ab."
            light
          />
        </div>
      </section>
      <section className="section-padding bg-light-bg">
        <div className="container-site">
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            {packages.map((pkg, i) => (
              <PackageDetailCard key={i} pkg={pkg} index={i} />
            ))}
          </div>
          <motion.div
            className="mx-auto mt-10 max-w-2xl rounded-xl border border-card-border bg-white p-6 text-center shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <p className="text-sm text-muted">
              Alle Preise sind Nettopreise zzgl. MwSt. Die genaue Preisgestaltung hängt vom konkreten Prozess, den
              beteiligten Systemen und den individuellen Sicherheitsanforderungen ab. Im kostenlosen Erstgespräch
              erstellen wir ein transparentes Angebot.
            </p>
          </motion.div>
        </div>
      </section>
      <ContactCTA />
    </>
  )
}
