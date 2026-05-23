interface SectionHeaderProps {
  badge?: string
  title: string
  subtitle?: string
  light?: boolean
  center?: boolean
}

export default function SectionHeader({ badge, title, subtitle, light, center = true }: SectionHeaderProps) {
  return (
    <div className={`mb-12 ${center ? "text-center" : ""} ${light ? "text-white" : ""}`}>
      {badge && (
        <span
          className={`mb-3 inline-block text-xs font-semibold uppercase tracking-[0.15em] ${
            light ? "text-light-blue" : "text-deep-blue"
          }`}
        >
          {badge}
        </span>
      )}
      <h2 className={`text-2xl font-bold md:text-3xl lg:text-4xl ${light ? "text-white" : "text-text-dark"}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mx-auto mt-3 max-w-2xl text-base leading-relaxed ${light ? "text-gray-400" : "text-muted"}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
