'use client'

import { type ComponentPropsWithoutRef } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'outline'
type ButtonSize = 'sm' | 'md' | 'lg'

type ButtonBaseProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  href?: string
  className?: string
  children: React.ReactNode
}

type ButtonAsButton = ButtonBaseProps &
  Omit<ComponentPropsWithoutRef<'button'>, keyof ButtonBaseProps>

type ButtonAsLink = ButtonBaseProps &
  Omit<ComponentPropsWithoutRef<'a'>, keyof ButtonBaseProps> & {
    href: string
  }

type ButtonProps = ButtonAsButton | ButtonAsLink

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-brown text-white hover:bg-brand-coffee',
  secondary:
    'bg-white text-brand-brown border-2 border-brand-brown hover:bg-brand-beige',
  outline:
    'bg-transparent text-white border-2 border-white hover:bg-white/10',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const classes = [
    'inline-flex items-center justify-center rounded-lg font-medium',
    'transition-all duration-300 ease-in-out',
    variantClasses[variant],
    sizeClasses[size],
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        {...(rest as Omit<ComponentPropsWithoutRef<'a'>, keyof ButtonBaseProps>)}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      className={classes}
      {...(rest as Omit<ComponentPropsWithoutRef<'button'>, keyof ButtonBaseProps>)}
    >
      {children}
    </button>
  )
}
