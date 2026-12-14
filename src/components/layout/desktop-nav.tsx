"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

// Slight overshoot so the lens settles like a liquid drop.
const EASE = "cubic-bezier(0.34, 1.3, 0.64, 1)";
const DURATION_MS = 500;
// How long the trailing edge waits before following the leading edge.
const TRAIL_MS = 90;

/**
 * The frosted link pill on desktop. A glass "lens" rests under the current
 * section's link and slides to whichever link is hovered or focused.
 */
export function DesktopNav({ className }: { className?: string }) {
  const listRef = useRef<HTMLUListElement>(null);
  const lensRef = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const previousTarget = useRef<number | null>(null);

  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const target = hovered ?? active;

  // The active link is the last section whose top has passed the middle of the
  // viewport, so sections without a nav link count toward the one above them.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const middle = window.innerHeight / 2;
      let current = 0;
      siteConfig.nav.forEach((link, index) => {
        const section = document.querySelector(link.href);
        if (section && section.getBoundingClientRect().top <= middle) {
          current = index;
        }
      });
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    frame = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Move the lens to the target link. Styles are set directly so each edge
  // can get its own transition delay.
  useLayoutEffect(() => {
    const list = listRef.current;
    const lens = lensRef.current;
    if (!list || !lens) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const place = (animate: boolean) => {
      const link = linkRefs.current[target];
      if (!link) return;

      if (animate) {
        const previous = previousTarget.current ?? target;
        // The edge in the direction of travel leads and the other trails,
        // which stretches the lens while it moves.
        const leftDelay = target > previous ? TRAIL_MS : 0;
        const rightDelay = target < previous ? TRAIL_MS : 0;
        lens.style.transition = [
          `left ${DURATION_MS}ms ${EASE} ${leftDelay}ms`,
          `right ${DURATION_MS}ms ${EASE} ${rightDelay}ms`,
          "transform 200ms ease",
          "opacity 200ms ease",
        ].join(", ");
      } else {
        lens.style.transition = "none";
      }

      lens.style.left = `${link.offsetLeft}px`;
      lens.style.right = `${list.clientWidth - link.offsetLeft - link.offsetWidth}px`;
      lens.style.opacity = "1";

      if (!animate) {
        // Apply the jump now, then restore transitions for the press effect.
        void lens.offsetWidth;
        lens.style.transition = "transform 200ms ease";
      }
    };

    place(previousTarget.current !== null && !reduceMotion);
    previousTarget.current = target;

    // Re-measure without animating when the pill resizes, for example after
    // the web font loads. Skip the callback that fires when observing starts.
    let observing = false;
    const observer = new ResizeObserver(() => {
      if (observing) place(false);
      observing = true;
    });
    observer.observe(list);
    return () => observer.disconnect();
  }, [target]);

  return (
    <ul
      ref={listRef}
      onMouseLeave={() => setHovered(null)}
      className={cn(
        "group/nav relative flex items-center gap-1 rounded-full bg-cream/60 p-1.5 shadow-sm ring-1 ring-forest/10 backdrop-blur-xl backdrop-saturate-150",
        className,
      )}
    >
      <span
        ref={lensRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-1.5 rounded-full bg-white/75 opacity-0 shadow-[0_1px_3px_rgb(30_52_24/0.15),inset_0_1px_0_rgb(255_255_255/0.9)] ring-1 ring-forest/10 group-has-[a:active]/nav:scale-[0.94]"
      />
      {siteConfig.nav.map((link, index) => (
        <li key={link.href}>
          <a
            ref={(node) => {
              linkRefs.current[index] = node;
            }}
            href={link.href}
            aria-current={index === active ? "location" : undefined}
            onMouseEnter={() => setHovered(index)}
            onFocus={() => setHovered(index)}
            onBlur={() => setHovered(null)}
            className={cn(
              "relative block rounded-full px-4 py-2 text-[15px] font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest",
              index === target ? "text-forest" : "text-forest/70",
            )}
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
