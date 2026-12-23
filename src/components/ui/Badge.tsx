import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '@/lib/utils'

export function Badge({
  className,
  ...props
}: ComponentPropsWithoutRef<'span'>) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-[#dbe7e2] bg-[#fffdfa] px-4 py-2 text-sm text-[#607278]',
        className,
      )}
      {...props}
    />
  )
}
