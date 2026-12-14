
"use client";

// ========================================
// 1. IMPORTS
// ========================================

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

// Billeder til logo og navigation.
import logo from "../../assets/header/Logo.webp";
import bottomLine from "../../assets/header/bottom_line2.webp";

// ========================================
// 2. NAVIGATIONSLINKS
// ========================================

const links = [
  { name: "Home", href: "/" },
  { name: "Events", href: "/events" },
  { name: "Book Table", href: "/booking" },
  { name: "Contact Us", href: "/contact" },
];

// ========================================
// 3. HEADER COMPONENT
// ========================================

export default function Header({ home = false }) {
  const pathname = usePathname();

  // ========================================
  // 4. SKJUL GLOBAL HEADER PÅ FORSIDEN
  // ========================================

  // Den globale Header i layout.jsx skal ikke vises
  // på forsiden. Her placeres Header i stedet efter Hero.
  if (pathname === "/" && !home) {
    return null;
  }

  // ========================================
  // 5. HEADER
  // ========================================

  return (
    <header
      className={`${home ? "sticky top-0 z-40" : "relative"} w-full border-y border-[var(--color-primary)] bg-black text-white`}
    >
      {/* Dekorativt hjørne øverst til venstre. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-10 w-10 bg-[var(--color-primary)] [clip-path:polygon(0_0,100%_0,0_100%)]"
      />

      {/* Dekorativt hjørne nederst til højre. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-10 w-10 bg-[var(--color-primary)] [clip-path:polygon(100%_0,100%_100%,0_100%)]"
      />

      {/* ========================================
          6. HEADER NAVIGATION
      ======================================== */}

      <nav
        aria-label="Main navigation"
        className="container-content relative z-10 flex items-center justify-between gap-8 py-5 max-[700px]:px-10"
      >
        {/* LOGO */}

        <Link
          href="/"
          aria-label="Go to homepage"
          className="shrink-0"
        >
          <Image
            src={logo}
            alt="Night Club"
            className="h-10 w-auto object-contain"
            priority
          />
        </Link>

        {/* ========================================
            7. DESKTOP NAVIGATION
        ======================================== */}

        <ul className="ml-auto flex items-center gap-8 max-[700px]:hidden">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="group relative inline-block text-base font-medium uppercase transition-colors duration-300 hover:text-[var(--color-primary)] focus-visible:text-[var(--color-primary)]"
              >
                {link.name}

                {/* Dekorativ linje ved hover og tastaturfokus. */}
                <Image
                  src={bottomLine}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute top-full left-1/2 mt-1 w-[100px] max-w-none -translate-x-1/2 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                />
              </Link>
            </li>
          ))}
        </ul>

        {/* ========================================
            8. BURGERKNAP
        ======================================== */}

        <button
          type="button"
          className="ml-auto hidden cursor-pointer text-3xl leading-none max-[700px]:block"
          aria-label="Open menu"
          aria-controls="mobile-menu"
          popoverTarget="mobile-menu"
          popoverTargetAction="show"
        >
          ☰
        </button>
      </nav>

      {/* ========================================
          9. MOBILMENU – NATIVE POPOVER API
      ======================================== */}

      <aside
        id="mobile-menu"
        popover="auto"
        aria-label="Mobile menu"
        className="fixed inset-0 m-0 h-dvh w-screen max-w-none overflow-hidden border-0 bg-transparent p-0 text-white min-[701px]:hidden"
      >
        {/* BAGGRUND – KLIK FOR AT LUKKE */}

        <button
          type="button"
          aria-label="Close menu"
          popoverTarget="mobile-menu"
          popoverTargetAction="hide"
          className="absolute inset-0 h-full w-full cursor-default bg-black/50 backdrop-blur-sm"
        />

        {/* LUK-KNAP */}

        <button
          type="button"
          aria-label="Close menu"
          popoverTarget="mobile-menu"
          popoverTargetAction="hide"
          className="absolute top-6 right-8 z-20 flex h-11 w-11 cursor-pointer items-center justify-center text-4xl leading-none text-white transition-colors duration-300 hover:text-[var(--color-primary)]"
        >
          ×
        </button>

        {/* MOBIL NAVIGATION */}

        <nav
          aria-label="Mobile navigation"
          className="relative z-10 flex h-full items-center justify-center"
        >
          <ul className="flex flex-col items-center gap-8 text-center">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() =>
                    document.getElementById("mobile-menu")?.hidePopover()
                  }
                  className="text-xl font-medium uppercase transition-colors duration-300 hover:text-[var(--color-primary)] active:text-[var(--color-primary)] focus-visible:text-[var(--color-primary)]"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </header>
  );
}


