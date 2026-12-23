
import type { ReactNode } from "react";

import StudioNavigation from
  "@/components/engineering/StudioNavigation";

interface EngineeringLayoutProps {
  children: ReactNode;
}

export default function EngineeringLayout({
  children,
}: EngineeringLayoutProps) {
  return (
    <>
      <StudioNavigation />

      {children}
    </>
  );
}
