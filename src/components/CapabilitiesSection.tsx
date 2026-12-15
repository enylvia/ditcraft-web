import * as React from "react";
import { CAPABILITY_PILLARS } from "@/data/modules";
import { cn } from "@/lib/utils";

export function CapabilitiesSection() {
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const activePillar = CAPABILITY_PILLARS[selectedIndex] ?? CAPABILITY_PILLARS[0];

  return (
    <section
      id="kapabilitas"
      aria-labelledby="kapabilitas-heading"
      className="border-b border-border py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Vertical Selector */}
          <div className="lg:col-span-5">
            <h2
              id="kapabilitas-heading"
              className="text-3xl font-bold tracking-[-0.025em] leading-[1.12] text-foreground sm:text-4xl"
            >
              Dari kebutuhan mentah
              <span className="mt-1 block text-muted-foreground">
                menjadi sistem siap pakai.
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-subtle-foreground sm:text-base">
              Pendekatan kerja kami menjaga agar setiap fitur punya fungsi jelas
              bagi operasional usaha, tanpa panel kosong yang membingungkan tim.
            </p>

            <div
              role="list"
              aria-label="Pilar pendekatan pengerjaan"
              className="mt-8 space-y-2"
            >
              {CAPABILITY_PILLARS.map((pillar, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    aria-pressed={isSelected}
                    className={cn(
                      "flex min-h-[52px] w-full items-center justify-between gap-4 rounded-xl border px-4 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                      isSelected
                        ? "border-border-strong bg-card text-foreground specular-edge"
                        : "border-transparent bg-transparent text-muted-foreground hover:border-border hover:bg-surface-subtle hover:text-foreground"
                    )}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={cn(
                          "text-xs font-semibold tabular-nums",
                          isSelected ? "text-foreground" : "text-muted-foreground"
                        )}
                      >
                        {pillar.index}
                      </span>
                      <span className="text-sm font-semibold">
                        {pillar.label}
                      </span>
                    </div>
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className={cn(
                        "shrink-0 transition-transform",
                        isSelected ? "translate-x-0.5 text-foreground" : "text-muted-foreground"
                      )}
                    >
                      <path d="M6 4l4 4-4 4" />
                    </svg>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Layered Studio Cards */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-border bg-card p-5 sm:p-7 specular-edge">
              <div className="border-b border-border pb-5">
                <span className="text-xs font-medium text-muted-foreground tabular-nums">
                  Pilar {activePillar.index} / {activePillar.label}
                </span>
                <h3 className="mt-2 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                  {activePillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {activePillar.summary}
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {activePillar.cards.map((card) => (
                  <div
                    key={card.heading}
                    className="rounded-xl border border-border bg-background p-4 sm:p-5"
                  >
                    <span className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                      {card.tag}
                    </span>
                    <h4 className="mt-1.5 text-sm font-bold text-foreground">
                      {card.heading}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      {card.body}
                    </p>
                    <ul className="mt-4 space-y-1.5 border-t border-border pt-3">
                      {card.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs leading-snug text-subtle-foreground"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
