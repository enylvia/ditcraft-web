import * as React from "react";
import {
  DEMO_NICHE_MEDIA,
  DEMO_NICHE_PRESETS,
  buildWhatsAppHref,
  decodeDemoProfileFromSearch,
  type DecodedDemoProfile,
  type DemoNicheMedia,
  type DemoNichePreset,
} from "@/data/demoProfilePresets";

interface CompanyProfileDemoPageProps {
  onBackToStudio: () => void;
}

function getInitials(name: string): string {
  const words = name
    .replace(/^(cv\.?|pt\.?|ud\.?|klinik|praktek|drg\.?)\s+/i, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return "DC";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

function buildMapsSearchHref(profile: DecodedDemoProfile): string {
  const q = [profile.name, profile.address || profile.city].filter(Boolean).join(" ");
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

export function CompanyProfileDemoPage({ onBackToStudio }: CompanyProfileDemoPageProps) {
  const [searchKey, setSearchKey] = React.useState(() => window.location.search);

  React.useEffect(() => {
    const onPop = () => setSearchKey(window.location.search);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const profile = React.useMemo(() => decodeDemoProfileFromSearch(searchKey), [searchKey]);
  const preset = DEMO_NICHE_PRESETS[profile.niche];
  const media = DEMO_NICHE_MEDIA[profile.niche];

  React.useEffect(() => {
    document.title = `${profile.name} | ${preset.sectorTag}`;
  }, [profile.name, preset.sectorTag]);

  if (profile.style === "clinical") {
    return (
      <ModernCleanProfileView
        profile={profile}
        preset={preset}
        media={media}
        onBackToStudio={onBackToStudio}
      />
    );
  }
  if (profile.style === "editorial") {
    return (
      <GalleryMinimalProfileView
        profile={profile}
        preset={preset}
        media={media}
        onBackToStudio={onBackToStudio}
      />
    );
  }
  return (
    <DarkExecutiveProfileView
      profile={profile}
      preset={preset}
      media={media}
      onBackToStudio={onBackToStudio}
    />
  );
}

interface StyleViewProps {
  profile: DecodedDemoProfile;
  preset: DemoNichePreset;
  media: DemoNicheMedia;
  onBackToStudio: () => void;
}

/* ============================================================================
 * STYLE 1: DARK EXECUTIVE (Architectural Dark + Crisp White Contrast)
 * ============================================================================ */
function DarkExecutiveProfileView({ profile, preset, media, onBackToStudio }: StyleViewProps) {
  const categories = React.useMemo(
    () => ["Semua", ...Array.from(new Set(preset.catalog.map((c) => c.category)))],
    [preset.catalog]
  );
  const [activeCategory, setActiveCategory] = React.useState("Semua");
  const [openServiceId, setOpenServiceId] = React.useState<string>(preset.catalog[0]?.id || "");

  React.useEffect(() => {
    setActiveCategory("Semua");
    setOpenServiceId(preset.catalog[0]?.id || "");
  }, [preset]);

  const filteredCatalog =
    activeCategory === "Semua"
      ? preset.catalog
      : preset.catalog.filter((item) => item.category === activeCategory);

  React.useEffect(() => {
    if (filteredCatalog.length > 0 && !filteredCatalog.some((c) => c.id === openServiceId)) {
      setOpenServiceId(filteredCatalog[0].id);
    }
  }, [filteredCatalog, openServiceId]);

  const generalWaHref = buildWhatsAppHref(
    profile.whatsapp,
    `Halo tim ${profile.name}, saya melihat profil perusahaan Anda dan ingin berdiskusi terkait layanan ${preset.sectorTag}.`
  );
  const mapsHref = buildMapsSearchHref(profile);

  return (
    <div className="min-h-screen bg-white text-[#0F172A] font-sans antialiased selection:bg-amber-200 selection:text-slate-900">
      {/* Honest Demo Top Bar */}
      <div className="bg-[#06080C] text-slate-300 border-b border-white/10 px-4 py-2 text-[11px]">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>
            Contoh demo profil usaha untuk <strong className="text-white">{profile.name}</strong> · Foto asli, profil, &amp; daftar layanan disesuaikan penuh.
          </span>
          <button
            type="button"
            onClick={onBackToStudio}
            className="text-amber-400 hover:text-white font-semibold underline underline-offset-2 cursor-pointer"
          >
            Dibuat oleh DitCraft
          </button>
        </div>
      </div>

      {/* Seamless Dark Sticky Header */}
      <header className="sticky top-0 z-30 bg-[#090B0F]/92 backdrop-blur-md border-b border-white/10 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-md bg-white text-[#090B0F] font-bold text-xs flex items-center justify-center shrink-0">
              {getInitials(profile.name)}
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">{profile.name}</p>
              <p className="text-[11px] text-slate-400 truncate">{preset.sectorTag}</p>
            </div>
          </a>

          <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-7 text-xs font-medium text-slate-300">
            <a href="#tentang" className="hover:text-white transition-colors">Tentang Kami</a>
            <a href="#layanan" className="hover:text-white transition-colors">Layanan</a>
            <a href="#alur" className="hover:text-white transition-colors">Cara Kerja</a>
            <a href="#kontak" className="hover:text-white transition-colors">Kontak</a>
          </nav>

          <a
            href={generalWaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-4 py-2 rounded-md bg-white hover:bg-slate-200 text-[#090B0F] text-xs font-bold inline-flex items-center justify-center shrink-0 transition-colors"
          >
            Hubungi WA
          </a>
        </div>
      </header>

      <main id="top">
        {/* Full-Bleed Seamlessly Blended Dark Architectural Hero */}
        <section className="relative bg-[#090B0F] text-white overflow-hidden">
          <div className="relative h-64 sm:h-80 lg:hidden overflow-hidden">
            <img
              src={media.heroSrc}
              alt={media.heroAlt}
              width={1344}
              height={756}
              fetchPriority="high"
              className="w-full h-full object-cover object-center demo-hero-blend-bottom"
            />
            {media.heroTone === "light" && (
              <div className="absolute inset-0 bg-[#090B0F]/35" aria-hidden="true" />
            )}
          </div>

          <div
            className="hidden lg:block absolute inset-y-0 right-0 w-[68%] pointer-events-none select-none"
            aria-hidden="true"
          >
            <img
              src={media.heroSrc}
              alt=""
              width={1344}
              height={756}
              fetchPriority="high"
              className="w-full h-full object-cover object-center demo-hero-blend-right"
            />
            <div
              className={`absolute inset-0 ${
                media.heroTone === "light"
                  ? "bg-gradient-to-r from-[#090B0F] via-[#090B0F]/78 to-[#090B0F]/35"
                  : "bg-gradient-to-r from-[#090B0F] via-[#090B0F]/55 to-transparent"
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090B0F] via-transparent to-[#090B0F]/40" />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-12 lg:pt-24 lg:pb-14">
            <div className="max-w-2xl space-y-6">
              <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-sm font-medium">
                <span className="text-amber-400">
                  {preset.sectorTag} · <span className="text-slate-300">{profile.city}</span>
                </span>
                {profile.rating > 0 && (
                  <span className="text-amber-200 tabular-nums">
                    ★ {profile.rating.toFixed(1)} ({profile.reviews} ulasan Maps)
                  </span>
                )}
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-bold tracking-[-0.03em] leading-[1.06] text-white">
                {profile.name}
              </h1>

              <p className="text-lg sm:text-xl text-slate-200 leading-relaxed max-w-xl">
                {profile.tagline}
              </p>

              <p className="text-sm text-slate-400 leading-relaxed max-w-lg">
                {preset.heroSummary}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={generalWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] px-6 py-3 rounded-md bg-white hover:bg-slate-200 text-[#090B0F] text-sm font-bold inline-flex items-center justify-center transition-colors"
                >
                  {preset.primaryCta}
                </a>
                <a
                  href="#layanan"
                  className="min-h-[48px] px-6 py-3 rounded-md bg-white/8 hover:bg-white/15 text-white border border-white/15 text-sm font-semibold inline-flex items-center justify-center transition-colors"
                >
                  {preset.secondaryCta}
                </a>
              </div>
            </div>

            {/* Integrated Architectural Spec Strip */}
            <dl className="mt-14 lg:mt-20 pt-7 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              <div className="space-y-1">
                <dt className="text-xs font-medium text-slate-400">Area Operasional</dt>
                <dd className="text-sm font-semibold text-white leading-snug">
                  {profile.address ? profile.address : `${profile.city} dan sekitarnya`}
                </dd>
              </div>
              {preset.specRows.slice(0, 3).map((row) => (
                <div key={row.label} className="space-y-1">
                  <dt className="text-xs font-medium text-slate-400">{row.label}</dt>
                  <dd className="text-sm font-semibold text-white leading-snug">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Section 2: Crisp White Architectural Bento Overview */}
        <section id="tentang" className="bg-white py-16 lg:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-7 space-y-2">
                <p className="text-sm font-semibold text-amber-700">Tentang {profile.name}</p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#0F172A] leading-tight">
                  {preset.strengthsHeading}
                </h2>
              </div>
              <p className="lg:col-span-5 text-sm sm:text-base text-slate-600 leading-relaxed">
                {preset.heroSummary}
              </p>
            </div>

            {/* Asymmetric Architectural Bento Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-5 rounded-2xl overflow-hidden bg-[#11151C] min-h-[260px]">
                <img
                  src={media.detailSrc}
                  alt={media.detailAlt}
                  width={960}
                  height={720}
                  loading="lazy"
                  className="w-full h-full object-cover demo-photo-lift"
                />
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {preset.strengths.map((item, idx) => (
                  <div
                    key={item.title}
                    className={`rounded-2xl p-6 flex flex-col justify-between gap-4 border ${
                      idx === 0
                        ? "bg-[#090B0F] text-white border-[#090B0F]"
                        : "bg-[#F5F6F8] text-[#0F172A] border-slate-200/80"
                    }`}
                  >
                    <div className="space-y-2">
                      <h3 className={`text-base font-bold ${idx === 0 ? "text-white" : "text-[#0F172A]"}`}>
                        {item.title}
                      </h3>
                      <p className={`text-sm leading-relaxed ${idx === 0 ? "text-slate-300" : "text-slate-600"}`}>
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Sleek Dark Kinetic Interactive Services Showcase (No Boring Boxes) */}
        <section id="layanan" className="bg-[#090B0F] text-white py-16 lg:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/15">
              <div className="space-y-2 max-w-xl">
                <p className="text-sm font-medium text-amber-400">Layanan &amp; Kapabilitas</p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-white">
                  {preset.catalogHeading}
                </h2>
              </div>

              <div
                className="flex flex-wrap lg:flex-nowrap items-center gap-1.5 shrink-0"
                role="tablist"
                aria-label="Filter kategori layanan"
              >
                {categories.map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCategory(cat)}
                      className={`min-h-[44px] px-4 py-2 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                        active
                          ? "bg-white text-[#090B0F]"
                          : "bg-white/6 text-slate-300 border border-white/10 hover:bg-white/12 hover:text-white"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="divide-y divide-white/12 border-b border-white/12">
              {filteredCatalog.map((item, idx) => {
                const isOpen = openServiceId === item.id;
                return (
                  <div
                    key={item.id}
                    onMouseEnter={() => setOpenServiceId(item.id)}
                    className="py-7 transition-colors"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenServiceId(isOpen ? "" : item.id)}
                      className="w-full min-h-[48px] text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 group cursor-pointer"
                    >
                      <div className="flex items-baseline gap-5 min-w-0">
                        <span
                          className={`text-sm font-semibold tabular-nums shrink-0 transition-colors ${
                            isOpen ? "text-amber-400" : "text-slate-500 group-hover:text-slate-300"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <h3
                          className={`text-xl sm:text-3xl font-bold tracking-[-0.02em] leading-snug transition-all ${
                            isOpen ? "text-white sm:translate-x-2" : "text-slate-300 group-hover:text-white"
                          }`}
                        >
                          {item.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-3 pl-9 sm:pl-0 shrink-0">
                        <span className="text-xs font-medium text-slate-400 px-3 py-1 rounded-full bg-white/6 border border-white/10">
                          {item.category}
                        </span>
                        <span className="text-xs text-slate-400 hidden md:inline">{item.unitNote}</span>
                      </div>
                    </button>

                    {isOpen && (
                      <div className="mt-5 pl-9 sm:pl-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        <div className="lg:col-span-7 space-y-4">
                          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                            {item.summary}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {item.highlights.map((h) => (
                              <span
                                key={h}
                                className="text-xs px-3 py-1.5 rounded-md bg-white/8 text-slate-200 border border-white/10"
                              >
                                ✓ {h}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="lg:col-span-5 flex lg:justify-end lg:items-end">
                          <a
                            href={buildWhatsAppHref(
                              profile.whatsapp,
                              `Halo tim ${profile.name}, saya ingin menanyakan detail layanan: ${item.title}.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[44px] px-5 py-2.5 rounded-md bg-white hover:bg-slate-200 text-[#090B0F] text-xs font-bold inline-flex items-center justify-center transition-colors"
                          >
                            Diskusikan Layanan Ini via WA
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 4: Crisp Process Strip on Light Canvas */}
        <section id="alur" className="bg-[#F5F6F8] border-b border-slate-200 py-16 lg:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-xl mb-12 space-y-2">
              <p className="text-sm font-semibold text-amber-700">Prosedur Kerja</p>
              <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#0F172A]">
                {preset.workflowHeading}
              </h2>
            </div>

            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {preset.workflow.map((step) => (
                <li key={step.code} className="pt-5 border-t-2 border-slate-300 space-y-2">
                  <span className="block text-sm font-bold tabular-nums text-amber-700">
                    {step.code}
                  </span>
                  <h3 className="text-base font-bold text-[#0F172A]">{step.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Section 5: Direct Company Contact & Location Band (Zero Forms) */}
        <section id="kontak" className="bg-white py-16 lg:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="rounded-3xl bg-[#F5F6F8] border border-slate-200 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-sm font-semibold text-amber-700">Hubungi Kami</p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#0F172A] leading-tight">
                  Diskusikan kebutuhan proyek atau jadwal survei bersama tim {profile.name}.
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                  Koordinasi langsung tanpa perantara untuk konsultasi teknis, penawaran resmi, maupun penjadwalan kunjungan di {profile.city} dan sekitarnya.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={generalWaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] px-6 py-3 rounded-md bg-[#090B0F] hover:bg-slate-800 text-white text-sm font-bold inline-flex items-center justify-center transition-colors"
                  >
                    Chat WhatsApp Sekarang
                  </a>
                  <a
                    href={mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] px-5 py-3 rounded-md bg-white hover:bg-slate-50 text-[#0F172A] border border-slate-300 text-sm font-semibold inline-flex items-center justify-center transition-colors"
                  >
                    Buka di Google Maps
                  </a>
                </div>
              </div>

              <dl className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100 text-sm">
                <div className="p-5 space-y-1">
                  <dt className="text-xs font-medium text-slate-500">Alamat &amp; Area Layanan</dt>
                  <dd className="font-semibold text-[#0F172A]">
                    {profile.address || `${profile.city} dan sekitarnya`}
                  </dd>
                </div>
                <div className="p-5 space-y-1">
                  <dt className="text-xs font-medium text-slate-500">WhatsApp Resmi</dt>
                  <dd className="font-semibold tabular-nums text-[#0F172A]">+{profile.whatsapp}</dd>
                </div>
                <div className="p-5 space-y-1">
                  <dt className="text-xs font-medium text-slate-500">Skema Kerja Sama</dt>
                  <dd className="font-semibold text-[#0F172A]">
                    {preset.specRows[preset.specRows.length - 1]?.value || "Harian & Kontrak Berkala"}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#090B0F] text-slate-400 py-8 px-4 sm:px-6 text-xs">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <span>© {new Date().getFullYear()} {profile.name} · {profile.city}</span>
          <button
            type="button"
            onClick={onBackToStudio}
            className="text-amber-400 font-semibold hover:underline cursor-pointer"
          >
            Demo Profil · DitCraft
          </button>
        </div>
      </footer>
    </div>
  );
}

/* ============================================================================
 * STYLE 2: MODERN CLEAN LIGHT (Pure White + Cool Mist + Midnight Slate + Ocean Blue)
 * ============================================================================ */
function ModernCleanProfileView({ profile, preset, media, onBackToStudio }: StyleViewProps) {
  const categories = React.useMemo(
    () => ["Semua", ...Array.from(new Set(preset.catalog.map((c) => c.category)))],
    [preset.catalog]
  );
  const [activeCategory, setActiveCategory] = React.useState("Semua");

  React.useEffect(() => {
    setActiveCategory("Semua");
  }, [preset]);

  const filteredCatalog =
    activeCategory === "Semua"
      ? preset.catalog
      : preset.catalog.filter((c) => c.category === activeCategory);

  const generalWaHref = buildWhatsAppHref(
    profile.whatsapp,
    `Halo admin ${profile.name}, saya ingin menanyakan info jadwal & layanan yang tersedia.`
  );
  const mapsHref = buildMapsSearchHref(profile);

  return (
    <div className="min-h-screen bg-white text-[#0F172A] font-sans antialiased selection:bg-sky-100">
      {/* Subtle Demo Strip */}
      <div className="bg-[#0F172A] text-slate-300 px-4 py-2 text-[11px]">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>
            Pratinjau profil usaha untuk <strong className="text-white">{profile.name}</strong> · Foto, jadwal operasional, &amp; daftar layanan dapat disesuaikan.
          </span>
          <button
            type="button"
            onClick={onBackToStudio}
            className="text-sky-300 hover:text-white font-semibold underline underline-offset-2 cursor-pointer"
          >
            Demo oleh DitCraft
          </button>
        </div>
      </div>

      {/* Crisp Pure White Navigation */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-full bg-[#0369A1] text-white font-bold text-xs flex items-center justify-center shrink-0">
              {getInitials(profile.name)}
            </span>
            <div className="min-w-0">
              <p className="text-sm font-bold text-[#0F172A] truncate">{profile.name}</p>
              <p className="text-[11px] text-slate-500 truncate">{profile.city}</p>
            </div>
          </a>

          <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-7 text-xs font-semibold text-slate-600">
            <a href="#layanan" className="hover:text-[#0F172A] transition-colors">Layanan</a>
            <a href="#keunggulan" className="hover:text-[#0F172A] transition-colors">Standar Kami</a>
            <a href="#alur" className="hover:text-[#0F172A] transition-colors">Alur Kunjungan</a>
            <a href="#kontak" className="hover:text-[#0F172A] transition-colors">Lokasi &amp; Kontak</a>
          </nav>

          <a
            href={generalWaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-5 py-2 rounded-full bg-[#0F172A] hover:bg-[#0369A1] text-white text-xs font-bold inline-flex items-center justify-center shrink-0 transition-colors"
          >
            Hubungi WA
          </a>
        </div>
      </header>

      <main id="top">
        {/* Clean Modern Split Hero */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-14 lg:pt-16 lg:pb-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold">
              <span className="text-[#0369A1]">
                {preset.sectorTag} · <span className="text-slate-500 font-medium">{profile.city}</span>
              </span>
              {profile.rating > 0 && (
                <span className="tabular-nums text-slate-900">
                  ★ {profile.rating.toFixed(1)} ({profile.reviews} ulasan)
                </span>
              )}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-[-0.03em] leading-[1.08] text-[#0F172A]">
              {profile.name}
            </h1>

            <p className="text-lg sm:text-xl text-slate-700 leading-relaxed max-w-xl">
              {profile.tagline}
            </p>

            <p className="text-sm text-slate-500 leading-relaxed max-w-lg">
              {preset.heroSummary}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={generalWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-6 py-3 rounded-full bg-[#0369A1] hover:bg-[#075985] text-white text-sm font-bold inline-flex items-center justify-center transition-colors"
              >
                {preset.primaryCta}
              </a>
              <a
                href="#layanan"
                className="min-h-[48px] px-6 py-3 rounded-full bg-[#F4F7FA] hover:bg-slate-200/70 text-[#0F172A] text-sm font-semibold inline-flex items-center justify-center transition-colors"
              >
                {preset.secondaryCta}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden bg-[#F4F7FA] aspect-[4/3] sm:aspect-[5/4] border border-slate-200/70">
              <img
                src={media.heroSrc}
                alt={media.heroAlt}
                width={1344}
                height={756}
                fetchPriority="high"
                className="w-full h-full object-cover demo-photo-lift"
              />
            </div>
          </div>
        </section>

        {/* Crisp Operational Info Strip */}
        <section className="bg-[#F4F7FA] border-y border-slate-200/80">
          <dl className="max-w-6xl mx-auto px-4 sm:px-6 py-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="space-y-1">
              <dt className="text-xs font-medium text-slate-500">Lokasi Resmi</dt>
              <dd className="text-sm font-bold text-[#0F172A]">
                {profile.address || `Wilayah ${profile.city} dan sekitarnya`}
              </dd>
            </div>
            <div className="space-y-1">
              <dt className="text-xs font-medium text-slate-500">{preset.specRows[0]?.label || "Fokus Layanan"}</dt>
              <dd className="text-sm font-bold text-[#0F172A]">{preset.specRows[0]?.value}</dd>
            </div>
            <div className="space-y-1">
              <dt className="text-xs font-medium text-slate-500">{preset.specRows[2]?.label || "Standar Kerja"}</dt>
              <dd className="text-sm font-bold text-[#0F172A]">{preset.specRows[2]?.value}</dd>
            </div>
          </dl>
        </section>

        {/* Clean Structured Services Directory (Zero Cart Buttons, Zero Forms) */}
        <section id="layanan" className="bg-white py-16 lg:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="space-y-2 max-w-xl">
                <p className="text-sm font-semibold text-[#0369A1]">Daftar Layanan</p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#0F172A]">
                  {preset.catalogHeading}
                </h2>
              </div>

              <div
                className="inline-flex flex-wrap gap-1 p-1.5 rounded-full bg-[#F4F7FA] border border-slate-200/70 self-start shrink-0"
                role="tablist"
                aria-label="Filter layanan"
              >
                {categories.map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCategory(cat)}
                      className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                        active
                          ? "bg-[#0F172A] text-white"
                          : "text-slate-600 hover:text-[#0F172A]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Apple-Style Asymmetric Contrast Bento Services (7/5 + 5/7) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {filteredCatalog.map((item, idx) => {
                const isLead = idx === 0;
                const colSpan =
                  filteredCatalog.length === 1
                    ? "lg:col-span-12"
                    : idx === 0 || idx === 3
                      ? "lg:col-span-7"
                      : "lg:col-span-5";
                return (
                  <article
                    key={item.id}
                    className={`${colSpan} rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-6 transition-colors border ${
                      isLead
                        ? "bg-[#0F172A] text-white border-[#0F172A]"
                        : idx === 1
                          ? "bg-[#F4F7FA] text-[#0F172A] border-slate-200/80"
                          : "bg-white text-[#0F172A] border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <div className="space-y-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span
                          className={`px-3 py-1 rounded-full font-semibold ${
                            isLead
                              ? "bg-white/12 text-sky-300"
                              : "bg-sky-50 text-[#0369A1]"
                          }`}
                        >
                          {item.category}
                        </span>
                        <span className={isLead ? "text-slate-400" : "text-slate-500"}>
                          {item.unitNote}
                        </span>
                      </div>
                      <h3
                        className={`text-xl sm:text-2xl font-bold tracking-tight leading-snug ${
                          isLead ? "text-white" : "text-[#0F172A]"
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p
                        className={`text-sm leading-relaxed ${
                          isLead ? "text-slate-300" : "text-slate-600"
                        }`}
                      >
                        {item.summary}
                      </p>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {item.highlights.map((h) => (
                          <span
                            key={h}
                            className={`text-xs px-3 py-1 rounded-full border ${
                              isLead
                                ? "bg-white/8 border-white/12 text-slate-200"
                                : "bg-[#F8FAFC] border-slate-200 text-slate-700"
                            }`}
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div
                      className={`pt-4 border-t ${
                        isLead ? "border-white/12" : "border-slate-200/80"
                      }`}
                    >
                      <a
                        href={buildWhatsAppHref(
                          profile.whatsapp,
                          `Halo admin ${profile.name}, saya ingin tanya jadwal & info untuk: ${item.title}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`min-h-[44px] text-xs font-bold inline-flex items-center gap-1.5 transition-colors ${
                          isLead
                            ? "text-sky-300 hover:text-white"
                            : "text-[#0369A1] hover:text-[#0F172A]"
                        }`}
                      >
                        <span>Tanya jadwal &amp; estimasi via WhatsApp</span>
                        <span aria-hidden="true">→</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Visual Standards Split Section */}
        <section id="keunggulan" className="bg-[#F4F7FA] border-y border-slate-200/80 py-16 lg:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden bg-white border border-slate-200 aspect-[4/3]">
                <img
                  src={media.detailSrc}
                  alt={media.detailAlt}
                  width={960}
                  height={720}
                  loading="lazy"
                  className="w-full h-full object-cover demo-photo-lift"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-2">
                <p className="text-sm font-semibold text-[#0369A1]">Standar Pelayanan</p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#0F172A] leading-tight">
                  {preset.strengthsHeading}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {preset.strengths.map((s) => (
                  <div key={s.title} className="bg-white rounded-2xl border border-slate-200/80 p-5 space-y-1.5">
                    <h3 className="text-sm font-bold text-[#0F172A]">{s.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{s.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Compact Horizontal Process + Dark Midnight Closing CTA */}
        <section id="alur" className="bg-white py-16 lg:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
            <div>
              <div className="max-w-xl mb-10 space-y-2">
                <p className="text-sm font-semibold text-[#0369A1]">Alur Layanan</p>
                <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#0F172A]">
                  {preset.workflowHeading}
                </h2>
              </div>

              <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {preset.workflow.map((step) => (
                  <li key={step.code} className="pt-5 border-t-2 border-slate-200 space-y-2">
                    <span className="text-xs font-bold tabular-nums text-[#0369A1]">{step.code}</span>
                    <h3 className="text-base font-bold text-[#0F172A]">{step.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{step.detail}</p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Clean Closing CTA Banner (Zero Forms) */}
            <div
              id="kontak"
              className="rounded-3xl bg-[#0F172A] text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
            >
              <div className="space-y-3 max-w-xl">
                <p className="text-sm font-semibold text-sky-400">Kontak &amp; Lokasi</p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-tight">
                  Ingin cek jadwal kosong atau konsultasi langsung?
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {profile.address || `Wilayah ${profile.city} dan sekitarnya`} · WhatsApp Resmi:{" "}
                  <span className="tabular-nums text-white font-semibold">+{profile.whatsapp}</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={generalWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] px-6 py-3 rounded-full bg-white hover:bg-sky-50 text-[#0F172A] text-sm font-bold inline-flex items-center justify-center transition-colors"
                >
                  Chat WhatsApp Sekarang
                </a>
                <a
                  href={mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] px-5 py-3 rounded-full bg-white/10 hover:bg-white/15 text-white border border-white/15 text-sm font-semibold inline-flex items-center justify-center transition-colors"
                >
                  Lihat Lokasi Maps
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-8 px-4 sm:px-6 text-xs text-slate-500">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <span>© {new Date().getFullYear()} {profile.name} · {profile.city}</span>
          <button
            type="button"
            onClick={onBackToStudio}
            className="text-[#0369A1] font-semibold hover:underline cursor-pointer"
          >
            Contoh Demo Profil · DitCraft
          </button>
        </div>
      </footer>
    </div>
  );
}

/* ============================================================================
 * STYLE 3: GALLERY MINIMAL (Pure Gallery White + Neutral Stone + Jet Black)
 * ============================================================================ */
function GalleryMinimalProfileView({ profile, preset, media, onBackToStudio }: StyleViewProps) {
  const [expandedId, setExpandedId] = React.useState<string>(preset.catalog[0]?.id || "");

  React.useEffect(() => {
    setExpandedId(preset.catalog[0]?.id || "");
  }, [preset]);

  const generalWaHref = buildWhatsAppHref(
    profile.whatsapp,
    `Halo ${profile.name}, saya melihat profil dan katalog layanan Anda dan ingin berkonsultasi via WhatsApp.`
  );
  const mapsHref = buildMapsSearchHref(profile);

  return (
    <div className="min-h-screen bg-white text-[#111111] font-sans antialiased selection:bg-neutral-900 selection:text-white">
      {/* Subtle Demo Strip */}
      <div className="bg-[#111111] text-neutral-300 px-4 py-2 text-[11px]">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>
            Contoh profil brand untuk <strong className="text-white">{profile.name}</strong> · Foto ruang &amp; daftar layanan disesuaikan sepenuhnya.
          </span>
          <button
            type="button"
            onClick={onBackToStudio}
            className="text-neutral-200 hover:text-white font-semibold underline underline-offset-2 cursor-pointer"
          >
            Demo oleh DitCraft
          </button>
        </div>
      </div>

      {/* Minimalist Gallery Masthead */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="text-base sm:text-lg font-bold tracking-[-0.02em] text-[#111111] truncate"
          >
            {profile.name}
          </a>

          <nav aria-label="Navigasi brand" className="hidden md:flex items-center gap-8 text-xs font-medium text-neutral-600">
            <a href="#tentang" className="hover:text-[#111111] transition-colors">Profil</a>
            <a href="#katalog" className="hover:text-[#111111] transition-colors">Layanan</a>
            <a href="#proses" className="hover:text-[#111111] transition-colors">Pengalaman</a>
            <a href="#kontak" className="hover:text-[#111111] transition-colors">Kontak</a>
          </nav>

          <a
            href={generalWaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-5 py-2 rounded-full bg-[#111111] hover:bg-neutral-800 text-white text-xs font-semibold inline-flex items-center justify-center shrink-0 transition-colors"
          >
            Hubungi WA
          </a>
        </div>
      </header>

      <main id="top">
        {/* Gallery Split Statement + Full-Width Cinematic Banner */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-14 lg:pt-14 lg:pb-20 space-y-8 lg:space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-500 font-medium">
                <span className="text-[#111111] font-semibold">{preset.sectorTag}</span>
                <span>{profile.city}</span>
                {profile.rating > 0 && (
                  <span className="tabular-nums text-[#8C6F47] font-semibold">
                    ★ {profile.rating.toFixed(1)} ({profile.reviews} ulasan Maps)
                  </span>
                )}
              </div>

              <h1 className="font-display-editorial text-4xl sm:text-6xl lg:text-[68px] font-medium tracking-[-0.025em] leading-[1.03] text-[#111111]">
                {profile.name}
              </h1>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <p className="text-base sm:text-lg text-neutral-700 leading-relaxed">
                {profile.tagline}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={generalWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] px-6 py-3 rounded-full bg-[#111111] hover:bg-neutral-800 text-white text-sm font-semibold inline-flex items-center justify-center transition-colors"
                >
                  {preset.primaryCta}
                </a>
                <a
                  href="#katalog"
                  className="min-h-[48px] px-5 py-3 rounded-full border border-neutral-300 hover:border-[#111111] text-[#111111] text-sm font-semibold inline-flex items-center justify-center transition-colors"
                >
                  {preset.secondaryCta}
                </a>
              </div>
            </div>
          </div>

          {/* Full-Width Cinematic Architectural Photograph */}
          <div className="rounded-2xl overflow-hidden bg-neutral-100 aspect-[16/10] lg:aspect-[21/9]">
            <img
              src={media.heroSrc}
              alt={media.heroAlt}
              width={1344}
              height={756}
              fetchPriority="high"
              className="w-full h-full object-cover demo-photo-lift"
            />
          </div>
        </section>

        {/* Section 2: Brand Philosophy & Visual Feature */}
        <section id="tentang" className="border-t border-neutral-200 py-16 lg:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden bg-neutral-100 aspect-[4/3] lg:aspect-[4/5]">
                <img
                  src={media.detailSrc}
                  alt={media.detailAlt}
                  width={864}
                  height={1152}
                  loading="lazy"
                  className="w-full h-full object-cover demo-photo-lift"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-3">
                <p className="text-sm font-semibold text-[#8C6F47]">Profil &amp; Komitmen</p>
                <h2 className="font-display-editorial text-3xl sm:text-5xl font-medium tracking-[-0.02em] leading-[1.08] text-[#111111]">
                  {preset.strengthsHeading}
                </h2>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                  {preset.heroSummary}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-6 border-t border-neutral-200">
                {preset.strengths.map((s) => (
                  <div key={s.title} className="space-y-1.5">
                    <h3 className="text-sm font-bold text-[#111111]">{s.title}</h3>
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">{s.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Clean Curated Services Accordion (Soft Neutral Stone Band) */}
        <section id="katalog" className="bg-[#F5F5F4] border-y border-neutral-200 py-16 lg:py-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#111111]">
              <div className="space-y-1.5">
                <p className="text-sm font-semibold text-[#8C6F47]">Kurasi Layanan</p>
                <h2 className="font-display-editorial text-3xl sm:text-4xl font-medium text-[#111111]">
                  {preset.catalogHeading}
                </h2>
              </div>
              <p className="text-sm text-neutral-600 max-w-sm leading-relaxed">
                Ketuk tiap layanan untuk melihat cakupan perawatan dan tanya jadwal langsung lewat WhatsApp.
              </p>
            </div>

            <div className="divide-y divide-neutral-300/80 border-b border-neutral-300/80">
              {preset.catalog.map((item, idx) => {
                const open = expandedId === item.id;
                return (
                  <div key={item.id} className="py-6">
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setExpandedId(open ? "" : item.id)}
                      className="w-full min-h-[48px] text-left flex items-center justify-between gap-4 group cursor-pointer"
                    >
                      <div className="flex items-baseline gap-5 min-w-0">
                        <span className="text-xs font-semibold tabular-nums text-[#8C6F47] shrink-0">
                          0{idx + 1}
                        </span>
                        <div className="min-w-0 space-y-1">
                          <span className="block text-xs font-medium text-neutral-500">
                            {item.category} · {item.unitNote}
                          </span>
                          <span className="block text-xl sm:text-2xl font-semibold tracking-tight text-[#111111] group-hover:text-[#8C6F47] transition-colors">
                            {item.title}
                          </span>
                        </div>
                      </div>
                      <span
                        className="w-9 h-9 rounded-full border border-neutral-300 flex items-center justify-center text-base text-neutral-700 shrink-0 group-hover:border-[#111111] transition-colors"
                        aria-hidden="true"
                      >
                        {open ? "−" : "+"}
                      </span>
                    </button>

                    {open && (
                      <div className="mt-5 pl-9 sm:pl-11 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                        <div className="md:col-span-8 space-y-3">
                          <p className="text-sm text-neutral-700 leading-relaxed">{item.summary}</p>
                          <ul className="flex flex-wrap gap-2">
                            {item.highlights.map((h) => (
                              <li
                                key={h}
                                className="text-xs px-3 py-1.5 rounded-full bg-white border border-neutral-200 text-neutral-700"
                              >
                                {h}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="md:col-span-4 flex md:justify-end">
                          <a
                            href={buildWhatsAppHref(
                              profile.whatsapp,
                              `Halo ${profile.name}, saya ingin menanyakan jadwal & detail layanan: ${item.title}.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#111111] hover:bg-neutral-800 text-white text-xs font-semibold inline-flex items-center justify-center transition-colors"
                          >
                            Tanya via WhatsApp
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 4: Compact Experience Steps */}
        <section id="proses" className="bg-white py-16 lg:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-xl mb-10 space-y-2">
              <p className="text-sm font-semibold text-[#8C6F47]">Alur Kunjungan</p>
              <h2 className="font-display-editorial text-3xl sm:text-4xl font-medium text-[#111111]">
                {preset.workflowHeading}
              </h2>
            </div>

            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {preset.workflow.map((step) => (
                <li key={step.code} className="pt-5 border-t border-neutral-200 space-y-2">
                  <span className="text-xs font-semibold tabular-nums text-[#8C6F47]">{step.code}</span>
                  <h3 className="text-base font-bold text-[#111111]">{step.title}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">{step.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Section 5: High-Contrast Jet Black Closing Contact Band (Zero Forms) */}
        <section id="kontak" className="bg-[#111111] text-white py-16 lg:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-sm font-medium text-[#D6B98C]">Reservasi &amp; Lokasi</p>
              <h2 className="font-display-editorial text-3xl sm:text-5xl font-medium leading-[1.08]">
                Mulai konsultasi singkat bersama tim {profile.name}.
              </h2>
              <p className="text-sm text-neutral-400 leading-relaxed max-w-lg">
                {profile.address || `Melayani wilayah ${profile.city} dan sekitarnya`}
              </p>
              <p className="text-sm font-semibold tabular-nums text-neutral-200">
                WhatsApp: +{profile.whatsapp}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
              <a
                href={generalWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-6 py-3 rounded-full bg-white hover:bg-neutral-200 text-[#111111] text-sm font-bold inline-flex items-center justify-center transition-colors"
              >
                Hubungi via WhatsApp
              </a>
              <a
                href={mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-5 py-3 rounded-full border border-white/20 hover:border-white text-white text-sm font-semibold inline-flex items-center justify-center transition-colors"
              >
                Buka Google Maps
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#111111] text-neutral-400 py-7 px-4 sm:px-6 text-xs">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <span>© {new Date().getFullYear()} {profile.name} · {profile.city}</span>
          <button
            type="button"
            onClick={onBackToStudio}
            className="text-[#D6B98C] font-semibold hover:underline cursor-pointer"
          >
            Contoh Demo Profil · DitCraft
          </button>
        </div>
      </footer>
    </div>
  );
}
