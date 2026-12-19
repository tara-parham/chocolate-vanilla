import type { ComponentProps } from 'react'
import { LoaderCircle, type LucideIcon } from 'lucide-react'

const variants = {
  primary: 'bg-chocolate text-white enabled:hover:bg-dark-chocolate enabled:active:bg-espresso',
  secondary: 'bg-vanilla text-chocolate enabled:hover:bg-warm-gray/70 enabled:active:bg-warm-gray',
  outline: 'border border-chocolate text-chocolate enabled:hover:bg-vanilla enabled:active:bg-warm-gray',
  ghost: 'text-chocolate enabled:hover:bg-vanilla enabled:active:bg-warm-gray',
}

const sizes = {
  sm: 'min-h-10 px-3 text-sm',
  md: 'min-h-11 px-4 text-[0.9375rem]',
  lg: 'min-h-12 px-5 text-base',
}

type ButtonProps = ComponentProps<'button'> & {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
  loading?: boolean
  icon?: LucideIcon
}

export default function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  disabled,
  loading = false,
  icon: Icon,
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || props['aria-busy']}
      className={`relative inline-flex shrink-0 items-center justify-center rounded-lg
        whitespace-nowrap font-semibold leading-5 transition-colors enabled:cursor-pointer
        disabled:cursor-not-allowed disabled:opacity-50
        ${variants[variant]} ${sizes[size]} ${className}`}
    >
      <span className={`inline-flex items-center gap-2 ${loading ? 'opacity-0' : ''}`}>
        {Icon && <Icon aria-hidden="true" size={size === 'sm' ? 18 : 20} />}
        {children}
      </span>
      {loading && (
        <LoaderCircle aria-hidden="true" className="absolute size-5 motion-safe:animate-spin" />
      )}
    </button>
  )
}
