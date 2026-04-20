"use client";

import Image from "next/image";
import { useState } from "react";
import type { Locale } from "@/lib/locale";
import type { Messages } from "@/lib/i18n";
import type { Project } from "@/content/projects";
import { BrowserFrame } from "./browser-frame";
import { Carousel } from "./carousel";
import { Lightbox } from "./lightbox";
import { PhoneFrame } from "./phone-frame";

export function ProjectGallery({
  project,
  locale,
  messages,
}: {
  project: Project;
  locale: Locale;
  messages: Messages;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const carouselLabels = {
    previous: messages.projects.previous,
    next: messages.projects.next,
    slide: messages.projects.slide,
  };
  const lightboxLabels = {
    previous: messages.projects.previous,
    next: messages.projects.next,
    close: messages.nav.close,
  };

  const altFor = (index: number) =>
    `${project.title[locale]} screenshot ${index + 1}`;

  const items = project.screenshots.map((src, index) => {
    const inner =
      project.kind === "app" ? (
        <PhoneFrame>
          <Image
            src={src}
            alt={altFor(index)}
            fill
            sizes="(min-width: 640px) 300px, 260px"
            className="object-cover"
          />
        </PhoneFrame>
      ) : (
        <BrowserFrame url={project.url ?? "preview.local"}>
          <Image
            src={src}
            alt={altFor(index)}
            fill
            sizes="(min-width: 1024px) 880px, (min-width: 640px) 760px, 92vw"
            className="object-cover"
          />
        </BrowserFrame>
      );

    return (
      <button
        key={`${project.slug}-${index}`}
        type="button"
        onClick={() => setOpenIndex(index)}
        aria-label={altFor(index)}
        className={
          project.kind === "app"
            ? "block w-[260px] cursor-zoom-in text-start transition-transform duration-300 hover:-translate-y-1 sm:w-[300px]"
            : "block w-[min(92vw,880px)] cursor-zoom-in text-start transition-transform duration-300 hover:-translate-y-1 sm:w-[760px] lg:w-[880px]"
        }
      >
        {inner}
      </button>
    );
  });

  return (
    <>
      <Carousel
        ariaLabel={messages.projects.gallery}
        labels={carouselLabels}
        showBullets={project.kind === "web"}
        items={items}
      />
      <Lightbox
        images={project.screenshots}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onChange={setOpenIndex}
        alt={altFor}
        labels={lightboxLabels}
      />
    </>
  );
}
