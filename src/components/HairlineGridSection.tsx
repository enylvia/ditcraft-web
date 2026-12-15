import { HAIRLINE_FEATURES, type GridFeature } from "@/data/modules";

function FeatureGeometricIcon({ icon }: { icon: GridFeature["icon"] }) {
  switch (icon) {
    case "domain":
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L4 20l1.2-4.2A8.5 8.5 0 1 1 21 11.5Z" />
          <path d="M9.5 9.5c.4 1.8 2.2 3.6 4 4l1.2-1.2 1.8.9" />
        </svg>
      );
    case "speed":
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M13 3L4 14h7l-1 7 9-11h-7l1-7Z" />
        </svg>
      );
    case "roles":
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="4" y="10" width="16" height="10" rx="2" />
          <path d="M8 10V7a4 4 0 0 1 8 0v3" />
          <circle cx="12" cy="15" r="1.2" />
        </svg>
      );
    case "document":
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />
          <path d="M14 3v5h5M9.5 13h5M9.5 16.5h3.5" />
        </svg>
      );
    case "support":
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="14" rx="2" />
          <path d="M8 20h8M12 18v2M8.5 11l2.5 2.5 4.5-5" />
        </svg>
      );
  }
}

export function HairlineGridSection() {
  return (
    <section
      aria-labelledby="hairline-heading"
      className="border-b border-border py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            id="hairline-heading"
            className="text-3xl font-bold tracking-[-0.025em] leading-[1.12] text-foreground sm:text-4xl"
          >
            Standar teknis bawaan
            <span className="mt-1 block text-muted-foreground">
              di setiap sistem yang kami serahkan.
            </span>
          </h2>
        </div>

        {/* Edge-to-Edge 1px Hairline Divided Matrix */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-card">
          <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-3">
            {HAIRLINE_FEATURES.map((feat, idx) => (
              <div
                key={feat.id}
                className={[
                  "flex flex-col justify-between p-6 sm:p-8",
                  "sm:border-border",
                  idx % 2 === 1 ? "sm:border-l lg:border-l-0" : "",
                  idx >= 2 ? "sm:border-t lg:border-t-0" : "",
                  idx % 3 !== 0 ? "lg:border-l" : "",
                  idx >= 3 ? "lg:border-t" : "",
                ].join(" ")}
              >
                <div>
                  <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background text-foreground">
                    <FeatureGeometricIcon icon={feat.icon} />
                  </div>
                  <h3 className="text-base font-bold tracking-tight text-foreground">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {feat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
