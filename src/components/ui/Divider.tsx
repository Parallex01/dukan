import { cn } from "@/lib/utils";

interface DividerProps {
  orientation?: "horizontal" | "vertical";
  className?: string;
}

export default function Divider({
  orientation = "horizontal",
  className,
}: DividerProps) {
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={cn(
        "shrink-0 bg-current opacity-15",
        orientation === "horizontal"
          ? "h-px w-full"
          : "w-px self-stretch",
        className
      )}
    />
  );
}