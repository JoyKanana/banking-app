import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '@/lib/utils'

export function Card({
  className,
  ...props
}: ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-[#dbe7e2] bg-[#fffdfa] p-6 text-[#26383d] shadow-[0_18px_50px_rgba(35,77,77,0.06)]',
        className,
      )}
      {...props}
    />
  )
}
