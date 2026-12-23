import { cn } from "@/lib/utils";

interface ClientPartner {
  id: string;
  name: string;
  city: string;
  logoSrc: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
  scope: string;
  liveUrl: string;
}

const CLIENT_PARTNERS: ClientPartner[] = [
  {
    id: "irene-dental-care",
    name: "Irene Dental Care",
    city: "Pontianak",
    logoSrc: "/assets/clients/irene-dental-logo.webp",
    logoAlt: "Logo Irene Dental Care",
    logoWidth: 480,
    logoHeight: 254,
    scope: "Smart QR Review & Stand QR A5",
    liveUrl: "https://review.acrossthis.net/irene-dental/",
  },
];

export function TrustedClientsSection() {
  const isSingle = CLIENT_PARTNERS.length === 1;

  return (
    <section
      id="klien"
      aria-labelledby="klien-heading"
      className="border-b border-border py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <h2
            id="klien-heading"
            className="text-[15px] font-medium tracking-[-0.01em] text-muted-foreground sm:text-base"
          >
            Klien kami
          </h2>

          <div
            className={cn(
              "mt-8 flex flex-wrap items-center justify-center gap-x-14 gap-y-10 sm:mt-10",
              !isSingle && "w-full"
            )}
          >
            {CLIENT_PARTNERS.map((client) => (
              <a
                key={client.id}
                href={client.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${client.name}, ${client.city}: ${client.scope}. Buka halaman live`}
                className="group inline-flex min-h-[44px] flex-col items-center gap-4 rounded-2xl px-6 py-4 transition-colors hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:px-10 sm:py-5"
              >
                <img
                  src={client.logoSrc}
                  alt={client.logoAlt}
                  width={client.logoWidth}
                  height={client.logoHeight}
                  loading="lazy"
                  decoding="async"
                  className="h-24 w-auto max-w-full object-contain opacity-95 transition-all duration-300 group-hover:scale-[1.03] group-hover:opacity-100 motion-reduce:transform-none sm:h-28 dark:brightness-110"
                />
                <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-x-2.5">
                    <span className="font-medium text-subtle-foreground">
                      {client.city}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{client.scope}</span>
                  </span>
                  <span aria-hidden="true" className="hidden sm:inline">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-foreground">
                    <span>Lihat live</span>
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                    >
                      <path d="M5 11 11 5M6.5 5H11v4.5" />
                    </svg>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
