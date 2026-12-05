"use client";

import Image from "next/image";

import { Arrow } from "@/components/ui/Arrow";
import { profile } from "@/data/profile";
import { t } from "@/data/translations";
import { cn } from "@/lib/cn";
import { externalLinkProps, inlineLink } from "@/lib/styles";
import { useLocale } from "@/lib/useLocale";

/**
 * On phones each link gets vertical padding so it is a ~40px touch target;
 * the row's smaller top margin keeps the text where it was.
 */
const heroLink = cn(inlineLink, "py-2 md:py-0");

export function Hero() {
  const locale = useLocale();
  const texts = t(locale);

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="mx-auto flex max-w-[720px] flex-col gap-7 pt-6 pb-14 md:pt-16 md:pb-[72px]"
    >
      <div className="flex flex-wrap items-center gap-6 md:gap-8">
        {/* Phones: the photo fills the column, since a small square leaves
            the full-body framing tiny and an empty gap beside it.
            Slight grow on hover — the one bit of motion in the hero. */}
        <div className="relative aspect-square w-full shrink-0 overflow-hidden rounded-[14px] border border-media-border bg-media md:size-72">
          <Image
            src={profile.avatarUrl}
            alt={texts.hero.photoAlt}
            fill
            priority
            quality={100}
            sizes="(min-width: 768px) 288px, calc(100vw - 40px)"
            className="object-cover transition-transform duration-500 ease-soft hover:scale-[1.04]"
          />
        </div>
        <div className="flex flex-col gap-1">
          <h1
            id="hero-title"
            className="text-[32px] font-semibold leading-[1.15] tracking-[-0.02em] md:text-[40px]"
          >
            {profile.name}
          </h1>
          <p className="text-muted-foreground">
            {texts.hero.role} · {texts.hero.location}
          </p>
          <div className="mt-2 flex flex-wrap gap-x-5 text-[15px] md:mt-4 md:gap-y-2">
            <a
              href={profile.socials.github.href}
              className={heroLink}
              {...externalLinkProps}
            >
              {profile.socials.github.label} <Arrow />
            </a>
            <a
              href={profile.socials.linkedin.href}
              className={heroLink}
              {...externalLinkProps}
            >
              {profile.socials.linkedin.label} <Arrow />
            </a>
            <a href={profile.socials.email.href} className={heroLink}>
              {profile.email}
            </a>
          </div>
        </div>
      </div>

      <p className="text-[19px] leading-[1.55] md:text-[21px]">
        {texts.hero.summary}
      </p>
    </section>
  );
}
