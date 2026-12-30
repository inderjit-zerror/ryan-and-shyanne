"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import NavLink from "@/components/ui/NavLink";
import { navigation } from "@/config/site";
import { cn } from "@/utils/cn";
import { isActivePath } from "@/utils/url";

/** Full-screen menu under the header on phones; holds the page still while open */
export default function MobileMenu({ open, onClose }) {
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;

    window.lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKeyDown = (event) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.lenis?.start();
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <div
      id="mobile-menu"
      inert={!open}
      data-lenis-prevent
      className={cn(
        "fixed inset-x-0 top-header bottom-0 z-40 flex flex-col items-center justify-center gap-stack overflow-y-auto bg-paper px-gutter py-section text-center transition-[opacity,visibility] duration-500 ease-out-expo md:hidden",
        open ? "visible opacity-100" : "invisible opacity-0",
      )}
    >
      <nav aria-label="Mobile">
        <ul className="flex flex-col gap-7">
          {navigation.main.map((item) => (
            <li key={item.href}>
              <NavLink
                href={item.href}
                onClick={onClose}
                aria-current={isActivePath(pathname, item.href) ? "page" : undefined}
                className="h5 block text-ink uppercase aria-[current=page]:text-accent"
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {navigation.cta && (
        <NavLink
          href={navigation.cta.href}
          onClick={onClose}
          className="inline-flex h-12 min-w-40 items-center justify-center border border-accent px-8 text-cta text-accent"
        >
          {navigation.cta.label}
        </NavLink>
      )}
    </div>
  );
}
