"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Check, ArrowRight } from "lucide-react"
import { packages } from "@/data/packages"
import MotionSection from "./MotionSection"
import { useTilt } from "@/hooks/useTilt"

function PackageCard({ pkg, index }: { pkg: typeof packages[0]; index: number }) {
  const [ref, tiltProps] = useTilt({ maxTilt: 6, scale: 1.01 })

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
        className={`group relative cursor-pointer rounded-xl border bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-xl ${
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
        <h3 className="mb-1 text-xl font-bold text-text-dark" style={{ transform: "translateZ(25px)" }}>
          {pkg.name}
        </h3>
        <p className="mb-3 text-sm text-muted" style={{ transform: "translateZ(20px)" }}>
          {pkg.subtitle}
        </p>
        <p className="mb-4 text-sm leading-relaxed text-muted" style={{ transform: "translateZ(15px)" }}>
          {pkg.description}
        </p>
        <div className="mb-4" style={{ transform: "translateZ(20px)" }}>
          <div className="text-lg font-bold text-gradient">{pkg.price}</div>
          {pkg.supportPrice && (
            <div className="text-sm text-muted">{pkg.supportPrice}</div>
          )}
        </div>
        <ul className="mb-6 space-y-2" style={{ transform: "translateZ(10px)" }}>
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

export default function PackagesOverview() {
  return (
    <MotionSection className="section-padding bg-light-bg" id="pakete" delay={0.1}>
      <div className="container-site">
        <div className="mb-12 text-center">
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.15em] text-deep-blue">
            Pakete
          </span>
          <h2 className="text-2xl font-bold md:text-3xl lg:text-4xl">
            AutoFlow Pakete im Überblick
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted">
            Alle Preise sind Richtwerte. Das konkrete Angebot hängt vom Prozess, Systemumfeld und
            Sicherheitsanforderungen ab.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {packages.map((pkg, i) => (
            <PackageCard key={i} pkg={pkg} index={i} />
          ))}
        </div>
      </div>
    </MotionSection>
  )
}
