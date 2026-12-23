import Link from "next/link";

import type {
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

import { cn } from "@/lib/utils";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "dark"
  | "burgundy"
  | "light-outline";

type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  href?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

const variants: Record<ButtonVariant, string> = {
  primary: `
    border-field-green
    bg-field-green
    text-white
    hover:border-field-burgundy
    hover:bg-field-burgundy
  `,

  secondary: `
    border-white
    bg-white
    text-field-green
    hover:border-field-silver
    hover:bg-field-silver
  `,

  outline: `
    border-field-green/50
    bg-transparent
    text-field-green
    hover:border-field-green
    hover:bg-field-green
    hover:text-white
  `,

  "light-outline": `
    border-white/50
    bg-transparent
    text-white
    hover:border-white
    hover:bg-white
    hover:text-field-green
  `,

  ghost: `
    border-transparent
    bg-transparent
    text-inherit
    !px-0
    after:absolute
    after:bottom-2
    after:left-0
    after:h-px
    after:w-full
    after:origin-left
    after:bg-current
    after:transition-transform
    after:duration-500
    hover:after:scale-x-50
  `,

  dark: `
    border-field-black
    bg-field-black
    text-white
    hover:border-field-green
    hover:bg-field-green
  `,

  burgundy: `
    border-field-burgundy
    bg-field-burgundy
    text-white
    hover:border-field-green
    hover:bg-field-green
  `,
};

const sizes: Record<ButtonSize, string> = {
  sm: `
    min-h-11
    px-6
    py-3
    text-[12px]
  `,

  md: `
    min-h-13
    px-8
    py-3.5
    text-[13px]
  `,

  lg: `
    min-h-15
    px-10
    py-4
    text-[14px]
  `,
};

export default function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
  disabled,
  type = "button",
  ...props
}: ButtonProps) {
  const styles = cn(
    `
      relative
      inline-flex
      shrink-0
      items-center
      justify-center
      gap-3
      overflow-hidden
      rounded-none
      border
      font-interface
      font-medium
      leading-tight
      tracking-[0.035em]
      text-center
      transition-[background-color,color,border-color,transform]
      duration-400
      ease-out
      active:scale-[0.985]
      focus-visible:outline-2
      focus-visible:outline-offset-4
      focus-visible:outline-field-brass
      disabled:pointer-events-none
      disabled:opacity-40
      motion-reduce:transition-none
    `,
    variants[variant],
    sizes[size],
    fullWidth && "w-full",
    className
  );

  if (href) {
    if (disabled) {
      return (
        <span
          className={cn(
            styles,
            "pointer-events-none opacity-40"
          )}
          aria-disabled="true"
        >
          {children}
        </span>
      );
    }

    return (
      <Link
        href={href}
        className={styles}
        aria-label={props["aria-label"]}
        title={props.title}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={styles}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}