import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '@/lib/utils'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
type ButtonSize = 'sm' | 'md'

type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  variant?: ButtonVariant
  size?: ButtonSize
}

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-[#f3a1ac] text-[#3b3135] shadow-[0_10px_22px_rgba(243,161,172,0.2)] hover:bg-[#f7b4bd] focus-visible:ring-[#f3a1ac]',
  secondary:
    'bg-[#1bb7ae] text-white shadow-[0_10px_22px_rgba(27,183,174,0.18)] hover:bg-[#0fa49c] focus-visible:ring-[#1bb7ae]',
  ghost:
    'text-[#607278] hover:bg-[#e5f4f0] hover:text-[#175a5b] focus-visible:ring-[#1bb7ae]',
  danger:
    'border border-[#dc7d8a]/45 bg-[#fff0f2] text-[#a33c50] hover:bg-[#ffe4e8] focus-visible:ring-[#dc7d8a]',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2.5 text-sm',
}

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f7f2ea] disabled:cursor-not-allowed disabled:opacity-40',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  )
}
