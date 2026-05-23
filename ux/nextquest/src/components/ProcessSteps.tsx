"use client"

import { motion } from "framer-motion"
import MotionSection from "./MotionSection"
import { useTilt } from "@/hooks/useTilt"

const steps = [
  { step: 1, title: "Erstgespräch", desc: "Kennenlernen, Prozess skizzieren, Machbarkeit prüfen." },
  { step: 2, title: "Prozessaufnahme", desc: "Detaillierte Analyse des IST-Zustands und der Anforderungen." },
  { step: 3, title: "Aufwand & Angebot", desc: "Transparente Kalkulation und Angebotserstellung." },
  { step: 4, title: "Umsetzung", desc: "Agile Entwicklung der Automatisierungslösung." },
  { step: 5, title: "Test & Übergabe", desc: "Gemeinsamer Test, Schulung und Dokumentation." },
  { step: 6, title: "Betrieb & Optimierung", desc: "Laufender Support und kontinuierliche Verbesserung." },
]

function StepCard({ step, index }: { step: typeof steps[0]; index: number }) {
  const [ref, tiltProps] = useTilt({ maxTilt: 5, scale: 1.01 })

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
    >
      <div
        ref={ref}
        {...tiltProps}
        className="group cursor-pointer rounded-xl border border-card-border bg-light-bg p-6 transition-all duration-300 hover:shadow-xl hover:shadow-deep-blue/5"
        style={{ transformStyle: "preserve-3d", willChange: "transform" }}
      >
        <span
          className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-deep-blue to-light-blue text-sm font-bold text-white shadow-lg transition-all duration-300 group-hover:scale-110"
          style={{ transform: "translateZ(30px)" }}
        >
          {step.step}
        </span>
        <h3 className="mb-1 text-lg font-semibold text-text-dark" style={{ transform: "translateZ(20px)" }}>
          {step.title}
        </h3>
        <p className="text-sm leading-relaxed text-muted" style={{ transform: "translateZ(10px)" }}>
          {step.desc}
        </p>
      </div>
    </motion.div>
  )
}

export default function ProcessSteps() {
  return (
    <MotionSection className="section-padding bg-white">
      <div className="container-site">
        <div className="mb-12 text-center">
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.15em] text-deep-blue">
            Ablauf
          </span>
          <h2 className="text-2xl font-bold md:text-3xl lg:text-4xl">So arbeiten wir</h2>
        </div>
        <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s, i) => (
            <StepCard key={i} step={s} index={i} />
          ))}
        </div>
      </div>
    </MotionSection>
  )
}
