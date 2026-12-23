import gsap from "gsap";

import type {
  AnatomyLayer,
} from "@/types/engineering";

interface AnimationOptions {
  complete: HTMLElement;
  layerElements: HTMLElement[];
  layers: AnatomyLayer[];
}

export function createCricketBallAnimation({
  complete,
  layerElements,
  layers,
}: AnimationOptions) {
  const timeline = gsap.timeline({
    paused: true,
    defaults: {
      ease: "power2.inOut",
    },
  });

  gsap.set(complete, {
    autoAlpha: 1,
    scale: 1,
    rotation: 0,
  });

  gsap.set(layerElements, {
    autoAlpha: 0,
    xPercent: 0,
    yPercent: 0,
    rotation: 0,
    scale: 0.85,
    transformOrigin: "50% 50%",
  });

  timeline.to(
    complete,
    {
      scale: 0.9,
      rotation: -8,
      duration: 0.3,
    },
    0
  );

  timeline.to(
    complete,
    {
      autoAlpha: 0,
      duration: 0.15,
    },
    0.2
  );

  timeline.to(
    layerElements,
    {
      autoAlpha: 1,
      duration: 0.2,
    },
    0.2
  );

  layerElements.forEach((element, index) => {
    const layer = layers[index];

    if (!layer) return;

    timeline.to(
      element,
      {
        xPercent: layer.exploded.xPercent,
        yPercent: layer.exploded.yPercent,
        rotation: layer.exploded.rotation,
        scale: layer.exploded.scale,
        duration: 0.9,
      },
      0.3 + index * 0.035
    );
  });

  return timeline;
}