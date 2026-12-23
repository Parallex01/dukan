"use client";

/* eslint-disable @next/next/no-img-element */

import { useState } from "react";
import Image from "next/image";

import { cn } from "@/lib/utils";

import {
  isUnsplashImage,
  getUnsplashSrcSet,
} from "@/data/unsplash";

interface CampaignImageProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  background?: string;
  sizes?: string;
  priority?: boolean;
  fit?: "cover" | "contain";
  placeholderLabel?: string;
}

export default function CampaignImage({
  src,
  alt,
  className,
  imageClassName,
  background = "#E9ECE8",
  sizes = "100vw",
  priority = false,
  fit = "cover",
  placeholderLabel,
}: CampaignImageProps) {
  const [failedSource, setFailedSource] =
    useState<string | null>(null);

  const failed =
    !src || failedSource === src;

  const remote =
    isUnsplashImage(src);

  const imageStyles = cn(
    fit === "cover"
      ? "object-cover"
      : "object-contain",

    imageClassName
  );

  return (
    <div
      className={cn(
        "relative isolate overflow-hidden",
        className
      )}
      style={{
        backgroundColor: background,
      }}
    >
      {!failed ? (
        remote ? (
          <img
            key={src}
            src={src}
            srcSet={getUnsplashSrcSet(src)}
            sizes={sizes}
            alt={alt}
            loading={
              priority ? "eager" : "lazy"
            }
            fetchPriority={
              priority ? "high" : "auto"
            }
            decoding="async"
            draggable={false}
            onError={() =>
              setFailedSource(src)
            }
            className={cn(
              "absolute inset-0 h-full w-full",
              imageStyles
            )}
          />
        ) : (
          <Image
            key={src}
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            unoptimized
            draggable={false}
            onError={() =>
              setFailedSource(src)
            }
            className={imageStyles}
          />
        )
      ) : (
        <div
          aria-hidden="true"
          className="
            absolute
            inset-0
            flex
            items-center
            justify-center
            p-8
          "
        >
          <span
            className="
              max-w-[220px]
              text-center
              font-interface
              text-sm
              tracking-[0.08em]
              text-current
              opacity-35
            "
          >
            {placeholderLabel ?? alt}
          </span>
        </div>
      )}
    </div>
  );
}