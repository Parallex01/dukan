interface UnsplashOptions {
  width?: number;
  height?: number;
  quality?: number;
}

export function unsplash(
  photoId: string,
  {
    width = 1200,
    height,
    quality = 85,
  }: UnsplashOptions = {}
): string {
  const params = new URLSearchParams({
    auto: "format",
    fit: "crop",
    w: String(width),
    q: String(quality),
  });

  if (height) {
    params.set("h", String(height));
  }

  return `https://images.unsplash.com/${photoId}?${params.toString()}`;
}

export function isUnsplashImage(src: string) {
  return src.startsWith(
    "https://images.unsplash.com/"
  );
}

export function resizeUnsplashImage(
  src: string,
  width: number
): string {
  if (!isUnsplashImage(src)) {
    return src;
  }

  const url = new URL(src);

  const height = Number(url.searchParams.get("h"));
  const originalWidth = Number(url.searchParams.get("w"));
  url.searchParams.set("w", String(width));
  if (height && originalWidth) {
    url.searchParams.set(
      "h",
      String(Math.round(width * height / originalWidth))
    );
  }

  return url.toString();
}

export function getUnsplashSrcSet(
  src: string
): string | undefined {
  if (!isUnsplashImage(src)) {
    return undefined;
  }

  const widths = [
    320,
    480,
    640,
    800,
    1024,
    1280,
    1600,
    1920,
  ];

  return widths
    .map(
      (width) =>
        `${resizeUnsplashImage(src, width)} ${width}w`
    )
    .join(", ");
}
