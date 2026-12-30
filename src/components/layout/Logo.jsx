import Image from "next/image";
import { Link } from "next-view-transitions";
import { siteConfig } from "@/config/site";
import { cn } from "@/utils/cn";

/** The S&R monogram (public/logo.svg, the green one from the brand guide), linking home */
export default function Logo({ className, onClick }) {
  return (
    <Link href="/" onClick={onClick} className={cn("inline-flex shrink-0 items-center", className)}>
      <Image
        src={siteConfig.logo}
        alt={`${siteConfig.name} — home`}
        width={61}
        height={72}
        className="h-12 w-auto md:h-18"
        unoptimized
        priority
      />
    </Link>
  );
}
