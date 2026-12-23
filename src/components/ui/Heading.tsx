import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type HeadingElement =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6";

type HeadingSize =
  | "hero"
  | "xl"
  | "lg"
  | "md"
  | "sm";

interface HeadingProps {
  children: ReactNode;
  as?: HeadingElement;
  size?: HeadingSize;
  className?: string;
  id?: string;
}

const sizes: Record<HeadingSize, string> = {
  hero: `
    text-[clamp(3.5rem,7.5vw,8rem)]
    leading-[0.98]
    tracking-[-0.055em]
  `,

  xl: `
    text-[clamp(3rem,6vw,6rem)]
    leading-[1]
    tracking-[-0.045em]
  `,

  lg: `
    text-[clamp(2.5rem,4.5vw,4.75rem)]
    leading-[1.05]
    tracking-[-0.04em]
  `,

  md: `
    text-[clamp(2rem,3vw,3.25rem)]
    leading-[1.1]
    tracking-[-0.035em]
  `,

  sm: `
    text-[clamp(1.5rem,2vw,2.25rem)]
    leading-[1.15]
    tracking-[-0.025em]
  `,
};

export default function Heading({
  children,
  as: Tag = "h2",
  size = "lg",
  className,
  id,
}: HeadingProps) {
  return (
    <Tag
      id={id}
      className={cn(
        `
          font-display
          font-normal
          not-italic
          text-balance
        `,
        sizes[size],
        className
      )}
    >
      {children}
    </Tag>
  );
}