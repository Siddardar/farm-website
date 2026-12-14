"use client";

import { useEffect, useState } from "react";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { Brand } from "@/components/ui/brand";
import { ButtonLink } from "@/components/ui/button-link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { DesktopNav } from "./desktop-nav";

// Below this scroll position the bar stays transparent over the hero.
const TOP_ZONE_PX = 80;
// Ignore scroll movements smaller than this so the bar doesn't flicker.
const SCROLL_TOLERANCE_PX = 6;

/**
 * Transparent over the top of the hero. Further down the page it hides while
 * you scroll down and slides back in, with a frosted background, when you
 * scroll up. Below the `lg` breakpoint the links move into a full-screen menu.
 */
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [pastTop, setPastTop] = useState(false);
  const [scrollingDown, setScrollingDown] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setPastTop(y > TOP_ZONE_PX);
      if (y <= TOP_ZONE_PX) {
        setScrollingDown(false);
        lastY = y;
      } else if (Math.abs(y - lastY) > SCROLL_TOLERANCE_PX) {
        setScrollingDown(y > lastY);
        lastY = y;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    frame = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    // Close the menu if the window grows to the desktop layout.
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onResize = () => desktop.matches && setOpen(false);

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  const hidden = pastTop && scrollingDown && !open;
  // The frosted bar shows whenever the navbar is visible away from the top.
  const solid = pastTop && !hidden;

  return (
    // The header has no transform or backdrop filter, so the fixed mobile menu
    // inside it still covers the whole viewport.
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "pointer-events-auto relative z-10 transition-[translate,background-color,box-shadow] duration-300 ease-out",
          hidden && "-translate-y-full",
          solid &&
            !open &&
            "bg-cream/92 shadow-[0_1px_0_rgb(30_52_24/0.08),0_8px_24px_-12px_rgb(30_52_24/0.25)] backdrop-blur-xl",
        )}
      >
        <nav
          aria-label="Main"
          className={cn(
            "page-container flex items-center justify-between transition-[padding] duration-300 lg:grid lg:grid-cols-[1fr_auto_1fr]",
            solid ? "py-3" : "py-5",
          )}
        >
          <a href="#farm" onClick={close} className="justify-self-start">
            <Brand
              className={cn(
                "transition-colors",
                solid || open ? "text-forest" : "text-cream lg:text-forest",
              )}
            />
          </a>

          <DesktopNav className="hidden lg:flex" />

          <ButtonLink
            href="#contact"
            className={cn(
              "hidden justify-self-end lg:inline-flex",
              solid
                ? "shadow-none"
                : "bg-cream text-forest shadow-lg shadow-forest-deep/25 hover:bg-gold",
            )}
          >
            Visit Us
          </ButtonLink>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={cn(
              "-mr-2.5 grid size-11 place-items-center rounded-full transition-colors lg:hidden",
              solid || open ? "text-forest" : "text-cream",
            )}
          >
            <span className="relative block h-3.5 w-6">
              <span
                className={cn(
                  "absolute left-0 h-0.5 w-6 rounded-full bg-current transition-all duration-300",
                  open ? "top-1.5 rotate-45" : "top-0",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 h-0.5 w-6 rounded-full bg-current transition-all duration-300",
                  open ? "top-1.5 -rotate-45" : "top-3",
                )}
              />
            </span>
          </button>
        </nav>
      </div>

      <div
        id="mobile-menu"
        inert={!open}
        className={cn(
          "fixed inset-0 flex flex-col overflow-y-auto bg-cream px-6 pt-28 pb-[max(2.5rem,env(safe-area-inset-bottom))] transition duration-300 md:px-10 lg:hidden",
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0",
        )}
      >
        <ul className="divide-y divide-sand border-y border-sand">
          {siteConfig.nav.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={close}
                className="flex items-center justify-between py-5 font-serif text-3xl transition-colors hover:text-leaf"
              >
                {link.label}
                <ArrowIcon className="size-5 text-leaf" />
              </a>
            </li>
          ))}
        </ul>
        <ButtonLink
          href="#contact"
          size="md"
          onClick={close}
          className="mt-auto w-full"
        >
          Visit Us
        </ButtonLink>
      </div>
    </header>
  );
}
