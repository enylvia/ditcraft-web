import * as React from "react";

interface FooterProps {
  onNavigate: (path: string, hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    hash?: string
  ) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    onNavigate(path, hash);
  };

  return (
    <footer className="border-t border-border bg-background py-10">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, "/")}
            className="inline-flex min-h-[44px] items-center gap-2.5"
          >
            <img
              src="/assets/ditcraft-logo.jpg"
              alt="Logo DitCraft"
              width={24}
              height={24}
              className="h-6 w-6 rounded border border-border-strong object-cover"
            />
            <span className="text-sm font-bold tracking-tight text-foreground">
              DitCraft
            </span>
          </a>
          <p className="mt-2 max-w-sm text-xs leading-relaxed text-muted-foreground">
            Studio pengembangan aplikasi web custom dan perangkat operasional
            berbasis browser untuk bisnis.
          </p>
        </div>

        <nav
          aria-label="Tautan footer"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-muted-foreground"
        >
          <a
            href="/#kapabilitas"
            onClick={(e) => handleLinkClick(e, "/", "#kapabilitas")}
            className="inline-flex min-h-[44px] items-center hover:text-foreground"
          >
            Kapabilitas
          </a>
          <a
            href="/#layanan"
            onClick={(e) => handleLinkClick(e, "/", "#layanan")}
            className="inline-flex min-h-[44px] items-center hover:text-foreground"
          >
            Layanan
          </a>
          <a
            href="/#review-product"
            onClick={(e) => handleLinkClick(e, "/", "#review-product")}
            className="inline-flex min-h-[44px] items-center hover:text-foreground"
          >
            DitCraft Review
          </a>
          <a
            href="/faq"
            onClick={(e) => handleLinkClick(e, "/faq")}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 hover:text-foreground"
          >
            FAQ
          </a>
          <a
            href="https://review.acrossthis.net"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center hover:text-foreground"
          >
            review.acrossthis.net
          </a>
        </nav>
      </div>

      <div className="mx-auto mt-8 max-w-6xl border-t border-border px-4 pt-6 sm:px-6 lg:px-8">
        <p className="text-xs text-muted-foreground">
          © 2026 DitCraft. Hak cipta dilindungi.
        </p>
      </div>
    </footer>
  );
}
