type Props = { label: string; className?: string }

export default function Placeholder({ label, className = '' }: Props) {
  return (
    <div
      className={`flex items-center justify-center rounded-[26px] border border-dashed border-line bg-bg text-sm text-muted ${className}`}
    >
      {label}
    </div>
  )
}
