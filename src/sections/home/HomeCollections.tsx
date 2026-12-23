import Link from "next/link";

import Container from "@/components/ui/Container";
import CampaignImage from
  "@/components/shared/CampaignImage";

import { homeCollections } from "@/data/home";
import { cn } from "@/lib/utils";

export default function HomeCollections() {
  return (
    <section
      className="
        bg-white
        py-20
        text-field-green
        md:py-28
        xl:py-36
      "
    >
      <Container>
        <div
          className="
            mb-10
            flex
            flex-col
            justify-between
            gap-5
            md:flex-row
            md:items-end
          "
        >
          <h2
            className="
              max-w-[850px]
              font-display
              text-[clamp(3rem,5vw,5.5rem)]
              leading-[1.05]
              tracking-[-0.035em]
            "
          >
            The FIELDWORK collections.
          </h2>

          <Link
            href="/collections/"
            className="
              w-fit
              shrink-0
              border-b
              border-field-green
              pb-1
              font-interface
              text-base
              hover:text-field-burgundy
            "
          >
            View all collections
          </Link>
        </div>

        <div
          className="
            grid
            gap-3
            lg:grid-cols-2
            lg:grid-rows-2
          "
        >
          {homeCollections.map(
            (collection, index) => (
              <Link
                key={collection.id}
                href={collection.href}
                className={cn(
                  `
                    group
                    relative
                    isolate
                    flex
                    min-w-0
                    flex-col
                    justify-end
                    overflow-hidden
                    text-white
                  `,
                  index === 0
                    ? `
                        min-h-[450px]
                        lg:row-span-2
                        lg:min-h-[680px]
                      `
                    : `
                        min-h-[300px]
                        lg:min-h-[330px]
                      `
                )}
              >
                <CampaignImage
                  src={collection.image}
                  alt={collection.name}
                  background={collection.background}
                  className="
                    absolute
                    inset-0
                    -z-20
                  "
                  imageClassName="
                    transition-transform
                    duration-1000
                    ease-luxury
                    group-hover:scale-[1.06]
                  "
                  sizes="
                    (max-width: 1023px) 100vw,
                    50vw
                  "
                />

                <div
                  className="
                    absolute
                    inset-0
                    -z-10
                    bg-linear-to-t
                    from-black/80
                    via-black/20
                    to-transparent
                  "
                />

                <div
                  className="
                    relative
                    p-6
                    md:p-9
                    xl:p-12
                  "
                >
                  <h3
                    className={cn(
                      `
                        max-w-[550px]
                        font-display
                        leading-tight
                        tracking-[-0.025em]
                      `,
                      index === 0
                        ? "text-[clamp(2.75rem,4vw,4.5rem)]"
                        : "text-[clamp(2rem,3vw,3.5rem)]"
                    )}
                  >
                    {collection.name}
                  </h3>

                  <p
                    className="
                      mt-3
                      max-w-[400px]
                      text-sm
                      leading-[1.8]
                      text-white/75
                    "
                  >
                    {collection.description}
                  </p>

                  <span
                    className="
                      relative
                      mt-6
                      inline-block
                      overflow-hidden
                      border-b
                      border-white/50
                      pb-1
                      font-interface
                      text-base
                    "
                  >
                    Explore collection

                    <span
                      aria-hidden="true"
                      className="
                        absolute
                        inset-x-0
                        bottom-0
                        h-px
                        origin-left
                        scale-x-0
                        bg-white
                        transition-transform
                        duration-500
                        group-hover:scale-x-100
                      "
                    />
                  </span>
                </div>
              </Link>
            )
          )}
        </div>
      </Container>
    </section>
  );
}