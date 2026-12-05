"use client";

import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";

import { profile } from "@/data/profile";
import { t } from "@/data/translations";
import { cn } from "@/lib/cn";
import { type Locale, setLocale, useDocumentLocale, useLocale } from "@/lib/useLocale";
import { setTheme, useTheme } from "@/lib/useTheme";

const navHrefs = [
  "#experience",
  "#projects",
  "#learning",
  "#skills",
  "#about",
  "#contact",
] as const;

const sectionIds = navHrefs.map((href) => href.slice(1));

/** Language names stay in their own language, whatever the current locale. */
const languages: readonly {
  readonly locale: Locale;
  readonly short: string;
  readonly name: string;
  readonly htmlLang: string;
}[] = [
  { locale: "pt-br", short: "PT", name: "Português", htmlLang: "pt-BR" },
  { locale: "en", short: "EN", name: "English", htmlLang: "en" },
];

function LanguageSwitch({ locale, label }: { readonly locale: Locale; readonly label: string }) {
  return (
    <div
      role="group"
      aria-label={label}
      // 1px inset on phones so the pill (40px buttons) matches the 44px
      // theme and menu buttons beside it.
      className="inline-flex items-center rounded-full border border-chip p-px md:p-0.5"
    >
      {languages.map((language) => {
        const active = language.locale === locale;

        return (
          <button
            key={language.locale}
            type="button"
            lang={language.htmlLang}
            aria-label={language.name}
            aria-pressed={active}
            onClick={() => setLocale(language.locale)}
            className={cn(
              "inline-flex h-10 min-w-10 items-center justify-center rounded-full px-2.5 font-mono text-xs md:h-8 md:min-w-8",
              "transition-colors",
              active
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {language.short}
          </button>
        );
      })}
    </div>
  );
}

function ThemeToggle({ toDark, toLight }: { readonly toDark: string; readonly toLight: string }) {
  const theme = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? toLight : toDark}
      className={cn(
        "group/theme inline-flex size-11 items-center justify-center rounded-full border border-chip md:size-9",
        "text-muted-foreground transition-colors hover:text-foreground",
      )}
    >
      {isDark ? (
        <Sun
          size={18}
          aria-hidden
          className="transition-transform duration-500 ease-soft group-hover/theme:rotate-45"
        />
      ) : (
        <Moon
          size={18}
          aria-hidden
          className="transition-transform duration-500 ease-soft group-hover/theme:-rotate-12"
        />
      )}
    </button>
  );
}

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

/**
 * Id of the section being read: the one crossing a thin line 35% down the
 * viewport, so a section only takes over once its heading has scrolled
 * well into view (and right after a nav click lands on it). Null while the
 * hero is on screen. Once the footer is fully visible the last section wins, since a
 * short final section may never reach the band.
 */
function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const visible = new Set<string>();
    let atBottom = false;

    const update = (): void => {
      setActive(
        atBottom ? (ids[ids.length - 1] ?? null) : (ids.find((id) => visible.has(id)) ?? null),
      );
    };

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        update();
      },
      { rootMargin: "-35% 0px -64% 0px" },
    );
    for (const id of ids) {
      const section = document.getElementById(id);
      if (section) sectionObserver.observe(section);
    }

    const footerObserver = new IntersectionObserver(
      ([entry]) => {
        atBottom = entry?.isIntersecting ?? false;
        update();
      },
      { threshold: 1 },
    );
    const footer = document.querySelector("footer");
    if (footer) footerObserver.observe(footer);

    return () => {
      sectionObserver.disconnect();
      footerObserver.disconnect();
    };
  }, [ids]);

  return active;
}

export function Navbar() {
  const locale = useLocale();
  const texts = t(locale);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const activeSection = useActiveSection(sectionIds);
  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > 8,
    () => false,
  );
  const navItems = navHrefs.map((href) => ({
    href,
    label: texts.nav[href.slice(1) as keyof typeof texts.nav],
  }));

  useDocumentLocale(locale);

  const closeMenu = (): void => setMenuOpen(false);

  return (
    // Sticky with a solid background (no blur). It keeps a constant height so
    // the page never jumps; only the bottom hairline appears once scrolled.
    <header
      className={cn(
        "sticky top-0 z-40 -mx-5 border-b bg-background px-5 transition-colors duration-300",
        scrolled || menuOpen ? "border-rule" : "border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-[720px] items-center justify-between gap-4 md:h-18">
        <a
          href="#top"
          className="text-[17px] font-semibold tracking-[-0.01em] md:shrink-0 md:whitespace-nowrap"
        >
          {profile.name}
        </a>

        <div className="flex items-center gap-2 md:gap-3">
          <nav
            aria-label={texts.menu.label}
            className="hidden items-center text-[15px] md:-mx-2 md:flex"
          >
            {navItems.map((link) => {
              const current = link.href.slice(1) === activeSection;

              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={current ? "location" : undefined}
                  className={cn(
                    // Every link carries the pill's padding and border so the
                    // row never shifts when the highlight moves.
                    "inline-flex h-8 items-center rounded-full border px-2 transition-colors duration-300 hover:text-foreground",
                    current
                      ? "border-chip bg-media text-foreground"
                      : "border-transparent text-muted-foreground",
                  )}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <span aria-hidden className="hidden h-5 w-px bg-rule md:block" />

          <LanguageSwitch locale={locale} label={texts.language.groupLabel} />
          <ThemeToggle toDark={texts.theme.toDark} toLight={texts.theme.toLight} />

          <button
            type="button"
            aria-label={texts.menu.label}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex size-11 items-center justify-center rounded-full border border-chip text-foreground md:hidden"
          >
            {menuOpen ? (
              <X size={20} aria-hidden />
            ) : (
              <Menu size={20} aria-hidden />
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-nav"
          aria-label={texts.menu.label}
          // The last item has no rule of its own: the header's bottom hairline
          // closes the list, instead of two lines 16px apart.
          className="mx-auto flex max-h-[calc(100dvh-4rem)] max-w-[720px] flex-col overflow-y-auto border-t border-rule md:hidden"
        >
          {navItems.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="flex min-h-[52px] items-center justify-between border-b border-rule text-lg last:border-b-0"
            >
              {link.label}
              <span aria-hidden className="text-muted-foreground">
                →
              </span>
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
