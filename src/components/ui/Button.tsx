import {
  ButtonHTMLAttributes,
  Children,
  ReactElement,
  RefAttributes,
  cloneElement,
  forwardRef,
  isValidElement,
} from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger'
  asChild?: boolean
}

const Button = forwardRef<HTMLElement, ButtonProps>(
  ({ variant = 'primary', className = '', children, asChild, ...props }, ref) => {
    const baseStyles =
      'inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md text-sm font-semibold tracking-tight transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed'
    const variants = {
      primary: 'glass-button text-white',
      secondary:
        'bg-transparent border border-theme-border text-theme-primary hover:bg-theme-surface',
      danger: 'bg-red-500/12 border border-red-500/25 text-red-400 hover:bg-red-500/20',
    }

    const classes = `${baseStyles} ${variants[variant]} ${className}`.trim()

    if (asChild && isValidElement(children)) {
      const child = Children.only(children) as ReactElement<
        { className?: string } & RefAttributes<HTMLElement>
      >
      const childClassName = child.props.className || ''
      return cloneElement(child, {
        className: childClassName ? `${childClassName} ${classes}` : classes,
        ref,
      })
    }

    return (
      <button ref={ref as React.Ref<HTMLButtonElement>} className={classes} {...props}>
        {children}
      </button>
    )
  }
)
Button.displayName = 'Button'
export default Button
