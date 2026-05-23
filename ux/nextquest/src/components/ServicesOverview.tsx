"use client"

import { motion } from "framer-motion"
import { services } from "@/data/services"
import MotionSection from "./MotionSection"
import { useTilt } from "@/hooks/useTilt"

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const [ref, tiltProps] = useTilt({ maxTilt: 6, scale: 1.01 })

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
        className="group cursor-pointer rounded-xl border border-card-border bg-light-bg p-6 shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-deep-blue/5 hover:border-deep-blue/30"
        style={{ transformStyle: "preserve-3d", willChange: "transform" }}
      >
        <div
          className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-deep-blue to-light-blue p-3 text-white shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl"
          style={{ transform: "translateZ(30px)" }}
        >
          <service.icon className="h-5 w-5" />
        </div>
        <h3 className="mb-2 text-lg font-semibold text-text-dark" style={{ transform: "translateZ(20px)" }}>
          {service.title}
        </h3>
        <p className="text-sm leading-relaxed text-muted" style={{ transform: "translateZ(10px)" }}>
          {service.description}
        </p>
      </div>
    </motion.div>
  )
}

export default function ServicesOverview() {
  return (
    <MotionSection className="section-padding bg-white" id="services">
      <div className="container-site">
        <div className="mb-12 text-center">
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.15em] text-deep-blue">
            Leistungen
          </span>
          <h2 className="text-2xl font-bold md:text-3xl lg:text-4xl">
            Was wir für Sie tun können
          </h2>
        </div>
        <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((service, i) => (
            <ServiceCard key={i} service={service} index={i} />
          ))}
        </div>
      </div>
    </MotionSection>
  )
}
