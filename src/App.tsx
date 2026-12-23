import * as React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroWorkspace } from "@/components/HeroWorkspace";
import { TrustedClientsSection } from "@/components/TrustedClientsSection";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { HairlineGridSection } from "@/components/HairlineGridSection";
import { ProductShowcase } from "@/components/ProductShowcase";
import { ServicesAndBrief } from "@/components/ServicesAndBrief";
import { FaqPage } from "@/components/FaqPage";
import { Footer } from "@/components/Footer";
import { CompanyProfileDemoPage } from "@/components/CompanyProfileDemoPage";
import type { StudioModule } from "@/data/modules";

function normalizePath(pathname: string): string {
  const clean = pathname.replace(/\/+$/, "");
  return clean === "" ? "/" : clean;
}

export function App() {
  const [currentPath, setCurrentPath] = React.useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [theme, setTheme] = React.useState<"dark" | "light">(() => {
    const attr = document.documentElement.dataset.theme;
    return attr === "light" ? "light" : "dark";
  });
  const [briefSelection, setBriefSelection] = React.useState<{
    scope: "focused" | "custom";
    note: string;
    tick: number;
  } | null>(null);

  const isFaq = currentPath.startsWith("/faq");
  const isDemoProfile = currentPath.startsWith("/demo-profil") || currentPath.startsWith("/p/");

  React.useEffect(() => {
    if (isDemoProfile) return;
    document.title = isFaq
      ? "FAQ | DitCraft Studio"
      : "DitCraft | Aplikasi Web Custom & Sistem Operasional Bisnis";
  }, [isFaq, isDemoProfile]);

  React.useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  React.useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (
        event.key === "ditcraft_theme" &&
        (event.newValue === "light" || event.newValue === "dark")
      ) {
        applyThemeToDom(event.newValue, true);
        setTheme(event.newValue);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const applyThemeToDom = (next: "dark" | "light", instant: boolean) => {
    const root = document.documentElement;
    if (instant) {
      root.classList.add("theme-switching");
    }
    root.dataset.theme = next;
    root.classList.toggle("dark", next === "dark");
    const metaColorScheme = document.querySelector('meta[name="color-scheme"]');
    if (metaColorScheme) {
      metaColorScheme.setAttribute("content", next);
    }
    const metaThemeColor = document.getElementById("meta-theme-color");
    if (metaThemeColor) {
      metaThemeColor.setAttribute("content", next === "dark" ? "#09090B" : "#FFFFFF");
    }
    if (instant) {
      void root.offsetHeight;
      requestAnimationFrame(() => root.classList.remove("theme-switching"));
    }
  };

  const handleToggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("ditcraft_theme", next);
    } catch {
      // ignore storage errors in restricted environments
    }
    applyThemeToDom(next, true);
    setTheme(next);
  };

  const scrollToHash = (hash: string) => {
    const targetId = hash.replace(/^#/, "");
    const el = document.getElementById(targetId);
    if (el) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    }
  };

  const handleNavigate = (path: string, hash?: string) => {
    const normalized = normalizePath(path);
    const fullTarget = hash ? `${normalized}${hash}` : normalized;

    if (normalizePath(window.location.pathname) !== normalized) {
      window.history.pushState({}, "", fullTarget);
      setCurrentPath(normalized);
      if (hash) {
        requestAnimationFrame(() => {
          setTimeout(() => scrollToHash(hash), 40);
        });
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
      return;
    }

    if (hash) {
      window.history.replaceState({}, "", fullTarget);
      scrollToHash(hash);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSelectModuleForBrief = (mod: StudioModule) => {
    setBriefSelection({
      scope: mod.scopeValue,
      note: mod.briefNote,
      tick: Date.now(),
    });
    handleNavigate("/", "#brief");
  };

  const handleSelectProjectForBrief = (
    selectedScope: "focused" | "custom",
    selectedNote: string
  ) => {
    setBriefSelection({
      scope: selectedScope,
      note: selectedNote,
      tick: Date.now(),
    });
    handleNavigate("/", "#brief");
  };

  if (isDemoProfile) {
    return (
      <CompanyProfileDemoPage
        onBackToStudio={() => handleNavigate("/")}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <a href="#main-content" className="skip-link">
        Lewati ke konten utama
      </a>

      <Navbar
        currentPath={currentPath}
        onNavigate={handleNavigate}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main id="main-content" className="flex-1">
        {isFaq ? (
          <FaqPage onNavigate={handleNavigate} />
        ) : (
          <>
            <HeroWorkspace
              onSelectModuleForBrief={handleSelectModuleForBrief}
              onJumpToSection={(hash) => handleNavigate("/", hash)}
            />
            <TrustedClientsSection />
            <CapabilitiesSection />
            <HairlineGridSection />
            <ProductShowcase onSelectProjectForBrief={handleSelectProjectForBrief} />
            <ServicesAndBrief externalSelection={briefSelection} />
          </>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
export default App;
