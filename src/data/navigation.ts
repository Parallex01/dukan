import { customEquipment } from "@/data/custom-studio/equipment";

export interface NavigationLink {
  label: string;
  href: string;
  description?: string;
}

export interface NavigationGroup {
  title: string;
  links: NavigationLink[];
}

export interface NavigationItem {
  label: string;
  href: string;
  groups?: NavigationGroup[];
  feature?: {
    title: string;
    description: string;
    image: string;
    href: string;
    linkLabel: string;
  };
}

export const navigation: NavigationItem[] = [
  {
    label: "Shop",
    href: "/shop/",
  },
  {
    label: "Cricket",
    href: "/categories/cricket/",
    groups: [
      {
        title: "Equipment",
        links: [
          {
            label: "Cricket bats",
            href: "/shop/?category=cricket&search=bat",
          },
          {
            label: "Cricket balls",
            href: "/shop/?category=cricket&search=ball",
          },
          {
            label: "Helmets",
            href: "/shop/?category=cricket&search=helmet",
          },
          {
            label: "Batting gloves",
            href: "/shop/?category=cricket&search=gloves",
          },
          {
            label: "Protective equipment",
            href: "/shop/?category=cricket&search=protection",
          },
          {
            label: "All cricket equipment",
            href: "/categories/cricket/",
          },
        ],
      },
      {
        title: "Explore the construction",
        links: [
          {
            label: "Anatomy of a cricket ball",
            href: "/engineering/cricket-ball/",
          },
          {
            label: "Inside the cricket bat",
            href: "/engineering/cricket-bat/",
          },
          {
            label: "Cricket helmet construction",
            href: "/engineering/cricket-helmet/",
          },
        ],
      },
    ],
  },
  {
    label: "Sports",
    href: "/categories/",
    groups: [
      {
        title: "Explore by sport",
        links: [
          {
            label: "Football",
            href: "/categories/football/",
          },
          {
            label: "Basketball",
            href: "/categories/basketball/",
          },
          {
            label: "Tennis",
            href: "/categories/tennis/",
          },
          {
            label: "Badminton",
            href: "/categories/badminton/",
          },
          {
            label: "Cricket",
            href: "/categories/cricket/",
          },
        ],
      },
      {
        title: "Training",
        links: [
          {
            label: "Fitness equipment",
            href: "/categories/fitness/",
          },
          {
            label: "Training accessories",
            href: "/shop/?search=training",
          },
          {
            label: "All equipment",
            href: "/shop/",
          },
        ],
      },
    ],
  },
  {
    label: "Outdoor",
    href: "/categories/outdoor-adventure/",
    groups: [
      {
        title: "Outdoor equipment",
        links: [
          {
            label: "Hiking",
            href: "/shop/?category=outdoor-adventure&search=hiking",
          },
          {
            label: "Camping",
            href: "/shop/?category=outdoor-adventure&search=camping",
          },
          {
            label: "Backpacks",
            href: "/shop/?category=outdoor-adventure&search=backpack",
          },
          {
            label: "Outdoor accessories",
            href: "/categories/outdoor-adventure/",
          },
        ],
      },
    ],
  },
  {
    label: "Collections",
    href: "/collections/",
  },
  {
    label: "Craftsmanship",
    href: "/engineering/",
    groups: [
      {
        title: "Equipment anatomy",
        links: [
          {
            label: "The cricket ball",
            href: "/engineering/cricket-ball/",
          },
          {
            label: "The cricket bat",
            href: "/engineering/cricket-bat/",
          },
          {
            label: "The cricket helmet",
            href: "/engineering/cricket-helmet/",
          },
        ],
      },
      {
        title: "Our approach",
        links: [
          {
            label: "Materials and construction",
            href: "/engineering/",
          },
          {
            label: "The GAMEON philosophy",
            href: "/about/",
          },
        ],
      },
    ],
  },
  {
    label: "Custom Studio",
    href: "/custom-studio/",
    groups: [
      {
        title: "Customize your equipment",
        links: customEquipment.map((equipment) => ({
          label: equipment.name,
          href: `/custom-studio/${equipment.slug}/`,
          description: equipment.description,
        })),
      },
      {
        title: "The customization experience",
        links: [
          {
            label: "Explore Custom Studio",
            href: "/custom-studio/",
          },
          {
            label: "Materials and construction",
            href: "/engineering/",
          },
          {
            label: "Equipment enquiries",
            href: "/contact/",
          },
        ],
      },
    ],
  },
  {
    label: "Our Story",
    href: "/about/",
  },
];

export const footerNavigation = [
  {
    title: "Explore",
    links: [
      {
        label: "All equipment",
        href: "/shop/",
      },
      {
        label: "Cricket",
        href: "/categories/cricket/",
      },
      {
        label: "Sports",
        href: "/categories/",
      },
      {
        label: "Outdoor",
        href: "/categories/outdoor-adventure/",
      },
      {
        label: "Collections",
        href: "/collections/",
      },
    ],
  },
  {
    title: "GAMEON",
    links: [
      {
        label: "Our story",
        href: "/about/",
      },
      {
        label: "Craftsmanship",
        href: "/engineering/",
      },
      {
        label: "Custom Studio",
        href: "/custom-studio/",
      },
      {
        label: "Cricket ball anatomy",
        href: "/engineering/cricket-ball/",
      },
      {
        label: "Cricket bat construction",
        href: "/engineering/cricket-bat/",
      },
      {
        label: "Helmet construction",
        href: "/engineering/cricket-helmet/",
      },
    ],
  },
  {
    title: "Client services",
    links: [
      {
        label: "Contact us",
        href: "/contact/",
      },
      {
        label: "Frequently asked questions",
        href: "/faq/",
      },
      {
        label: "Shopping bag",
        href: "/cart/",
      },
      {
        label: "Saved equipment",
        href: "/wishlist/",
      },
    ],
  },
];

export const popularSearches = [
  "Cricket bats",
  "Cricket balls",
  "Tennis rackets",
  "Football",
  "Hiking backpacks",
  "Training equipment",
];