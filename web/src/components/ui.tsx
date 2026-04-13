import type { PropsWithChildren } from 'react'
import { clsx } from 'clsx'

export function SectionTitle({
  title,
  description,
}: {
  title: string
  description?: string
}) {
  return (
    <div className="mb-4">
      <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
      {description ? <p className="text-sm text-slate-600">{description}</p> : null}
    </div>
  )
}

export function Card({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) {
  return (
    <div className={clsx('rounded-xl border border-slate-200 p-4', className)}>
      {children}
    </div>
  )
}

export function Badge({
  label,
  tone = 'neutral',
}: {
  label: string
  tone?: 'neutral' | 'good' | 'warn' | 'bad'
}) {
  const toneClass =
    tone === 'good'
      ? 'bg-emerald-100 text-emerald-800'
      : tone === 'warn'
        ? 'bg-amber-100 text-amber-800'
        : tone === 'bad'
          ? 'bg-rose-100 text-rose-800'
          : 'bg-slate-100 text-slate-700'

  return (
    <span className={clsx('rounded-md px-2 py-1 text-xs font-medium', toneClass)}>
      {label}
    </span>
  )
}

