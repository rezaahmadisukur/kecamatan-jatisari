import type { ReactNode, ButtonHTMLAttributes, AnchorHTMLAttributes } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

type ButtonVariant = 'primary' | 'secondary' | 'tertiary';
type ButtonSize = 'sm' | 'md' | 'lg';

type ButtonBaseProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

type ButtonAsButton = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> & {
    href?: never;
    type?: 'button' | 'submit' | 'reset';
  };

type ButtonAsLink = ButtonBaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type ButtonProps = ButtonAsButton | ButtonAsLink;

/**
 * Komponen Button yang fleksibel — bisa render sebagai <button> atau <Link>.
 * Menggunakan class dari design system di globals.css.
 */
export function Button(props: ButtonProps) {
  const { children, variant = 'primary', size = 'md', className, ...rest } = props;

  const sizeClasses = {
    sm: 'h-8 text-xs px-3',
    md: 'h-10 text-sm px-5',
    lg: 'h-12 text-base px-6',
  };

  const baseClasses = cn(
    'inline-flex items-center justify-center font-cta uppercase tracking-wide transition-colors duration-200',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    sizeClasses[size],
    className
  );

  const variantClasses = {
    primary: 'button-primary',
    secondary: 'button-secondary',
    tertiary: 'button-tertiary',
  };

  const classes = cn(baseClasses, variantClasses[variant]);

  // Render sebagai Link jika ada href
  if ('href' in props && props.href) {
    return (
      <Link
        href={props.href}
        className={classes}
        {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {children}
      </Link>
    );
  }

  // Render sebagai button
  return (
    <button
      className={classes}
      type="button"
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
