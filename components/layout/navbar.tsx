"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, X, ChevronDown, ArrowRight } from "lucide-react";
import { mainNavigation } from "@/constants/navigation";
import { siteConfig } from "@/constants/site";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-media-query";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();
  const isMobile = useIsMobile();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveMenu(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-500",
          scrolled ? "glass-strong shadow-sm" : "bg-transparent"
        )}
      >
        <nav
          className="container-wide flex h-[var(--navbar-height)] items-center justify-between"
          aria-label="Main navigation"
        >
          <Link
            href="/"
            className="text-lg font-semibold tracking-tight text-foreground transition-opacity hover:opacity-70"
            aria-label={`${siteConfig.name} home`}
          >
            {siteConfig.name}
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {mainNavigation.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && setActiveMenu(item.label)}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "inline-flex items-center gap-1 px-3 py-2 text-sm text-text-secondary rounded-lg transition-colors hover:text-foreground",
                    pathname.startsWith(item.href) && item.href !== "/" && "text-foreground"
                  )}
                >
                  {item.label}
                  {item.children && <ChevronDown className="h-3 w-3 opacity-50" />}
                </Link>

                <AnimatePresence>
                  {item.children && activeMenu === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 pt-2"
                    >
                      <div className="glass-strong rounded-2xl p-4 shadow-xl min-w-[280px]">
                        <p className="text-caption px-3 pb-2">{item.description}</p>
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="flex flex-col gap-0.5 rounded-xl px-3 py-2.5 transition-colors hover:bg-muted"
                          >
                            <span className="text-sm font-medium">{child.label}</span>
                            {child.description && (
                              <span className="text-caption">{child.description}</span>
                            )}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSearchOpen(true)}
              aria-label="Open search"
            >
              <Search className="h-4 w-4" />
            </Button>
            <ThemeToggle className="hidden sm:flex" />
            <Button asChild className="hidden md:inline-flex" magnetic>
              <Link href="/contact">
                Get in touch
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl lg:hidden"
            style={{ top: "var(--navbar-height)" }}
          >
            <motion.nav
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              className="container-wide flex flex-col gap-2 py-8"
              aria-label="Mobile navigation"
            >
              {mainNavigation.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={item.href}
                    className="block py-3 text-2xl font-medium tracking-tight"
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="ml-4 flex flex-col gap-1 pb-2">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="py-1.5 text-sm text-muted-foreground hover:text-foreground"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
              <div className="mt-6 flex items-center gap-4">
                <ThemeToggle />
                <Button asChild className="flex-1">
                  <Link href="/contact">Get in touch</Link>
                </Button>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search overlay placeholder — wired to CommandPalette */}
      {searchOpen && (
        <SearchOverlay onClose={() => setSearchOpen(false)} />
      )}
    </>
  );
}

function SearchOverlay({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center pt-[20vh] bg-background/80 backdrop-blur-sm" onClick={onClose}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: -10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="glass-strong w-full max-w-lg rounded-2xl p-2 shadow-2xl mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3">
          <Search className="h-5 w-5 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search pages, articles, projects…"
            className="flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
            autoFocus
            aria-label="Search"
          />
          <kbd className="hidden sm:inline-flex h-6 items-center rounded-md border border-border px-2 text-xs text-muted-foreground">
            ESC
          </kbd>
        </div>
        <div className="border-t border-border-subtle px-4 py-3">
          <p className="text-caption">Quick links</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {["/blog", "/portfolio", "/services", "/contact"].map((href) => (
              <Link
                key={href}
                href={href}
                onClick={onClose}
                className="rounded-full bg-muted px-3 py-1 text-xs hover:bg-surface-2 transition-colors"
              >
                {href}
              </Link>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
