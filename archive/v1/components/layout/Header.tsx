"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, Search, ShoppingBag, User, X, ArrowRight } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { concerns } from "@/lib/concerns";
import { Wordmark } from "@/components/ui/Wordmark";
import { showDemoToast } from "@/components/ui/DemoToast";

type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

const nav: NavItem[] = [
  { label: "Shop", href: "/shop" },
  {
    label: "Collections",
    href: "/collections",
    children: [
      { label: "All Collections", href: "/collections" },
      { label: "Dr. Kapiil’s", href: "/collections/dr-kapils" },
      { label: "Satyaa’s by Dr. Kapiil’s", href: "/collections/satyaas" },
    ],
  },
  {
    label: "Skin Concerns",
    href: "/skin-concerns",
    children: concerns.map((c) => ({ label: c.label, href: `/shop?concern=${c.slug}` })),
  },
  { label: "About", href: "/about" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Header() {
  const { count, openCart, ready } = useStore();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,box-shadow] duration-500 ${
        scrolled ? "bg-ivory shadow-[0_1px_0_rgb(37_34_29/0.06),0_8px_24px_-18px_rgb(37_34_29/0.35)]" : "bg-blush"
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between gap-4 md:h-[72px]">
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="-ml-2 grid h-11 w-11 place-items-center rounded-full text-ink lg:hidden"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={22} strokeWidth={1.6} />
          </button>
          <Link href="/" aria-label="Dr. Kapiil’s — home" className="shrink-0">
            <Wordmark className="text-[24px] md:text-[28px]" />
          </Link>
        </div>

        <nav ref={navRef} aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-10">
            {nav.map((item) => (
              <li
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && setOpenMenu(item.label)}
                onMouseLeave={() => item.children && setOpenMenu(null)}
              >
                {item.children ? (
                  <>
                    <button
                      type="button"
                      className="flex items-center gap-1.5 py-3 text-[15px] font-medium text-ink transition-colors hover:text-olive"
                      aria-expanded={openMenu === item.label}
                      aria-haspopup="true"
                      onClick={() => setOpenMenu((m) => (m === item.label ? null : item.label))}
                    >
                      {item.label}
                      <ChevronDown
                        size={15}
                        strokeWidth={1.8}
                        className={`transition-transform duration-300 ${openMenu === item.label ? "rotate-180" : ""}`}
                      />
                    </button>
                    <AnimatePresence>
                      {openMenu === item.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 4 }}
                          transition={{ duration: 0.28, ease }}
                          className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-1"
                        >
                          <ul className="min-w-60 rounded-[14px] border border-line/70 bg-ivory p-2 shadow-[0_18px_40px_-20px_rgb(37_34_29/0.35)]">
                            {item.children.map((c) => (
                              <li key={c.href}>
                                <Link
                                  href={c.href}
                                  className="block whitespace-nowrap rounded-[10px] px-4 py-2.5 text-[14.5px] text-ink-2 transition-colors hover:bg-ivory-2 hover:text-olive-dark"
                                >
                                  {c.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className={`py-3 text-[15px] font-medium transition-colors hover:text-olive ${
                      pathname.startsWith(item.href) ? "text-olive" : "text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="-mr-2 flex items-center gap-0.5 md:gap-2">
          <IconButton label="Search" onClick={() => setSearchOpen((s) => !s)} expanded={searchOpen}>
            <Search size={21} strokeWidth={1.6} />
          </IconButton>
          <Link
            href="/account"
            aria-label="Account"
            className="hidden h-11 w-11 place-items-center rounded-full text-ink transition-colors hover:bg-ivory-2 hover:text-olive sm:grid"
          >
            <User size={21} strokeWidth={1.6} />
          </Link>
          <IconButton label={`Shopping bag, ${count} ${count === 1 ? "item" : "items"}`} onClick={openCart}>
            <span className="relative">
              <ShoppingBag size={21} strokeWidth={1.6} />
              <AnimatePresence initial={false}>
                {ready && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.3, ease }}
                    className="absolute -right-2 -top-2 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-olive px-1 text-[10.5px] font-semibold leading-none text-white"
                    aria-hidden
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
          </IconButton>
        </div>
      </div>

      <AnimatePresence>{searchOpen && <SearchPanel onClose={() => setSearchOpen(false)} />}</AnimatePresence>
      <AnimatePresence>{mobileOpen && <MobileNav onClose={() => setMobileOpen(false)} />}</AnimatePresence>
    </header>
  );
}

function IconButton({
  label,
  onClick,
  expanded,
  children,
}: {
  label: string;
  onClick: () => void;
  expanded?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-expanded={expanded}
      onClick={onClick}
      className="grid h-11 w-11 place-items-center rounded-full text-ink transition-colors hover:bg-ivory-2 hover:text-olive"
    >
      {children}
    </button>
  );
}

function SearchPanel({ onClose }: { onClose: () => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => inputRef.current?.focus(), []);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Demo mode: search results page is not live yet
    showDemoToast();
  };

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.35, ease }}
      className="overflow-hidden border-t border-line/60 bg-ivory"
    >
      <form role="search" onSubmit={submit} className="container-x flex items-center gap-3 py-4">
        <Search size={20} strokeWidth={1.6} className="shrink-0 text-ink-2" aria-hidden />
        <label htmlFor="site-search" className="sr-only">
          Search products
        </label>
        <input
          ref={inputRef}
          id="site-search"
          name="q"
          type="search"
          placeholder="Search products or collections"
          className="h-11 w-full bg-transparent text-[16px] text-ink placeholder:text-ink-2/70 focus:outline-none"
        />
        <button type="submit" className="btn-olive group min-h-10 px-4 py-2 text-[14px]">
          Search <ArrowRight size={16} className="cta-arrow" aria-hidden />
        </button>
        <button type="button" onClick={onClose} aria-label="Close search" className="grid h-10 w-10 place-items-center rounded-full hover:bg-ivory-2">
          <X size={19} strokeWidth={1.6} />
        </button>
      </form>
    </motion.div>
  );
}

function MobileNav({ onClose }: { onClose: () => void }) {
  const [expanded, setExpanded] = useState<string | null>("Collections");
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => closeRef.current?.focus(), []);

  return (
    <div className="fixed inset-0 z-50 lg:hidden" id="mobile-nav" role="dialog" aria-modal="true" aria-label="Menu">
      <motion.div
        className="absolute inset-0 bg-ink/35"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
      />
      <motion.nav
        aria-label="Mobile"
        className="absolute inset-y-0 left-0 flex w-[86%] max-w-[380px] flex-col bg-ivory shadow-2xl"
        initial={{ x: "-100%" }}
        animate={{ x: 0 }}
        exit={{ x: "-100%" }}
        transition={{ duration: 0.45, ease }}
      >
        <div className="flex h-16 items-center justify-between border-b border-line/70 px-5">
          <Wordmark className="text-[24px]" />
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close menu" className="-mr-2 grid h-11 w-11 place-items-center rounded-full">
            <X size={22} strokeWidth={1.6} />
          </button>
        </div>
        <ul className="flex-1 overflow-y-auto px-5 py-4">
          {nav.map((item) => (
            <li key={item.label} className="border-b border-line/60">
              {item.children ? (
                <>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between py-4 text-left font-serif text-[22px]"
                    aria-expanded={expanded === item.label}
                    onClick={() => setExpanded((x) => (x === item.label ? null : item.label))}
                  >
                    {item.label}
                    <ChevronDown size={18} strokeWidth={1.6} className={`transition-transform duration-300 ${expanded === item.label ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {expanded === item.label && (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease }}
                        className="overflow-hidden"
                      >
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} onClick={onClose} className="block py-2.5 pl-1 text-[15.5px] text-ink-2 hover:text-olive">
                              {c.label}
                            </Link>
                          </li>
                        ))}
                        <li className="h-3" aria-hidden />
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </>
              ) : (
                <Link href={item.href} onClick={onClose} className="block py-4 font-serif text-[22px]">
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
        <div className="flex gap-3 border-t border-line/70 p-5">
          <Link href="/account" onClick={onClose} className="btn-outline flex-1">
            <User size={18} strokeWidth={1.6} /> Account
          </Link>
          <Link href="/wishlist" onClick={onClose} className="btn-outline flex-1">
            Wishlist
          </Link>
        </div>
      </motion.nav>
    </div>
  );
}
