import gsap from "gsap";

export function animateStudioDrawing(
  element: HTMLElement | SVGElement
) {
  if (
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  ) {
    return;
  }

  return gsap.fromTo(
    element,

    {
      scale: 0.975,
      transformOrigin: "50% 50%",
    },

    {
      scale: 1,
      duration: 0.45,
      ease: "power3.out",
      overwrite: "auto",
      clearProps: "transform",
    }
  );
}

export function animateStudioViewport(
  element: HTMLElement | SVGElement,
  zoom: number,
  x: number,
  y: number
) {
  const reducedMotion =
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

  return gsap.to(element, {
    scale: zoom,
    x,
    y,
    duration: reducedMotion ? 0 : 0.35,
    ease: "power3.out",
    overwrite: "auto",
    transformOrigin: "50% 50%",
  });
}

export function animateStudioViewChange(
  element: HTMLElement | SVGElement
) {
  if (
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  ) {
    return;
  }

  return gsap.fromTo(
    element,

    {
      scaleX: 0.94,
      transformOrigin: "50% 50%",
    },

    {
      scaleX: 1,
      duration: 0.4,
      ease: "power3.out",
      overwrite: "auto",
      clearProps: "transform",
    }
  );
}