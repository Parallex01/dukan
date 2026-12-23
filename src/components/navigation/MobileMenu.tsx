"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import Link from "next/link";

import {
  Plus,
  Minus,
  X,
  Search,
} from "lucide-react";

import { navigation } from "@/data/navigation";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  onSearch: () => void;
}

export default function MobileMenu({
  open,
  onClose,
  onSearch,
}: MobileMenuProps) {
  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const [expanded, setExpanded] =
    useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    }

    if (!open && dialog.open) {
      dialog.close();
    }

    if (!open) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [open]);

  function toggle(label: string) {
    setExpanded((current) =>
      current === label ? null : label
    );
  }

  function closeNavigation() {
    setExpanded(null);
    onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="Mobile navigation"
      onCancel={(event) => {
        event.preventDefault();
        closeNavigation();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closeNavigation();
        }
      }}
      className="
        fixed
        inset-y-0
        left-0
        right-auto
        m-0
        h-dvh
        max-h-none
        w-full
        max-w-[480px]
        overflow-y-auto
        overscroll-contain
        bg-white
        p-0
        text-field-green
        backdrop:bg-field-black/50
      "
    >
      <div className="flex min-h-full flex-col">
        {/* Mobile menu header */}

        <div
          className="
            sticky
            top-0
            z-10
            flex
            items-center
            justify-between
            border-b
            border-field-border
            bg-white
            px-6
            py-4
          "
        >
          <Link
            href="/"
            onClick={closeNavigation}
            className="
              font-display
              text-[28px]
              leading-none
              tracking-[0.075em]
            "
          >
            FIELDWORK
          </Link>

          <button
            type="button"
            onClick={closeNavigation}
            aria-label="Close navigation"
            className="
              flex
              size-11
              items-center
              justify-center
              transition-colors
              hover:text-field-burgundy
            "
          >
            <X
              size={25}
              strokeWidth={1.5}
            />
          </button>
        </div>

        {/* Navigation content */}

        <div className="px-6 py-5">
          {/* Search */}

          <button
            type="button"
            onClick={() => {
              closeNavigation();
              onSearch();
            }}
            className="
              flex
              w-full
              items-center
              gap-4
              border-b
              border-field-border
              py-4
              text-left
              font-interface
              text-[17px]
              text-field-muted
              transition-colors
              hover:text-field-green
            "
          >
            <Search
              size={22}
              strokeWidth={1.5}
            />

            Find your equipment
          </button>

          {/* Categories */}

          <nav
            aria-label="Mobile categories"
            className="mt-4"
          >
            {navigation.map((item, index) => {
              const isExpanded =
                expanded === item.label;

              return (
                <div
                  key={item.label}
                  className="
                    border-b
                    border-field-border
                  "
                >
                  <div
                    className="
                      flex
                      items-center
                      justify-between
                      gap-3
                      py-4
                    "
                  >
                    <Link
                      href={item.href}
                      onClick={closeNavigation}
                      className="
                        flex-1
                        font-display
                        text-[29px]
                        font-normal
                        leading-tight
                        tracking-[-0.025em]
                        transition-colors
                        hover:text-field-burgundy
                      "
                    >
                      {item.label}
                    </Link>

                    {item.groups?.length ? (
                      <button
                        type="button"
                        onClick={() =>
                          toggle(item.label)
                        }
                        aria-label={`Toggle ${item.label}`}
                        aria-expanded={isExpanded}
                        aria-controls={`mobile-group-${index}`}
                        className="
                          flex
                          size-11
                          shrink-0
                          items-center
                          justify-center
                          transition-colors
                          hover:text-field-burgundy
                        "
                      >
                        {isExpanded ? (
                          <Minus
                            size={21}
                            strokeWidth={1.5}
                          />
                        ) : (
                          <Plus
                            size={21}
                            strokeWidth={1.5}
                          />
                        )}
                      </button>
                    ) : null}
                  </div>

                  {/* Expanded category directory */}

                  {item.groups?.length ? (
                    <div
                      id={`mobile-group-${index}`}
                      hidden={!isExpanded}
                      className="space-y-6 pb-7"
                    >
                      {item.groups.map((group) => (
                        <div key={group.title}>
                          <h3
                            className="
                              mb-3
                              font-interface
                              text-[18px]
                              font-medium
                            "
                          >
                            {group.title}
                          </h3>

                          <ul className="space-y-1">
                            {group.links.map((link) => (
                              <li key={link.label}>
                                <Link
                                  href={link.href}
                                  onClick={closeNavigation}
                                  className="
                                    block
                                    py-2
                                    font-interface
                                    text-[16px]
                                    leading-relaxed
                                    text-field-muted
                                    transition-colors
                                    hover:text-field-burgundy
                                  "
                                >
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}

                      <Link
                        href={item.href}
                        onClick={closeNavigation}
                        className="
                          inline-block
                          border-b
                          border-field-brass
                          pb-1
                          font-interface
                          text-[16px]
                          font-medium
                        "
                      >
                        Explore all {item.label.toLowerCase()}
                      </Link>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>

          {/* Client services */}

          <div
            className="
              flex
              flex-col
              gap-4
              py-8
              font-interface
              text-[17px]
            "
          >
            <Link
              href="/wishlist/"
              onClick={closeNavigation}
              className="hover:text-field-burgundy"
            >
              Saved equipment
            </Link>

            <Link
              href="/cart/"
              onClick={closeNavigation}
              className="hover:text-field-burgundy"
            >
              Shopping bag
            </Link>

            <Link
              href="/contact/"
              onClick={closeNavigation}
              className="hover:text-field-burgundy"
            >
              Contact us
            </Link>
          </div>
        </div>

        {/* Brand footer */}

        <div
          className="
            mt-auto
            bg-field-green
            px-6
            py-8
            text-white
          "
        >
          <p
            className="
              font-display
              text-[34px]
              font-normal
              leading-[1.15]
              tracking-[-0.025em]
            "
          >
            Built for the pursuit.
          </p>
        </div>
      </div>
    </dialog>
  );
}