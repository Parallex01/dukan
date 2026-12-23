export interface AnatomyLayer {
  id: string;
  name: string;
  image: string;
  description: string;

  exploded: {
    xPercent: number;
    yPercent: number;
    rotation: number;
    scale: number;
  };

  zIndex: number;
}

export interface AnatomyProduct {
  slug: string;
  name: string;
  heading: string;
  description: string;
  completeImage: string;
  background: string;
  layers: AnatomyLayer[];
}