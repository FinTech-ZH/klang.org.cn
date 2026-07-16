"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Search, X } from "lucide-react";
import CityUMark from "@/components/ui/CityUMark";
import ThemeSwitcher from "@/components/theme/ThemeSwitcher";
import { navigation, site } from "@/theme";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 z-50 w-full border-b bg-header backdrop-blur-md transition-shadow ${
          scrolled ? "border-header-border shadow-sm" : "border-header-border/80"
        }`}
      >
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="logo-title">
            <CityUMark className="h-8 w-8" />
            <span>
              {site.logo.text} <span className="text-accent-500">·</span> AI
            </span>
          </Link>

          <nav className="hidden gap-0.5 md:flex">
            {navigation.links.map((link) => {
              const className =
                "rounded-lg px-3.5 py-2 text-sm font-medium text-muted transition-colors hover:bg-brand-50 hover:text-foreground";
              if ("external" in link && link.external) {
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className={className}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                  </a>
                );
              }
              return (
                <Link key={link.href} href={link.href} className={className}>
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-0.5">
            <ThemeSwitcher />
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="rounded-lg p-2 text-muted hover:bg-brand-50 hover:text-foreground"
              aria-label="搜索"
            >
              <Search className="h-5 w-5" />
            </button>
            <Link href={navigation.creator.href} className="hidden creator-btn md:inline-flex">
              {navigation.creator.label}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="rounded-lg p-2 text-muted hover:bg-brand-50 md:hidden"
              aria-label="菜单"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-brand-100 bg-card md:hidden">
            <div className="space-y-0.5 px-3 py-2">
              {navigation.links.map((link) => {
                const className =
                  "block rounded-lg px-3 py-2.5 text-sm text-foreground hover:bg-brand-50";
                if ("external" in link && link.external) {
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      className={className}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </a>
                  );
                }
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={className}
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href={navigation.creator.href}
                className="creator-btn mt-2 block text-center"
                onClick={() => setMobileOpen(false)}
              >
                {navigation.creator.label}
              </Link>
            </div>
          </div>
        )}
      </header>

      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-overlay p-4 pt-24"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-brand-100 bg-card p-5 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-foreground">{navigation.search.title}</h3>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="text-muted hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-400" />
              <input
                type="search"
                placeholder={navigation.search.placeholder}
                className="w-full rounded-xl border border-brand-200 bg-surface py-2.5 pl-9 pr-4 text-sm text-foreground outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-400/30"
              />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {navigation.search.hotTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-brand-100 bg-brand-50 px-2.5 py-1 text-xs text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
