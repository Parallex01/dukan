export type EquipmentSlug =
  | "cricket-bat"
  | "cricket-helmet"
  | "tennis-racket"
  | "backpack";

export type StudioView = "front" | "side";

export interface DimensionDefinition {
  id: string;
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  description?: string;
}

export interface MaterialOption {
  id: string;
  name: string;
  description: string;
  color: string;
}

export interface ColourOption {
  id: string;
  name: string;
  value: string;
}

export interface ProfileOption {
  id: string;
  name: string;
  description: string;
}

export interface EquipmentDefinition {
  slug: EquipmentSlug;
  name: string;
  description: string;
  background: string;
  accent: string;

  dimensions: DimensionDefinition[];
  materials: MaterialOption[];
  colours: ColourOption[];
  profiles: ProfileOption[];

  personalization: {
    enabled: boolean;
    label: string;
    maxLength: number;
  };
}

export interface EquipmentConfiguration {
  equipment: EquipmentSlug;

  dimensions: Record<string, number>;

  material: string;
  colour: string;
  profile: string;

  engraving: string;
  notes: string;
}

export interface SavedConfiguration {
  id: string;
  name: string;
  createdAt: string;
  configuration: EquipmentConfiguration;
}

export interface DrawingProps {
  configuration: EquipmentConfiguration;
  view: StudioView;
  showGuides: boolean;
}