import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/pages/home/1-hero";
import { About } from "@/components/pages/home/2-about";
import { Stats } from "@/components/pages/home/3-stats";
import { Products } from "@/components/pages/home/4-products";
import { CallToAction } from "@/components/pages/home/5-cta";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Stats />
        <Products />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
