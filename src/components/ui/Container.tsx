import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

interface ContainerProps
  extends ComponentPropsWithoutRef<"div"> {
  narrow?: boolean;
  fluid?: boolean;
}

export default function Container({
  children,
  className,
  narrow = false,
  fluid = false,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        `
          mx-auto
          w-full
          px-5
          sm:px-8
          lg:px-14
          xl:px-20
        `,
        fluid
          ? "max-w-none"
          : narrow
            ? "max-w-[1120px]"
            : "max-w-[1680px]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}