import Image from "next/image";
import mangoTree from "@/assets/photos/mango-tree.jpg";
import { ButtonLink } from "@/components/ui/button-link";

/**
 * Fills the viewport, with the navbar laid over it. On desktop the photo takes
 * the right half, as in the mockup. Below `lg` the photo fills the whole hero
 * behind shaded, light-colored copy.
 */
export function Hero() {
  return (
    <section
      id="farm"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-forest-deep lg:bg-cream"
    >
      <div className="absolute inset-0 -z-10 lg:left-auto lg:w-[52%]">
        <Image
          src={mangoTree}
          alt="Ripening mangoes hanging among the leaves of a mango tree"
          fill
          sizes="(min-width: 1024px) 52vw, 100vw"
          placeholder="blur"
          preload
          fetchPriority="high"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-b from-forest-deep/70 via-forest-deep/15 to-forest-deep/95 lg:hidden" />
      </div>

      <div className="page-container flex flex-1 flex-col justify-end pt-24 pb-10 sm:pb-16 lg:justify-center lg:pt-28 lg:pb-16">
        <div className="flex flex-col items-start gap-6 lg:w-1/2 lg:gap-7 lg:pr-8">
          <h1 className="font-serif text-[clamp(3.5rem,min(19vw,11svh),7.5rem)] leading-[0.95] tracking-[-2px] text-cream lg:text-[clamp(4.5rem,min(9vw,12svh),7.5rem)] lg:text-forest">
            Fresh
            <br />
            from
            <br />
            the
            <br />
            farm.
          </h1>
          <p className="max-w-[400px] text-base leading-relaxed text-cream/85 sm:text-[17px] lg:text-olive">
            Premium rice and mangoes from farms you can know and trust.
            Generations of care in every harvest.
          </p>
          <ButtonLink
            href="#about"
            size="md"
            className="bg-gold text-forest hover:bg-cream lg:bg-forest lg:text-cream lg:hover:bg-leaf"
          >
            Explore the Farm
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
