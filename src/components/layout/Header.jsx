"use client";

import { RiCloseLine, RiMenuLine } from "@remixicon/react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "@/components/layout/Logo";
import MobileMenu from "@/components/layout/MobileMenu";
import NavLink from "@/components/ui/NavLink";
import { navigation } from "@/config/site";
import useScrollDirection from "@/hooks/useScrollDirection";
import { cn } from "@/utils/cn";
import { isActivePath } from "@/utils/url";

/** Tucks away while scrolling down, comes back on the way up. Set to false to keep it in place. */
const HIDE_ON_SCROLL = true;

/*
 * Logo, three links and the RSVP button, spread evenly over a hairline rule. On the landing
 * page it waits behind the flowers and arrives with the rest of the content — that part is CSS,
 * keyed on [data-site-header] (see "Landing" in globals.css).
 */
export default function Header() {
  const pathname = usePathname();
  const direction = useScrollDirection();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  const hidden = HIDE_ON_SCROLL && direction === "down" && !menuOpen;
  const current = (href) => (isActivePath(pathname, href) ? "page" : undefined);

  return (
    <>
      <header
        data-site-header
        className={cn(
          "fixed inset-x-0 top-0 z-50 h-header border-b border-line bg-paper transition-[translate,opacity,visibility] duration-1000 ease-out-expo",
          hidden && "-translate-y-full",
        )}
      >
        <div className="container flex h-full items-center justify-between">
          <Logo onClick={closeMenu} />

          <nav aria-label="Main" className="flex-1 pl-44 max-md:hidden">
            <ul className="flex items-center justify-between">
              {navigation.main.map((item) => (
                <li key={item.href}>
                  <NavLink
                    href={item.href}
                    aria-current={current(item.href)}
                    className="text-cta text-ink transition-colors duration-300 hover:text-accent aria-[current=page]:font-normal aria-[current=page]:text-accent"
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
              {navigation.cta && (
                <li>
                  <NavLink
                    href={navigation.cta.href}
                    aria-current={current(navigation.cta.href)}
                    className="inline-flex h-9 min-w-25 items-center justify-center border border-muted/60 px-5 text-cta text-ink transition-colors duration-300 hover:border-accent hover:text-accent aria-[current=page]:border-accent aria-[current=page]:text-accent"
                  >
                    {navigation.cta.label}
                  </NavLink>
                </li>
              )}
            </ul>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="-mr-2 center size-11 text-accent md:hidden"
          >
            {menuOpen ? <RiCloseLine size={26} aria-hidden /> : <RiMenuLine size={26} aria-hidden />}
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </header>

      {/* A sibling, not a child: a transformed header would trap a fixed panel inside it */}
      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}
