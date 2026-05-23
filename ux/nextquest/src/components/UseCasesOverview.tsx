"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useCases } from "@/data/useCases"
import MotionSection from "./MotionSection"
import { useTilt } from "@/hooks/useTilt"

function UseCaseCard({ uc, index }: { uc: typeof useCases[0]; index: number }) {
  const [ref, tiltProps] = useTilt({ maxTilt: 4, scale: 1.005 })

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
        className="group cursor-pointer rounded-xl border border-card-border bg-light-bg p-6 shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-deep-blue/5 md:p-8"
        style={{ transformStyle: "preserve-3d", willChange: "transform" }}
      >
        <div
          className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-deep-blue to-light-blue p-3 text-white shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl"
          style={{ transform: "translateZ(30px)" }}
        >
          <uc.icon className="h-5 w-5" />
        </div>
        <h3 className="mb-3 text-lg font-semibold text-text-dark group-hover:text-deep-blue transition-colors" style={{ transform: "translateZ(20px)" }}>
          {uc.title}
        </h3>
        <div className="mb-4 grid gap-4 md:grid-cols-2">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted">Problem</p>
            <p className="text-sm leading-relaxed text-text-dark">{uc.problem}</p>
          </div>
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted">Lösung</p>
            <p className="text-sm leading-relaxed text-text-dark">{uc.solution}</p>
          </div>
        </div>
        <div className="mb-4">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted">Ergebnis</p>
          <p className="text-sm font-medium text-gradient">{uc.result}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function UseCasesOverview() {
  const topCases = useCases.slice(0, 3)
  return (
    <MotionSection className="section-padding bg-white" id="use-cases">
      <div className="container-site">
        <div className="mb-12 text-center">
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.15em] text-deep-blue">
            Use Cases
          </span>
          <h2 className="text-2xl font-bold md:text-3xl lg:text-4xl">
            Typische Automatisierungsprojekte
          </h2>
        </div>
        <div className="mx-auto grid max-w-4xl gap-6">
          {topCases.map((uc, i) => (
            <UseCaseCard key={i} uc={uc} index={i} />
          ))}
        </div>
        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <Link
            href="/use-cases"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-deep-blue transition-colors hover:text-light-blue"
          >
            Alle 5 Use Cases ansehen
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </MotionSection>
  )
}
