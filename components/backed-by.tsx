import Image from 'next/image'

import { cn } from '@/lib/utils'

export function BackedBy({ className }: { className?: string }) {
  return (
    <p className={cn('flex shrink-0 items-center gap-4', className)}>
      <span className="text-sm font-medium leading-[1.4] text-foreground">Backed by</span>
      <Image
        src="/assets/enterprise-ireland.png"
        alt="Enterprise Ireland"
        width={368}
        height={152}
        className="h-12 w-auto rounded-lg object-contain"
      />
    </p>
  )
}
