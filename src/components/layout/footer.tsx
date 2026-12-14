import { Brand } from "@/components/ui/brand";
import { siteConfig } from "@/config/site";

const quickLinks = [
  { label: "Home", href: "#farm" },
  { label: "About us", href: "#about" },
  { label: "Our produce", href: "#produce" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer id="contact" className="bg-forest-deep text-lichen">
      <div className="page-container pt-14 pb-[max(3.5rem,env(safe-area-inset-bottom))]">
        <div className="mb-12 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 md:gap-12">
          <div className="col-span-2 md:col-span-1">
            <div className="mb-4">
              <Brand className="gap-2.5 text-lg text-cream" logoClassName="h-8" />
            </div>
            <p className="max-w-sm text-sm leading-relaxed">
              [YOUR FARM TAGLINE] — a brief line about your farm&apos;s mission.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xs font-semibold tracking-[2px] text-gold uppercase">
              Quick links
            </h2>
            <ul className="flex flex-col gap-1 text-sm">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="inline-block py-1 transition-colors hover:text-cream"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-3 text-xs font-semibold tracking-[2px] text-gold uppercase">
              Get in touch
            </h2>
            <address className="flex flex-col gap-1 text-sm not-italic [&>span]:py-1">
              <span>[YOUR ADDRESS]</span>
              <span>[YOUR PHONE]</span>
              <span>[YOUR EMAIL]</span>
            </address>
          </div>
        </div>

        <p className="border-t border-pine pt-6 text-[13px] text-olive">
          © 2026 {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
