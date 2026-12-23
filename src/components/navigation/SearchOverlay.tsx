"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import type { FormEvent } from "react";

import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";

import Container from "@/components/ui/Container";
import { popularSearches } from "@/data/navigation";

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

export default function SearchOverlay({
  open,
  onClose,
}: SearchOverlayProps) {
  const router = useRouter();

  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      inputRef.current?.focus();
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

  function performSearch(value: string) {
    const term = value.trim();

    if (!term) return;

    onClose();
    setQuery("");

    router.push(
      `/shop/?search=${encodeURIComponent(term)}`
    );
  }

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    performSearch(query);
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="search-heading"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="
        fixed
        inset-0
        m-0
        h-dvh
        max-h-none
        w-full
        max-w-none
        overflow-y-auto
        bg-white
        p-0
        text-field-green
        backdrop:bg-field-black/60
      "
    >
      <Container>
        <div
          className="
            flex
            items-center
            justify-between
            border-b
            border-field-border
            py-7
          "
        >
          <span
            className="
              font-display
              text-2xl
              tracking-[0.12em]
              sm:text-3xl
            "
          >
            FIELDWORK
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="
              flex
              size-11
              items-center
              justify-center
              transition-transform
              duration-300
              hover:rotate-90
            "
          >
            <X size={25} strokeWidth={1.3} />
          </button>
        </div>

        <div
          className="
            mx-auto
            max-w-[1000px]
            py-16
            md:py-28
          "
        >
          <h2
            id="search-heading"
            className="
              font-display
              text-[clamp(2.75rem,6vw,5.5rem)]
              leading-none
              tracking-[-0.04em]
            "
          >
            Find your equipment.
          </h2>

          <form
            onSubmit={handleSubmit}
            className="
              mt-10
              flex
              items-center
              gap-4
              border-b
              border-field-green
              py-5
              md:mt-14
            "
          >
            <Search
              size={25}
              strokeWidth={1.3}
              className="shrink-0"
            />

            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(event) =>
                setQuery(event.target.value)
              }
              aria-label="Search equipment"
              placeholder="Search equipment, sports or materials"
              autoComplete="off"
              className="
                min-w-0
                flex-1
                bg-transparent
                font-interface
                text-base
                outline-none
                placeholder:text-field-muted/70
                focus-visible:outline-none
                md:text-2xl
              "
            />

            <button
              type="submit"
              disabled={!query.trim()}
              className="
                font-interface
                text-sm
                font-medium
                underline
                underline-offset-4
                disabled:opacity-35
              "
            >
              Search
            </button>
          </form>

          <div className="mt-14">
            <h3
              className="
                mb-6
                font-interface
                text-sm
                font-medium
              "
            >
              Popular searches
            </h3>

            <div
              className="
                grid
                grid-cols-1
                gap-x-12
                gap-y-5
                sm:grid-cols-2
                lg:grid-cols-3
              "
            >
              {popularSearches.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => performSearch(term)}
                  className="
                    w-fit
                    text-left
                    font-body
                    text-sm
                    text-field-muted
                    transition-colors
                    duration-300
                    hover:text-field-burgundy
                    hover:underline
                    hover:underline-offset-4
                  "
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </dialog>
  );
}