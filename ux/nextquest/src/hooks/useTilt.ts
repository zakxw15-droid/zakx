"use client"

import { useRef, useCallback } from "react"

interface TiltOptions {
  maxTilt?: number
  scale?: number
  perspective?: number
}

export function useTilt({ maxTilt = 8, scale = 1.02, perspective = 1000 }: TiltOptions = {}) {
  const ref = useRef<HTMLDivElement>(null)

  const onMouseMove = useCallback(
    (e: React.MouseEvent) => {
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const midX = rect.width / 2
      const midY = rect.height / 2
      const rotateY = ((x - midX) / midX) * maxTilt
      const rotateX = ((midY - y) / midY) * maxTilt
      el.style.transform = `perspective(${perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, ${scale})`
      const shadowX = ((x - midX) / midX) * 8
      const shadowY = ((y - midY) / midY) * 8
      el.style.boxShadow = `${shadowX}px ${shadowY}px 30px rgba(29,78,216,0.08), 0 8px 32px rgba(0,0,0,0.1)`
    },
    [maxTilt, scale, perspective]
  )

  const onMouseLeave = useCallback(() => {
    const el = ref.current
    if (!el) return
    el.style.transform = `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`
    el.style.transition = "transform 0.5s ease-out, box-shadow 0.5s ease-out"
    el.style.boxShadow = ""
    setTimeout(() => {
      if (el) el.style.transition = ""
    }, 500)
  }, [perspective])

  return [ref, { onMouseMove, onMouseLeave }] as const
}
