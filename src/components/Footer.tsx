"use client";

import { Arrow } from "@/components/ui/Arrow";
import { profile } from "@/data/profile";
import { t } from "@/data/translations";
import { cn } from "@/lib/cn";
import { inlineLink } from "@/lib/styles";
import { useLocale } from "@/lib/useLocale";

export function Footer() {
  const locale = useLocale();
  const texts = t(locale).footer;
  const year = new Date().getFullYear();

  return (
    <footer className="mx-auto flex max-w-[720px] flex-wrap justify-between gap-3 pt-6 pb-14 font-mono text-xs text-muted-foreground">
      <p>
        © {year} {profile.name}. {texts.rights}
      </p>
      {/* Padding offset by negative margin: a ~40px touch target on phones
          without moving the text. */}
      <a href="#top" className={cn(inlineLink, "-my-3 py-3 md:my-0 md:py-0")}>
        {texts.backToTop} <Arrow direction="up" />
      </a>
    </footer>
  );
}
