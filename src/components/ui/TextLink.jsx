import { Link } from "next-view-transitions";
import { cn } from "@/utils/cn";
import { isExternal } from "@/utils/url";

/** An underlined link inside running text: a page, a website (new tab), mailto: or tel: */
export default function TextLink({ href, className, children }) {
  const classes = cn(
    "underline decoration-muted/70 decoration-1 underline-offset-4 transition-colors duration-300 hover:text-accent hover:decoration-accent",
    className,
  );

  if (!isExternal(href)) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={classes}
      {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
