import { ButtonLink } from "@/components/ui/button-link";

export function CallToAction() {
  return (
    <section className="bg-forest">
      <div className="page-container py-20 text-center md:py-25">
        <h2 className="mb-4 font-serif text-4xl text-gold md:text-[44px]">
          From our soil to your table
        </h2>
        <p className="mx-auto mb-9 max-w-[500px] text-base leading-[1.65] text-sage md:text-[17px]">
          Get notified when our seasonal produce is ready, and be the first to
          taste the harvest.
        </p>
        <ButtonLink
          href="#contact"
          variant="gold"
          size="lg"
          className="w-full sm:w-auto"
        >
          Get Notified
        </ButtonLink>
      </div>
    </section>
  );
}
