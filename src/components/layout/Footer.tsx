import Link from "next/link";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import { footerNavigation } from "@/data/navigation";
import { siteConfig } from "@/config/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="
        overflow-hidden
        bg-field-green
        text-white
      "
    >
      <Container>
        {/* Editorial introduction */}

        <div
          className="
            grid
            gap-10
            border-b
            border-white/15
            py-16
            md:grid-cols-[1.1fr_0.9fr]
            md:items-end
            lg:py-24
          "
        >
          <h2
            className="
              font-display
              text-[clamp(3rem,6.5vw,6.5rem)]
              font-normal
              leading-[0.98]
              tracking-[-0.045em]
            "
          >
            For the love
            <br />
            of the game.
          </h2>

          <div
            className="
              max-w-[420px]
              md:justify-self-end
            "
          >
            <p
              className="
                font-body
                text-sm
                leading-[1.9]
                text-white/70
                sm:text-base
              "
            >
              Discover the equipment, materials
              and craftsmanship behind your
              sporting pursuits. From the cricket
              field to the open outdoors, explore
              what makes every piece of equipment
              distinctive.
            </p>

            <Button
              href="/about/"
              variant="light-outline"
              className="
                mt-7
                border-field-brass/70
              "
            >
              Explore our story
            </Button>
          </div>
        </div>

        {/* Navigation directory */}

        <div
          className="
            grid
            grid-cols-1
            gap-x-10
            gap-y-12
            border-b
            border-white/15
            py-14
            sm:grid-cols-2
            lg:grid-cols-4
            lg:py-20
          "
        >
          {footerNavigation.map((group) => (
            <div key={group.title}>
              <h3
                className="
                  mb-6
                  font-interface
                  text-[15px]
                  font-medium
                  tracking-[0.025em]
                "
              >
                {group.title}
              </h3>

              <ul className="space-y-4">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="
                        font-body
                        text-[13px]
                        leading-relaxed
                        text-white/65
                        transition-colors
                        duration-300
                        hover:text-white
                        hover:underline
                        hover:underline-offset-4
                      "
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3
              className="
                mb-6
                font-interface
                text-[15px]
                font-medium
              "
            >
              Equipment enquiries
            </h3>

            <p
              className="
                max-w-[270px]
                text-[13px]
                leading-[1.85]
                text-white/65
              "
            >
              Need assistance exploring our
              collections or understanding
              equipment construction?
            </p>

            <Link
              href="/contact/"
              className="
                mt-5
                inline-block
                font-interface
                text-sm
                text-white
                underline
                decoration-field-brass
                underline-offset-[6px]
                transition-colors
                hover:text-field-brass
              "
            >
              Get in touch
            </Link>
          </div>
        </div>

        {/* Legal information */}

        <div
          className="
            flex
            flex-col
            gap-5
            border-t
            border-white/15
            py-6
            font-interface
            text-[12px]
            text-white/60
            md:flex-row
            md:items-center
            md:justify-between
          "
        >
          <span>
            © {year} {siteConfig.name}.
            All rights reserved.
          </span>

          <div className="flex flex-wrap gap-x-7 gap-y-3">
            <Link
              href="/privacy/"
              className="transition-colors hover:text-white"
            >
              Privacy policy
            </Link>

            <Link
              href="/terms/"
              className="transition-colors hover:text-white"
            >
              Terms of use
            </Link>

            <span>India / INR</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}