import type { ReactNode } from 'react'

type SectionHeaderProps = {
  id: string
  title: ReactNode
  badge?: string
  description?: string
}

export function SectionHeader({ id, title, badge, description }: SectionHeaderProps) {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      {badge ? (
        <p className="rounded-full bg-muted px-3.5 py-1.5 text-[0.8125rem] font-semibold leading-[1.3] text-brand-deep">
          {badge}
        </p>
      ) : null}
      <h2
        id={id}
        className="font-heading text-3xl font-semibold leading-[1.2] text-ink text-balance md:text-[2.75rem]"
      >
        {title}
      </h2>
      {description ? (
        <p className="max-w-160 leading-[1.4] text-muted-foreground text-pretty">{description}</p>
      ) : null}
    </div>
  )
}
