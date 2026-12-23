"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Menu,
  Search,
  ChevronDown,
} from "lucide-react";

import Container from "@/components/ui/Container";

import MegaMenu from "./MegaMenu";
import MobileMenu from "./MobileMenu";
import SearchOverlay from "./SearchOverlay";
import NavigationActions from "./NavigationActions";

import { navigation } from "@/data/navigation";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const pathname = usePathname();

  const [activeMenu, setActiveMenu] =
    useState<string | null>(null);

  const [mobileOpen, setMobileOpen] =
    useState(false);

  const [searchOpen, setSearchOpen] =
    useState(false);

  const closeTimer = useRef<
    ReturnType<typeof setTimeout> | null
  >(null);

  const navRef = useRef<HTMLDivElement>(null);

  const activeItem = navigation.find(
    (item) => item.label === activeMenu
  );

  function clearCloseTimer() {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }

  function closeMenu() {
    clearCloseTimer();
    setActiveMenu(null);
  }

  function openMenu(label: string) {
    clearCloseTimer();
    setActiveMenu(label);
  }

  function scheduleClose() {
    clearCloseTimer();

    closeTimer.current = setTimeout(() => {
      setActiveMenu(null);
    }, 180);
  }

  useEffect(() => {
    return () => {
      if (closeTimer.current) {
        clearTimeout(closeTimer.current);
      }
    };
  }, []);

  useEffect(() => {
    setActiveMenu(null);
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        clearCloseTimer();
        setActiveMenu(null);
      }
    }

    function handlePointerDown(event: PointerEvent) {
      if (
        navRef.current &&
        !navRef.current.contains(event.target as Node)
      ) {
        clearCloseTimer();
        setActiveMenu(null);
      }
    }

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    document.addEventListener(
      "pointerdown",
      handlePointerDown
    );

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown
      );

      document.removeEventListener(
        "pointerdown",
        handlePointerDown
      );
    };
  }, []);

  function handleSearch() {
    closeMenu();
    setMobileOpen(false);
    setSearchOpen(true);
  }

  function normalizePath(path: string) {
    return path.replace(/\/+$/, "") || "/";
  }

  return (
    <>
      <div
        ref={navRef}
        onMouseEnter={clearCloseTimer}
        onMouseLeave={scheduleClose}
        onBlur={(event) => {
          if (
            !event.currentTarget.contains(
              event.relatedTarget as Node | null
            )
          ) {
            closeMenu();
          }
        }}
        className="
          relative
          border-b
          border-field-border
          bg-white
          text-field-green
        "
      >
        <Container>
          {/* Main wordmark row */}

          <div
            onMouseEnter={closeMenu}
            className="
              grid
              h-[72px]
              grid-cols-[1fr_auto_1fr]
              items-center
              lg:h-[82px]
            "
          >
            {/* Search and mobile navigation */}

            <div className="flex min-w-0 items-center gap-1 sm:gap-3">
              <button
                type="button"
                onClick={() => {
                  closeMenu();
                  setMobileOpen(true);
                }}
                aria-label="Open navigation"
                aria-expanded={mobileOpen}
                className="
                  flex
                  size-9
                  shrink-0
                  items-center
                  justify-center
                  lg:hidden
                "
              >
                <Menu
                  size={23}
                  strokeWidth={1.5}
                />
              </button>

              <button
                type="button"
                onClick={handleSearch}
                aria-label="Open search"
                className="
                  inline-flex
                  min-h-10
                  shrink-0
                  items-center
                  gap-3
                  transition-colors
                  duration-300
                  hover:text-field-burgundy
                "
              >
                <Search
                  size={22}
                  strokeWidth={1.5}
                />

                <span
                  className="
                    hidden
                    font-interface
                    text-[16px]
                    font-medium
                    lg:block
                  "
                >
                  Search
                </span>
              </button>
            </div>

            {/* Centered wordmark */}

            <Link
              href="/"
              aria-label="FIELDWORK homepage"
              onClick={closeMenu}
              className="
                select-none
                whitespace-nowrap
                font-display
                text-[clamp(1.2rem,4.2vw,2rem)]
                font-normal
                leading-none
                tracking-[0.075em]
                lg:text-[clamp(2.5rem,3.4vw,3.15rem)]
                lg:tracking-[0.095em]
              "
            >
              FIELDWORK
            </Link>

            {/* Wishlist and shopping bag */}

            <div className="justify-self-end">
              <NavigationActions />
            </div>
          </div>

          {/* Desktop navigation */}

          <nav
            aria-label="Main navigation"
            className="
              hidden
              h-[54px]
              items-center
              justify-center
              gap-5
              border-t
              border-field-border
              lg:flex
              xl:gap-9
              2xl:gap-12
            "
          >
            {navigation.map((item) => {
              const hasGroups =
                Boolean(item.groups?.length);

              const isOpen =
                activeMenu === item.label;

              const currentPath =
                normalizePath(pathname);

              const itemPath =
                normalizePath(item.href);

              const isCurrent =
                currentPath === itemPath;

              const isActive =
                isCurrent ||
                (
                  itemPath !== "/" &&
                  currentPath.startsWith(
                    `${itemPath}/`
                  )
                );

              return (
                <div
                  key={item.label}
                  onMouseEnter={() => {
                    if (hasGroups) {
                      openMenu(item.label);
                    } else {
                      closeMenu();
                    }
                  }}
                  className={cn(
                    `
                      relative
                      flex
                      h-full
                      shrink-0
                      items-center
                      gap-1
                      transition-colors
                      duration-300

                      after:absolute
                      after:inset-x-0
                      after:bottom-0
                      after:h-[2px]
                      after:origin-left
                      after:bg-field-burgundy
                      after:transition-transform
                      after:duration-300
                    `,
                    isOpen || isActive
                      ? "text-field-burgundy after:scale-x-100"
                      : "after:scale-x-0 hover:after:scale-x-100"
                  )}
                >
                  {/* Direct category destination */}

                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={
                      isCurrent ? "page" : undefined
                    }
                    className="
                      flex
                      h-full
                      items-center
                      whitespace-nowrap
                      font-interface
                      text-[16px]
                      font-medium
                      tracking-[0.01em]
                      transition-colors
                      hover:text-field-burgundy
                      xl:text-[17px]
                    "
                  >
                    {item.label}
                  </Link>

                  {/* Independent dropdown control */}

                  {hasGroups && (
                    <button
                      type="button"
                      aria-label={`Toggle ${item.label} menu`}
                      aria-expanded={isOpen}
                      aria-controls={
                        isOpen
                          ? "desktop-mega-menu"
                          : undefined
                      }
                      onClick={() => {
                        if (isOpen) {
                          closeMenu();
                        } else {
                          openMenu(item.label);
                        }
                      }}
                      className="
                        flex
                        h-9
                        w-6
                        items-center
                        justify-center
                        transition-colors
                        hover:text-field-burgundy
                      "
                    >
                      <ChevronDown
                        size={13}
                        strokeWidth={1.6}
                        className={cn(
                          "transition-transform duration-300",
                          isOpen && "rotate-180"
                        )}
                      />
                    </button>
                  )}
                </div>
              );
            })}
          </nav>
        </Container>

        {/* Desktop mega menu */}

        {activeItem?.groups?.length ? (
          <MegaMenu
            item={activeItem}
            onClose={closeMenu}
          />
        ) : null}
      </div>

      {/* Mobile navigation */}

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onSearch={handleSearch}
      />

      {/* Search overlay */}

      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </>
  );
}