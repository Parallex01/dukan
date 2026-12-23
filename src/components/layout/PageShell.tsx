import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface PageShellProps {
  children: ReactNode;
  className?: string;
}

export default function PageShell({
  children,
  className,
}: PageShellProps) {
  return (
    <main
      id="main-content"
      className={cn(
        "min-h-[60svh] min-w-0 bg-white",
        className
      )}
    >
      {children}
    </main>
  );
}