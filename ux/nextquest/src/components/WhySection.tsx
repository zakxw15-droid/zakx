"use client"

import { motion } from "framer-motion"
import { Lightbulb, Building2, Timer, Users } from "lucide-react"
import SectionHeader from "./SectionHeader"
import MotionSection from "./MotionSection"
import { useTilt } from "@/hooks/useTilt"

const reasons = [
  {
    icon: Lightbulb,
    title: "Realistisch statt überdimensioniert",
    description:
      "Wir starten mit einem konkreten Prozess und beweisen den Nutzen, bevor wir größer denken.",
    gradient: "from-deep-blue to-light-blue",
  },
  {
    icon: Building2,
    title: "Geeignet für bestehende Systeme",
    description:
      "Unsere Lösungen sind für Unternehmen gedacht, die mit SAP-GUI, Excel, Outlook, DATEV, Microsoft 365 oder älteren ERP-Systemen arbeiten.",
    gradient: "from-red-accent to-red-light",
  },
  {
    icon: Timer,
    title: "Kurze Time-to-Value",
    description:
      "Erste Automationen sollen in Wochen nutzbar sein, nicht nach monatelangen Beratungsphasen.",
    gradient: "from-deep-blue to-light-blue",
  },
  {
    icon: Users,
    title: "Founder-led Umsetzung",
    description:
      "In der Startphase arbeiten die Gründer direkt an Analyse, Umsetzung, Vertrieb und Betreuung.",
    gradient: "from-red-accent to-red-light",
  },
]

function ReasonCard({ reason, index }: { reason: typeof reasons[0]; index: number }) {
  const [ref, tiltProps] = useTilt({ maxTilt: 8, scale: 1.02 })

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
        className="group cursor-pointer rounded-xl border border-card-border bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-deep-blue/5"
        style={{ transformStyle: "preserve-3d", willChange: "transform" }}
      >
        <div
          className={`mb-4 inline-flex rounded-xl bg-gradient-to-br ${reason.gradient} p-3 text-white shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl`}
          style={{ transform: "translateZ(30px)" }}
        >
          <reason.icon className="h-5 w-5" />
        </div>
        <h3 className="mb-2 text-lg font-semibold text-text-dark" style={{ transform: "translateZ(20px)" }}>
          {reason.title}
        </h3>
        <p className="text-sm leading-relaxed text-muted" style={{ transform: "translateZ(10px)" }}>
          {reason.description}
        </p>
      </div>
    </motion.div>
  )
}

export default function WhySection() {
  return (
    <MotionSection className="section-padding bg-light-bg">
      <div className="container-site">
        <SectionHeader badge="Warum NextQuest?" title="Warum NextQuest?" />
        <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
          {reasons.map((reason, i) => (
            <ReasonCard key={i} reason={reason} index={i} />
          ))}
        </div>
      </div>
    </MotionSection>
  )
}
