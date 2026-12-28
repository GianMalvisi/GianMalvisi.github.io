type Props = { label: string; className?: string }

export default function Placeholder({ label, className = '' }: Props) {
  return (
    <div
      className={`flex items-center justify-center rounded-xl border border-dashed border-line bg-surface text-sm text-muted ${className}`}
    >
      {label}
    </div>
  )
}
