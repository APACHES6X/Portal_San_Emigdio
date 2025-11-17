import React, { ButtonHTMLAttributes, forwardRef } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'hero' | 'hero-outline';
type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-white hover:bg-primary/90',
  secondary: 'bg-secondary text-white hover:bg-secondary/90',
  outline: 'border-2 border-primary text-primary hover:bg-primary/10',
  ghost: 'text-primary hover:bg-primary/10',
  hero: `
    relative overflow-hidden
    bg-gradient-to-r from-primary to-primary-hover
    text-white font-app-semibold
    shadow-lg shadow-primary/25
    hover:shadow-xl hover:shadow-primary/35
    hover:scale-105 hover:-translate-y-1
    active:scale-95 active:translate-y-0
    transition-all duration-300 ease-out
    group
  `,
  'hero-outline': `
    relative overflow-hidden
    bg-transparent border-2 border-primary
    text-primary font-app-semibold
    hover:bg-primary hover:text-white
    hover:scale-105 hover:-translate-y-1
    active:scale-95 active:translate-y-0
    transition-all duration-300 ease-out
    group
  `,
};

const sizes: Record<ButtonSize, string> = {
  sm: 'px-3 py-2 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg',
  xl: 'px-8 py-4 text-xl',
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(({
  className = '',
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  children,
  ...props
}, ref) => {
  const baseClasses = `
    inline-flex
    items-center
    justify-center
    gap-2
    rounded-lg
    font-medium
    transition-all
    duration-300
    ease-out
    disabled:opacity-50
    disabled:cursor-not-allowed
    focus-visible:outline-2
    focus-visible:outline-primary
    focus-visible:outline-offset-2
    relative
    z-10
  `;

  return (
    <button
      className={`
        ${baseClasses}
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      ref={ref}
      disabled={isLoading || props.disabled}
      type={props.type || 'button'}
      {...props}
    >
      {isLoading ? (
        <svg
          className="w-5 h-5 animate-spin"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      ) : (
        <>
          {leftIcon && (
            <span className="transition-transform duration-300 group-hover:scale-110">
              {leftIcon}
            </span>
          )}
          <span className="relative z-10">{children}</span>
          {rightIcon && (
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              {rightIcon}
            </span>
          )}
        </>
      )}
    </button>
  );
});

Button.displayName = 'Button';

export default Button;