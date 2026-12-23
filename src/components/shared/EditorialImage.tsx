import Image from "next/image";
import { cn } from "@/lib/utils";

interface EditorialImageProps {
  src: string;
  alt: string;
  ready?: boolean;
  priority?: boolean;
  sizes?: string;
  background?: string;
  className?: string;
  imageClassName?: string;
}

export default function EditorialImage({
  src,
  alt,
  ready = false,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  background = "#142820",
  className,
  imageClassName,
}: EditorialImageProps) {
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden",
        className
      )}
      style={{ backgroundColor: background }}
    >
      {ready && (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={cn(
            "object-cover",
            imageClassName
          )}
        />
      )}
    </div>
  );
}