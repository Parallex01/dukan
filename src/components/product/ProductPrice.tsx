import { cn } from "@/lib/utils";

interface ProductPriceProps {
  price: number;
  originalPrice?: number;
  className?: string;
}

const formatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default function ProductPrice({
  price,
  originalPrice,
  className,
}: ProductPriceProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-3",
        "font-interface text-sm",
        className
      )}
    >
      <span>{formatter.format(price)}</span>

      {originalPrice && originalPrice > price && (
        <span className="text-field-muted line-through">
          {formatter.format(originalPrice)}
        </span>
      )}
    </div>
  );
}