import Container from "@/components/ui/Container";

import CampaignImage from
  "@/components/shared/CampaignImage";

import { aboutContent } from "@/data/about";

export default function BrandStory() {
  return (
    <section
      id="our-philosophy"
      className="
        overflow-hidden
        bg-white py-16
        md:py-24 xl:py-32
      "
    >
      <Container>
        <div
          className="
            grid items-start gap-12
            lg:grid-cols-[1.05fr_0.95fr]
            lg:gap-20 xl:gap-28
          "
        >
          {/* Editorial photography */}

          <div
            className="
              relative min-w-0
              pb-16 md:pb-24
              lg:pr-10
            "
          >
            <div
              className="
                relative
                aspect-[4/4.6]
                w-[88%]
                overflow-hidden
                bg-field-silver
              "
            >
              <CampaignImage
                src={aboutContent.story.image}
                alt={aboutContent.story.imageAlt}
                sizes="
                  (max-width: 1024px)
                  90vw, 45vw
                "
                className="h-full w-full"
              />
            </div>

            <div
              className="
                absolute bottom-0 right-0
                w-[49%]
                border-[8px] border-white
                bg-white
                md:border-[12px]
              "
            >
              <div
                className="
                  relative aspect-[4/3]
                  overflow-hidden
                  bg-field-silver
                "
              >
                <CampaignImage
                  src={
                    aboutContent.story.secondaryImage
                  }
                  alt={
                    aboutContent.story.secondaryImageAlt
                  }
                  sizes="
                    (max-width: 1024px)
                    50vw, 25vw
                  "
                  className="h-full w-full"
                />
              </div>
            </div>

            <div
              className="
                absolute bottom-0 left-0
                hidden max-w-[40%]
                font-interface text-xs
                leading-relaxed
                text-field-muted
                sm:block
              "
            >
              The culture of sport,
              from preparation to competition.
            </div>
          </div>

          {/* Story content */}

          <div className="lg:pt-12">
            <h2
              className="
                max-w-[700px]
                font-display
                text-[clamp(2.75rem,4.8vw,5rem)]
                leading-[1.08]
                tracking-[-0.035em]
                text-field-green
              "
            >
              {aboutContent.story.title}
            </h2>

            <div
              className="
                my-8 h-px w-20
                bg-field-brass
              "
            />

            <div
              className="
                max-w-[600px]
                space-y-6
                text-sm leading-[1.95]
                text-field-muted
                md:text-base
              "
            >
              {aboutContent.story.paragraphs.map(
                (paragraph) => (
                  <p key={paragraph}>
                    {paragraph}
                  </p>
                )
              )}
            </div>

            <div
              className="
                mt-10 border-t
                border-field-border
                pt-7
              "
            >
              <p
                className="
                  font-display
                  text-[clamp(1.8rem,3vw,3rem)]
                  leading-[1.3]
                  text-field-green
                "
              >
                Equipment is part of the experience,
                not the reason for it.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}