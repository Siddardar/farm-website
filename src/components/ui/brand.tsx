import Image from "next/image";
import logo from "@/assets/logo.svg";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** The logo mark with the farm name beside it. Text color comes from `className`. */
export function Brand({
  className,
  logoClassName,
}: {
  className?: string;
  logoClassName?: string;
}) {
  return (
    <span
      className={cn("inline-flex items-center gap-3 font-serif text-xl", className)}
    >
      <Image src={logo} alt="" className={cn("h-10 w-auto", logoClassName)} />
      {siteConfig.name}
    </span>
  );
}
