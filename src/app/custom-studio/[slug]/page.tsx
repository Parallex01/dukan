import type { Metadata } from "next";

import Link from "next/link";

import { notFound } from "next/navigation";

import Container from "@/components/ui/Container";

import EquipmentConfigurator from
  "@/sections/custom-studio/EquipmentConfigurator";

import {
  customEquipment,
  getEquipmentDefinition,
} from "@/data/custom-studio/equipment";

interface StudioPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return customEquipment.map(
    (equipment) => ({
      slug: equipment.slug,
    })
  );
}

export async function generateMetadata({
  params,
}: StudioPageProps): Promise<Metadata> {
  const { slug } = await params;

  const equipment =
    getEquipmentDefinition(slug);

  if (!equipment) {
    return {
      title: "Studio Not Found",
    };
  }

  return {
    title: `Custom ${equipment.name}`,

    description: equipment.description,
  };
}

export default async function Page({
  params,
}: StudioPageProps) {
  const { slug } = await params;

  const equipment =
    getEquipmentDefinition(slug);

  if (!equipment) {
    notFound();
  }

  return (
    <main
      id="main-content"
      className="
        min-w-0 bg-white
        text-field-green
      "
    >
      {/* Compact studio introduction */}

      <section
        className="text-white"
        style={{
          backgroundColor:
            equipment.background,
        }}
      >
        <Container>
          <div
            className="
              flex flex-wrap items-center
              gap-3 pt-6
              font-interface text-xs
              text-white/55
              sm:text-sm
            "
          >
            <Link
              href="/"
              className="hover:text-white"
            >
              Home
            </Link>

            <span>/</span>

            <Link
              href="/custom-studio/"
              className="hover:text-white"
            >
              Custom Studio
            </Link>

            <span>/</span>

            <span className="text-white">
              {equipment.name}
            </span>
          </div>

          <div
            className="
              flex flex-col
              justify-between gap-5
              py-10
              lg:flex-row lg:items-end
              lg:py-14
            "
          >
            <div>
              <h1
                className="
                  font-display
                  text-[clamp(3rem,6vw,6rem)]
                  leading-[1.05]
                  tracking-[-0.025em]
                "
              >
                {equipment.name} Studio
              </h1>

              <p
                className="
                  mt-4 max-w-xl
                  text-sm leading-relaxed
                  text-white/70
                  sm:text-base
                "
              >
                {equipment.description}
              </p>
            </div>

            <Link
              href="/custom-studio/"
              className="
                w-fit border-b
                border-white/40 pb-2
                font-interface text-sm
                transition-colors
                hover:text-field-brass
              "
            >
              All equipment studios
            </Link>
          </div>
        </Container>
      </section>

      <EquipmentConfigurator
        equipment={equipment}
      />
    </main>
  );
}