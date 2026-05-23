"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown } from "lucide-react"
import { faqs } from "@/data/faqs"
import MotionSection from "./MotionSection"

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <MotionSection className="section-padding bg-light-bg">
      <div className="container-site">
        <div className="mb-12 text-center">
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.15em] text-deep-blue">
            FAQ
          </span>
          <h2 className="text-2xl font-bold md:text-3xl lg:text-4xl">Häufige Fragen</h2>
        </div>
        <div className="mx-auto max-w-2xl rounded-xl border border-card-border bg-white p-6 shadow-sm md:p-8">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-card-border last:border-b-0">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-deep-blue"
              >
                <span className="text-sm font-medium text-text-dark md:text-base">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === i ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="h-4 w-4 shrink-0 text-muted" />
                </motion.div>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="pb-4">
                      <p className="text-sm leading-relaxed text-muted">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </MotionSection>
  )
}
