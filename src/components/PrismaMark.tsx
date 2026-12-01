type Props = {
  compact?: boolean
}

export default function PrismaMark({ compact = false }: Props) {
  return (
    <span className={`prisma-mark${compact ? ' prisma-mark--compact' : ''}`} aria-label="Prisma">
      <svg viewBox="0 0 32 36" aria-hidden="true">
        <path d="M27.2 26.9 17.4 3.2a2.2 2.2 0 0 0-3.9-.3L3.2 20.6a2.2 2.2 0 0 0 .1 2.4l5.1 8a2.2 2.2 0 0 0 2.5.9l14.9-2.1a2.2 2.2 0 0 0 1.4-2.9Zm-3.7.2-11.7 1.7 5-20.2 6.7 18.5Z" fill="currentColor" />
      </svg>
      {!compact && <span>PRISMA</span>}
    </span>
  )
}
