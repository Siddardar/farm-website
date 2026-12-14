import { cn } from "@/lib/utils";
import { ArrowIcon } from "./arrow-icon";

const variants = {
  dark: "bg-forest text-cream hover:bg-leaf",
  gold: "bg-gold text-forest hover:bg-cream",
  outline: "border-[1.5px] border-gold text-gold hover:bg-gold hover:text-forest",
};

const sizes = {
  sm: "px-7 py-3 text-sm [&_svg]:size-3.5",
  md: "px-8 py-3.5 text-[15px] [&_svg]:size-4",
  lg: "px-10 py-4 text-base [&_svg]:size-4",
};

export function ButtonLink({
  href,
  variant = "dark",
  size = "sm",
  className,
  children,
  ...props
}: React.ComponentProps<"a"> & {
  href: string;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
}) {
  return (
    <a
      href={href}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-colors",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
      <ArrowIcon className="transition-transform group-hover:translate-x-0.5" />
    </a>
  );
}
