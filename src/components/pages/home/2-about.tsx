import Image from "next/image";
import farmerInField from "@/assets/photos/farmer-rice-field.jpg";
import { ButtonLink } from "@/components/ui/button-link";

export function About() {
  return (
    <section id="about" className="bg-forest">
      <div className="page-container flex flex-col gap-12 py-20 md:py-25 lg:flex-row lg:items-center lg:gap-16">
        <div className="flex flex-col items-start gap-6 lg:flex-1">
          <span className="eyebrow text-gold">About Us</span>
          <h2 className="font-serif text-[2.5rem] leading-[1.1] text-gold md:text-[52px]">
            Growing nature&apos;s finest, for you
          </h2>
          <p className="text-base leading-[1.7] text-sage md:text-[17px]">
            [YOUR FARM STORY] — Share your family&apos;s history with the land.
            How many generations have farmed here, what makes your soil and
            climate special, and why your rice and mangoes taste different from
            anything else.
          </p>
          <ButtonLink href="#" variant="outline">
            Read More
          </ButtonLink>
        </div>

        <div className="relative aspect-4/3 overflow-hidden rounded-xl bg-moss lg:flex-1">
          <Image
            src={farmerInField}
            alt="A farmer standing at the edge of a green rice paddy"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            placeholder="blur"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
