import type { ReactNode } from "react";
import { Container } from "./container";
import { Reveal } from "./reveal";

type Tone = "plain" | "subtle";

const tones: Record<Tone, string> = {
  plain: "",
  subtle: "bg-bg-subtle",
};

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className = "",
  tone = "plain",
}: {
  id: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
  tone?: Tone;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 py-20 sm:py-28 ${tones[tone]} ${className}`}
    >
      <Container>
        {(eyebrow || title || description) && (
          <Reveal as="header" className="mb-10 max-w-2xl sm:mb-14">
            {eyebrow && (
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-accent">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="text-balance text-3xl font-semibold tracking-tight text-fg sm:text-4xl md:text-5xl">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                {description}
              </p>
            )}
          </Reveal>
        )}
        {children}
      </Container>
    </section>
  );
}
