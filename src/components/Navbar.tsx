import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string, hash?: string) => void;
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

export function Navbar({
  currentPath,
  onNavigate,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const menuButtonRef = React.useRef<HTMLButtonElement>(null);
  const drawerFirstLinkRef = React.useRef<HTMLAnchorElement>(null);

  const isFaq = currentPath.startsWith("/faq");

  React.useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  React.useEffect(() => {
    if (menuOpen) {
      requestAnimationFrame(() => {
        drawerFirstLinkRef.current?.focus();
      });
    }
  }, [menuOpen]);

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
    setMenuOpen(false);
    onNavigate(path, hash);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex min-h-[60px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, "/")}
          className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <img
            src="/assets/ditcraft-logo.jpg"
            alt="Logo DitCraft Studio"
            width={28}
            height={28}
            className="h-7 w-7 rounded-md border border-border-strong object-cover"
          />
          <span className="text-[15px] font-bold tracking-tight text-foreground">
            DitCraft
          </span>
        </a>

        {/* Center: Primary Navigation */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-1 md:flex"
        >
          <a
            href="/#kapabilitas"
            onClick={(e) => handleLinkClick(e, "/", "#kapabilitas")}
            className="inline-flex min-h-[44px] items-center rounded-md px-3.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Kapabilitas
          </a>
          <a
            href="/#layanan"
            onClick={(e) => handleLinkClick(e, "/", "#layanan")}
            className="inline-flex min-h-[44px] items-center rounded-md px-3.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Layanan
          </a>
          <a
            href="/#review-product"
            onClick={(e) => handleLinkClick(e, "/", "#review-product")}
            className="inline-flex min-h-[44px] items-center rounded-md px-3.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            DitCraft Review
          </a>
          <a
            href="/faq"
            onClick={(e) => handleLinkClick(e, "/faq")}
            aria-current={isFaq ? "page" : undefined}
            className={cn(
              "inline-flex min-h-[44px] items-center rounded-md px-3.5 text-sm font-medium transition-colors",
              isFaq
                ? "text-foreground underline decoration-foreground decoration-2 underline-offset-8"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            FAQ
          </a>
        </nav>

        {/* Right: Theme Toggle + CTA + Mobile Menu Button */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === "dark"
                ? "Ubah ke mode terang"
                : "Ubah ke mode gelap"
            }
            aria-pressed={theme === "light"}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-lg border border-input bg-card px-3 text-xs font-medium text-foreground transition-colors hover:bg-surface-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {theme === "dark" ? (
              <>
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
                >
                  <circle cx="8" cy="8" r="3" />
                  <path d="M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M3.4 12.6l1.1-1.1M11.5 4.5l1.1-1.1" />
                </svg>
                <span className="hidden md:inline">Terang</span>
              </>
            ) : (
              <>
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
                >
                  <path d="M13.5 9.8A5.8 5.8 0 0 1 6.2 2.5 5.8 5.8 0 1 0 13.5 9.8Z" />
                </svg>
                <span className="hidden md:inline">Gelap</span>
              </>
            )}
          </button>

          <a
            href="/#brief"
            onClick={(e) => handleLinkClick(e, "/", "#brief")}
            className="hidden md:inline-flex"
          >
            <Button size="sm" variant="default">
              Susun Brief
            </Button>
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-lg border border-input bg-card px-3 text-xs font-semibold text-foreground transition-colors hover:bg-surface-elevated md:hidden"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {menuOpen ? (
                <path d="M3.5 3.5 12.5 12.5M12.5 3.5 3.5 12.5" />
              ) : (
                <path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" />
              )}
            </svg>
            <span>Menu</span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-border bg-card px-4 py-4 md:hidden"
        >
          <nav
            aria-label="Navigasi seluler"
            className="flex flex-col gap-1.5"
          >
            <a
              ref={drawerFirstLinkRef}
              href="/#kapabilitas"
              onClick={(e) => handleLinkClick(e, "/", "#kapabilitas")}
              className="flex min-h-[44px] items-center rounded-lg px-3.5 text-sm font-medium text-foreground hover:bg-surface-elevated"
            >
              Kapabilitas
            </a>
            <a
              href="/#layanan"
              onClick={(e) => handleLinkClick(e, "/", "#layanan")}
              className="flex min-h-[44px] items-center rounded-lg px-3.5 text-sm font-medium text-foreground hover:bg-surface-elevated"
            >
              Layanan
            </a>
            <a
              href="/#review-product"
              onClick={(e) => handleLinkClick(e, "/", "#review-product")}
              className="flex min-h-[44px] items-center rounded-lg px-3.5 text-sm font-medium text-foreground hover:bg-surface-elevated"
            >
              DitCraft Review
            </a>
            <a
              href="/faq"
              onClick={(e) => handleLinkClick(e, "/faq")}
              aria-current={isFaq ? "page" : undefined}
              className={cn(
                "flex min-h-[44px] items-center rounded-lg px-3.5 text-sm font-medium hover:bg-surface-elevated",
                isFaq ? "bg-surface-elevated text-foreground font-semibold" : "text-foreground"
              )}
            >
              FAQ
            </a>
            <div className="pt-2">
              <a
                href="/#brief"
                onClick={(e) => handleLinkClick(e, "/", "#brief")}
                className="block w-full"
              >
                <Button className="w-full" variant="default">
                  Susun Brief Proyek
                </Button>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
