import { cn } from "@/lib/utils";

interface ProductAvailabilityProps {
  inStock: boolean;
}

export default function ProductAvailability({
  inStock,
}: ProductAvailabilityProps) {
  return (
    <p
      className={cn(
        "font-interface text-sm",
        inStock
          ? "text-field-green"
          : "text-field-muted"
      )}
    >
      {inStock
        ? "Available in demo catalogue"
        : "Currently unavailable"}
    </p>
  );
}