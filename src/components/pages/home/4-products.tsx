import Image, { type StaticImageData } from "next/image";
import riceCloseup from "@/assets/photos/rice-closeup.jpg";
import ripeMangoes from "@/assets/photos/ripe-mangoes.jpg";
import { ArrowIcon } from "@/components/ui/arrow-icon";

type Product = {
  name: string;
  description: string;
  image: StaticImageData;
  alt: string;
};

const products: Product[] = [
  {
    name: "Premium rice",
    description:
      "Carefully cultivated and sun-dried. Our rice varieties offer exceptional flavor and texture. Available in [YOUR VARIETIES].",
    image: riceCloseup,
    alt: "Close-up of ripening rice grains on the stalk",
  },
  {
    name: "Fresh mangoes",
    description:
      "Sweet, juicy, and naturally ripened on the tree. Hand-picked at peak ripeness during [YOUR HARVEST SEASON].",
    image: ripeMangoes,
    alt: "A pile of freshly picked ripe mangoes",
  },
];

export function Products() {
  return (
    <section id="produce" className="bg-cream">
      <div className="page-container py-20 md:py-25">
        <header className="mb-10 text-center md:mb-14">
          <span className="eyebrow text-leaf">What We Grow</span>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl">From our fields</h2>
        </header>

        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          {products.map((product) => (
            <article
              key={product.name}
              className="group overflow-hidden rounded-2xl bg-wheat"
            >
              <div className="relative aspect-16/10 overflow-hidden bg-sand">
                <Image
                  src={product.image}
                  alt={product.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  placeholder="blur"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-6 md:p-8">
                <h3 className="mb-3 font-serif text-[28px]">{product.name}</h3>
                <p className="mb-5 text-[15px] leading-[1.65] text-olive">
                  {product.description}
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-1.5 py-1 text-sm font-semibold text-leaf transition-colors hover:text-forest"
                >
                  Learn more <ArrowIcon className="size-3" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
