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
      <ClinicalProfileView
        profile={profile}
        preset={preset}
        media={media}
        onBackToStudio={onBackToStudio}
      />
    );
  }
  if (profile.style === "editorial") {
    return (
      <EditorialProfileView
        profile={profile}
        preset={preset}
        media={media}
        onBackToStudio={onBackToStudio}
      />
    );
  }
  return (
    <IndustrialProfileView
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
 * STYLE 1: ARCHITECTURAL INDUSTRIAL MONOGRAPH
 * Full-bleed blended dark hero, editorial service index + sticky visual stage
 * ============================================================================ */
function IndustrialProfileView({ profile, preset, media, onBackToStudio }: StyleViewProps) {
  const categories = React.useMemo(
    () => ["Semua", ...Array.from(new Set(preset.catalog.map((c) => c.category)))],
    [preset.catalog]
  );
  const [activeCategory, setActiveCategory] = React.useState("Semua");
  const [inspectedId, setInspectedId] = React.useState<string>(preset.catalog[0]?.id || "");
  const [selectedIds, setSelectedIds] = React.useState<string[]>([preset.catalog[0]?.id || ""]);
  const [senderName, setSenderName] = React.useState("");
  const [companyOrg, setCompanyOrg] = React.useState("");
  const [projectNote, setProjectNote] = React.useState("");

  React.useEffect(() => {
    setActiveCategory("Semua");
    const firstId = preset.catalog[0]?.id || "";
    setInspectedId(firstId);
    setSelectedIds(firstId ? [firstId] : []);
  }, [preset]);

  const filteredCatalog =
    activeCategory === "Semua"
      ? preset.catalog
      : preset.catalog.filter((item) => item.category === activeCategory);

  React.useEffect(() => {
    if (filteredCatalog.length > 0 && !filteredCatalog.some((c) => c.id === inspectedId)) {
      setInspectedId(filteredCatalog[0].id);
    }
  }, [filteredCatalog, inspectedId]);

  const inspectedItem =
    filteredCatalog.find((item) => item.id === inspectedId) || filteredCatalog[0] || preset.catalog[0];

  const toggleCatalogItem = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const selectedItems = preset.catalog.filter((c) => selectedIds.includes(c.id));

  const buildQuoteMessage = () => {
    const lines = [`Halo tim ${profile.name}, saya ingin meminta penawaran layanan:`];
    if (selectedItems.length > 0) {
      selectedItems.forEach((item, i) => lines.push(`${i + 1}. ${item.title}`));
    } else {
      lines.push(`- ${preset.sectorTag}`);
    }
    if (senderName.trim()) lines.push(`Nama: ${senderName.trim()}`);
    if (companyOrg.trim()) lines.push(`Perusahaan / Lokasi: ${companyOrg.trim()}`);
    if (projectNote.trim()) lines.push(`Catatan: ${projectNote.trim()}`);
    lines.push("Mohon info estimasi biaya dan ketersediaan jadwal. Terima kasih.");
    return lines.join("\n");
  };

  const quoteHref = buildWhatsAppHref(profile.whatsapp, buildQuoteMessage());

  return (
    <div className="min-h-screen bg-[#F4F3EF] text-[#11151C] font-sans antialiased selection:bg-[#E2A05B]/30 selection:text-[#11151C]">
      {/* Honest Demo Top Strip */}
      <div className="bg-[#070A0E] text-slate-300 border-b border-white/10 px-4 py-2 text-[11px]">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>
            Contoh demo profil usaha untuk <strong className="text-white">{profile.name}</strong> · Foto asli &amp; daftar layanan dapat disesuaikan sepenuhnya.
          </span>
          <button
            type="button"
            onClick={onBackToStudio}
            className="text-[#E2A05B] hover:text-white font-semibold underline underline-offset-2 cursor-pointer"
          >
            Dibuat oleh DitCraft
          </button>
        </div>
      </div>

      {/* Seamless Dark Architectural Header */}
      <header className="sticky top-0 z-30 bg-[#0B0F14]/92 backdrop-blur-md border-b border-white/10 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-md bg-white text-[#0B0F14] font-bold text-xs flex items-center justify-center shrink-0">
              {getInitials(profile.name)}
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">{profile.name}</p>
              <p className="text-[11px] text-slate-400 truncate">{preset.sectorTag}</p>
            </div>
          </a>

          <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-7 text-xs font-medium text-slate-300">
            <a href="#katalog" className="hover:text-white transition-colors">Layanan</a>
            <a href="#alur" className="hover:text-white transition-colors">Alur Kerja</a>
            <a href="#standar" className="hover:text-white transition-colors">Standar Vendor</a>
            <a href="#penawaran" className="hover:text-white transition-colors">Minta Penawaran</a>
          </nav>

          <a
            href={quoteHref}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-4 py-2 rounded-md bg-white hover:bg-slate-200 text-[#0B0F14] text-xs font-bold inline-flex items-center justify-center shrink-0 transition-colors"
          >
            Hubungi WA
          </a>
        </div>
      </header>

      <main id="top">
        {/* Full-Bleed Seamlessly Blended Dark Architectural Hero */}
        <section className="relative bg-[#0B0F14] text-white overflow-hidden">
          {/* Mobile top atmospheric image melting downward */}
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
              <div className="absolute inset-0 bg-[#0B0F14]/35" aria-hidden="true" />
            )}
          </div>

          {/* Desktop full-bleed blended image melting smoothly into #0B0F14 */}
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
                  ? "bg-gradient-to-r from-[#0B0F14] via-[#0B0F14]/75 to-[#0B0F14]/35"
                  : "bg-gradient-to-r from-[#0B0F14] via-[#0B0F14]/55 to-transparent"
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14] via-transparent to-[#0B0F14]/40" />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-12 lg:pt-24 lg:pb-14">
            <div className="max-w-2xl space-y-6">
              <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-sm font-medium">
                <span className="text-[#E2A05B]">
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

              <p className="text-lg sm:text-xl text-slate-200 leading-relaxed max-w-xl font-normal">
                {profile.tagline}
              </p>

              <p className="text-sm text-slate-400 leading-relaxed max-w-lg">
                {preset.heroSummary}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#penawaran"
                  className="min-h-[48px] px-6 py-3 rounded-md bg-white hover:bg-slate-200 text-[#0B0F14] text-sm font-bold inline-flex items-center justify-center transition-colors"
                >
                  {preset.primaryCta}
                </a>
                <a
                  href="#katalog"
                  className="min-h-[48px] px-6 py-3 rounded-md bg-white/8 hover:bg-white/15 text-white border border-white/15 text-sm font-semibold inline-flex items-center justify-center transition-colors"
                >
                  {preset.secondaryCta}
                </a>
              </div>
            </div>

            {/* Integrated Architectural Spec Strip (Replaces floating right box) */}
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

        {/* Interactive Editorial Index + Sticky Visual Feature Stage */}
        <section id="katalog" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#D8D4CA]">
            <div className="space-y-2 max-w-xl">
              <p className="text-sm font-semibold text-[#9A4A12]">Katalog &amp; Spesifikasi</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#11151C]">
                {preset.catalogHeading}
              </h2>
              <p className="text-sm text-[#4B5563] leading-relaxed">{preset.catalogSub}</p>
            </div>

            {/* Sleek Architectural Category Tabs */}
            <div
              className="flex flex-wrap lg:flex-nowrap items-center gap-1 sm:gap-2 shrink-0"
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
                    className={`min-h-[44px] px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer border-b-2 ${
                      active
                        ? "border-[#11151C] text-[#11151C]"
                        : "border-transparent text-[#5B6470] hover:text-[#11151C]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left 7 Cols: Editorial Index Rows (Zero Nested Boxes) */}
            <div className="lg:col-span-7 divide-y divide-[#D8D4CA] border-b border-[#D8D4CA]">
              {filteredCatalog.map((item, idx) => {
                const isInspected = inspectedItem?.id === item.id;
                const isSelected = selectedIds.includes(item.id);
                return (
                  <article
                    key={item.id}
                    className={`py-6 transition-colors ${
                      isInspected ? "bg-white/75 -mx-4 px-4 rounded-xl border-transparent" : ""
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setInspectedId(item.id)}
                        aria-expanded={isInspected}
                        className="text-left flex items-start gap-4 min-w-0 flex-1 cursor-pointer group"
                      >
                        <span
                          className={`text-sm font-bold tabular-nums pt-1 shrink-0 ${
                            isInspected ? "text-[#9A4A12]" : "text-[#7B838E]"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <div className="space-y-1.5 min-w-0">
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs">
                            <span className="font-semibold text-[#9A4A12]">{item.category}</span>
                            <span className="text-[#9CA3AF]" aria-hidden="true">·</span>
                            <span className="text-[#5B6470]">{item.unitNote}</span>
                          </div>
                          <h3 className="text-lg sm:text-xl font-bold text-[#11151C] group-hover:text-[#9A4A12] transition-colors leading-snug">
                            {item.title}
                          </h3>
                          <p className="text-sm text-[#4B5563] leading-relaxed">
                            {item.summary}
                          </p>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setInspectedId(item.id);
                          toggleCatalogItem(item.id);
                        }}
                        className={`min-h-[44px] px-4 py-2 rounded-md text-xs font-bold shrink-0 transition-colors cursor-pointer border ${
                          isSelected
                            ? "bg-[#11151C] text-white border-[#11151C]"
                            : "bg-white text-[#11151C] border-[#C9C4B8] hover:border-[#11151C]"
                        }`}
                      >
                        {isSelected ? "Masuk Draf ✓" : "+ Pilih Layanan"}
                      </button>
                    </div>

                    {/* Inline Scope Details on Mobile & Tablet */}
                    {isInspected && (
                      <div className="mt-4 pl-8 sm:pl-9 lg:hidden space-y-3">
                        <ul className="space-y-1.5 text-xs text-[#374151]">
                          {item.highlights.map((h) => (
                            <li key={h} className="flex items-start gap-2">
                              <span className="text-[#9A4A12] font-bold" aria-hidden="true">✓</span>
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                        <a
                          href={buildWhatsAppHref(
                            profile.whatsapp,
                            `Halo tim ${profile.name}, saya ingin tanya estimasi untuk layanan: ${item.title}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center min-h-[44px] text-xs font-semibold text-[#9A4A12] underline underline-offset-4"
                        >
                          Tanya estimasi layanan ini via WA
                        </a>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>

            {/* Right 5 Cols: Sticky Editorial Visual Stage (Desktop) */}
            {inspectedItem && (
              <aside className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24 bg-white rounded-2xl overflow-hidden border border-[#DFDBD2]">
                <div className="aspect-[4/3] overflow-hidden bg-[#11151C]">
                  <img
                    src={media.detailSrc}
                    alt={media.detailAlt}
                    width={960}
                    height={720}
                    loading="lazy"
                    className="w-full h-full object-cover demo-photo-lift"
                  />
                </div>
                <div className="p-6 space-y-5">
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-[#9A4A12]">
                      {inspectedItem.category} · {inspectedItem.unitNote}
                    </p>
                    <h3 className="text-xl font-bold text-[#11151C] leading-snug">
                      {inspectedItem.title}
                    </h3>
                    <p className="text-sm text-[#4B5563] leading-relaxed">
                      {inspectedItem.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#ECE9E2] space-y-2">
                    <p className="text-xs font-semibold text-[#11151C]">Ruang lingkup utama</p>
                    <ul className="space-y-2 text-xs text-[#374151]">
                      {inspectedItem.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <span className="text-[#9A4A12] font-bold" aria-hidden="true">✓</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#ECE9E2] flex items-center justify-between gap-3">
                    <a
                      href={buildWhatsAppHref(
                        profile.whatsapp,
                        `Halo tim ${profile.name}, saya ingin tanya estimasi untuk layanan: ${inspectedItem.title}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-4 py-2 rounded-md bg-[#11151C] hover:bg-[#272E3A] text-white text-xs font-bold inline-flex items-center justify-center transition-colors"
                    >
                      Tanya Layanan Ini
                    </a>
                    <a
                      href="#penawaran"
                      className="min-h-[44px] px-2 text-xs font-semibold text-[#9A4A12] hover:underline underline-offset-4 inline-flex items-center tabular-nums"
                    >
                      {selectedItems.length} terpilih di draf
                    </a>
                  </div>
                </div>
              </aside>
            )}
          </div>
        </section>

        {/* Architectural Numbered Workflow Band */}
        <section id="alur" className="bg-white border-y border-[#DFDBD2]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-20">
            <div className="max-w-2xl mb-12 space-y-2">
              <p className="text-sm font-semibold text-[#9A4A12]">Prosedur Operasional</p>
              <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#11151C]">
                {preset.workflowHeading}
              </h2>
            </div>

            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
              {preset.workflow.map((step) => (
                <li key={step.code} className="pt-5 border-t border-[#11151C]/20 space-y-2.5">
                  <span className="block text-3xl font-light tabular-nums text-[#9A4A12]">
                    {step.code}
                  </span>
                  <h3 className="text-base font-bold text-[#11151C]">{step.title}</h3>
                  <p className="text-sm text-[#4B5563] leading-relaxed">{step.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Vendor Standards & Matte Obsidian RFQ Composer */}
        <section id="standar" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#9A4A12]">Kesiapan Kerja Sama</p>
              <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#11151C]">
                {preset.strengthsHeading}
              </h2>
            </div>
            <div className="divide-y divide-[#D8D4CA] border-t border-[#D8D4CA]">
              {preset.strengths.map((s, idx) => (
                <div key={s.title} className="py-5 flex items-start gap-4">
                  <span className="text-xs font-bold tabular-nums text-[#9A4A12] pt-1">
                    0{idx + 1}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-[#11151C]">{s.title}</h3>
                    <p className="text-sm text-[#4B5563] leading-relaxed">{s.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div id="penawaran" className="lg:col-span-7 bg-[#0B0F14] text-white rounded-2xl p-6 sm:p-9 space-y-6">
            <div className="space-y-1.5">
              <p className="text-sm font-medium text-[#E2A05B]">Formulir Permintaan Penawaran</p>
              <h2 className="text-2xl font-bold tracking-tight">
                Kirim Kebutuhan ke WhatsApp {profile.name}
              </h2>
              <p className="text-sm text-slate-400">
                {selectedItems.length > 0
                  ? `${selectedItems.length} layanan dari katalog siap disertakan dalam pesan.`
                  : "Pilih layanan di katalog atas atau tulis detail kebutuhan proyek Anda di bawah."}
              </p>
            </div>

            {selectedItems.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {selectedItems.map((item) => (
                  <span
                    key={item.id}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/8 border border-white/15 text-xs text-slate-100"
                  >
                    <span>{item.title}</span>
                    <button
                      type="button"
                      onClick={() => toggleCatalogItem(item.id)}
                      aria-label={`Hapus ${item.title}`}
                      className="text-slate-400 hover:text-white cursor-pointer font-bold"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="indName" className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Nama PIC
                </label>
                <input
                  id="indName"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Misal: Pak Budi"
                  className="w-full min-h-[46px] px-3.5 py-2.5 rounded-md bg-white/6 border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#E2A05B]"
                />
              </div>
              <div>
                <label htmlFor="indOrg" className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Perusahaan / Lokasi
                </label>
                <input
                  id="indOrg"
                  type="text"
                  value={companyOrg}
                  onChange={(e) => setCompanyOrg(e.target.value)}
                  placeholder={`Misal: Kantor di ${profile.city}`}
                  className="w-full min-h-[46px] px-3.5 py-2.5 rounded-md bg-white/6 border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#E2A05B]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="indNote" className="block text-xs font-semibold text-slate-300 mb-1.5">
                Detail Singkat (Jumlah Unit / Target Jadwal)
              </label>
              <textarea
                id="indNote"
                rows={3}
                value={projectNote}
                onChange={(e) => setProjectNote(e.target.value)}
                placeholder="Misal: 12 unit AC kantor butuh kontrak cuci rutin atau 8 tabung APAR perlu refill bulan ini..."
                className="w-full px-3.5 py-2.5 rounded-md bg-white/6 border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#E2A05B] resize-none"
              />
            </div>

            <a
              href={quoteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[50px] px-6 py-3 rounded-md bg-white hover:bg-slate-200 text-[#0B0F14] text-sm font-bold inline-flex items-center justify-center transition-colors"
            >
              Kirim Permintaan Penawaran via WhatsApp
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#0B0F14] text-slate-400 py-9 px-4 sm:px-6 text-xs">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-semibold text-white text-sm">{profile.name}</p>
            <p>{profile.address || `Area layanan ${profile.city} dan sekitarnya`}</p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <span className="tabular-nums text-slate-300">WhatsApp: +{profile.whatsapp}</span>
            <button
              type="button"
              onClick={onBackToStudio}
              className="text-[#E2A05B] font-semibold hover:underline cursor-pointer"
            >
              Demo Profil · DitCraft
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ============================================================================
 * STYLE 2: SERENE SCANDINAVIAN ARCHITECTURAL STUDIO
 * Warm ivory canvas, Instrument Serif display, featured visual showcase + menu
 * ============================================================================ */
function ClinicalProfileView({ profile, preset, media, onBackToStudio }: StyleViewProps) {
  const categories = React.useMemo(
    () => ["Semua", ...Array.from(new Set(preset.catalog.map((c) => c.category)))],
    [preset.catalog]
  );
  const [activeCategory, setActiveCategory] = React.useState("Semua");
  const [activeId, setActiveId] = React.useState<string>(preset.catalog[0]?.id || "");
  const [pickedService, setPickedService] = React.useState(preset.catalog[0]?.title || "");
  const [pickedSlot, setPickedSlot] = React.useState(preset.bookingSlots[0] || "Pagi");
  const [guestName, setGuestName] = React.useState("");
  const [guestNote, setGuestNote] = React.useState("");

  React.useEffect(() => {
    setActiveCategory("Semua");
    setActiveId(preset.catalog[0]?.id || "");
    setPickedService(preset.catalog[0]?.title || "");
    setPickedSlot(preset.bookingSlots[0] || "Pagi");
  }, [preset]);

  const filteredCatalog =
    activeCategory === "Semua"
      ? preset.catalog
      : preset.catalog.filter((c) => c.category === activeCategory);

  React.useEffect(() => {
    if (filteredCatalog.length > 0 && !filteredCatalog.some((c) => c.id === activeId)) {
      setActiveId(filteredCatalog[0].id);
    }
  }, [filteredCatalog, activeId]);

  const activeTreatment =
    filteredCatalog.find((c) => c.id === activeId) || filteredCatalog[0] || preset.catalog[0];

  const bookingMessage = [
    `Halo admin ${profile.name}, saya ingin reservasi / menanyakan jadwal:`,
    `- Layanan: ${pickedService || preset.sectorTag}`,
    `- Pilihan Waktu: ${pickedSlot}`,
    guestName.trim() ? `- Nama: ${guestName.trim()}` : "",
    guestNote.trim() ? `- Catatan: ${guestNote.trim()}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const bookingHref = buildWhatsAppHref(profile.whatsapp, bookingMessage);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#172520] font-sans antialiased selection:bg-[#24594B]/15">
      {/* Subtle Demo Strip */}
      <div className="bg-[#172520] text-[#D7E2DC] px-4 py-2 text-[11px]">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>
            Pratinjau halaman profil untuk <strong className="text-white">{profile.name}</strong> · Foto ruang, jadwal operasional, &amp; daftar layanan dapat disesuaikan.
          </span>
          <button
            type="button"
            onClick={onBackToStudio}
            className="text-[#9FD1C0] hover:text-white font-semibold underline underline-offset-2 cursor-pointer"
          >
            Demo oleh DitCraft
          </button>
        </div>
      </div>

      {/* Airy Scandinavian Navigation */}
      <header className="sticky top-0 z-30 bg-[#FAF9F6]/94 backdrop-blur-xs border-b border-[#E5E1D8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-full bg-[#172520] text-[#FAF9F6] font-semibold text-xs flex items-center justify-center shrink-0">
              {getInitials(profile.name)}
            </span>
            <span className="text-sm font-semibold text-[#172520] truncate">{profile.name}</span>
          </a>

          <nav aria-label="Navigasi klinik" className="hidden md:flex items-center gap-7 text-xs font-medium text-[#4A5E56]">
            <a href="#layanan" className="hover:text-[#172520] transition-colors">Daftar Layanan</a>
            <a href="#alur" className="hover:text-[#172520] transition-colors">Pengalaman Kunjungan</a>
            <a href="#reservasi" className="hover:text-[#172520] transition-colors">Atur Jadwal</a>
            <a href="#lokasi" className="hover:text-[#172520] transition-colors">Lokasi</a>
          </nav>

          <a
            href="#reservasi"
            className="min-h-[44px] px-5 py-2 rounded-full bg-[#172520] hover:bg-[#24594B] text-white text-xs font-semibold inline-flex items-center justify-center shrink-0 transition-colors"
          >
            Atur Jadwal
          </a>
        </div>
      </header>

      <main id="top">
        {/* Asymmetric Sunlit Architectural Split Hero */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-16 lg:pt-16 lg:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-sm font-medium">
              <span className="text-[#24594B]">
                {preset.sectorTag} · <span className="text-[#4A5E56]">{profile.city}</span>
              </span>
              {profile.rating > 0 && (
                <span className="tabular-nums font-semibold text-[#172520]">
                  ★ {profile.rating.toFixed(1)} ({profile.reviews} ulasan)
                </span>
              )}
            </div>

            <h1 className="font-display-clinical text-5xl sm:text-6xl lg:text-[66px] leading-[1.03] tracking-[-0.015em] text-[#172520]">
              {profile.name}
            </h1>

            <p className="text-lg sm:text-xl text-[#33463F] leading-relaxed max-w-xl">
              {profile.tagline}
            </p>

            <p className="text-sm text-[#546860] leading-relaxed max-w-lg">
              {preset.heroSummary}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#reservasi"
                className="min-h-[48px] px-7 py-3 rounded-full bg-[#172520] hover:bg-[#24594B] text-white text-sm font-semibold inline-flex items-center justify-center transition-colors"
              >
                {preset.primaryCta}
              </a>
              <a
                href="#layanan"
                className="min-h-[48px] px-4 py-3 text-sm font-semibold text-[#24594B] hover:text-[#172520] underline underline-offset-4 inline-flex items-center transition-colors"
              >
                {preset.secondaryCta}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-[28px] overflow-hidden bg-[#ECEAE3] aspect-[4/3] sm:aspect-[5/4]">
              <img
                src={media.heroSrc}
                alt={media.heroAlt}
                width={1344}
                height={756}
                fetchPriority="high"
                className="w-full h-full object-cover demo-photo-lift"
              />
              <div
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#172520]/45 to-transparent pointer-events-none"
                aria-hidden="true"
              />
              {/* Single Intentional Frosted Caption Chip (Glass Dose = 1) */}
              <div className="absolute left-4 right-4 sm:right-auto bottom-4 max-w-sm rounded-2xl bg-[#FAF9F6]/90 backdrop-blur-md px-4 py-3 border border-white/60">
                <p className="text-[11px] font-semibold text-[#24594B]">Lokasi &amp; Kunjungan</p>
                <p className="text-xs font-medium text-[#172520] leading-snug mt-0.5 line-clamp-2">
                  {profile.address || `Melayani area ${profile.city} dan sekitarnya`}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Visual Treatment Stage + Interactive Spa Menu List (Zero 2x2 Box Grid) */}
        <section id="layanan" className="bg-white border-y border-[#E5E1D8]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="space-y-2 max-w-xl">
                <p className="text-sm font-semibold text-[#24594B]">Menu Layanan</p>
                <h2 className="font-display-clinical text-4xl sm:text-5xl leading-[1.06] text-[#172520]">
                  {preset.catalogHeading}
                </h2>
              </div>

              {/* Soft Limestone Segmented Filter */}
              <div
                className="inline-flex flex-wrap gap-1 p-1.5 rounded-full bg-[#F1EFEA] self-start"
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
                      className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? "bg-[#172520] text-white"
                          : "text-[#4A5E56] hover:text-[#172520]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left 5 Cols: Featured Treatment Showcase Plate */}
              {activeTreatment && (
                <div className="lg:col-span-5 space-y-6">
                  <div className="rounded-2xl overflow-hidden bg-[#F1EFEA] aspect-[4/3]">
                    <img
                      src={media.detailSrc}
                      alt={media.detailAlt}
                      width={960}
                      height={720}
                      loading="lazy"
                      className="w-full h-full object-cover demo-photo-lift"
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#24594B]">{activeTreatment.category}</span>
                      <span className="text-[#5A6D65]">{activeTreatment.unitNote}</span>
                    </div>
                    <h3 className="font-display-clinical text-3xl leading-tight text-[#172520]">
                      {activeTreatment.title}
                    </h3>
                    <p className="text-sm text-[#4A5E56] leading-relaxed">
                      {activeTreatment.summary}
                    </p>
                    <ul className="space-y-2 pt-1 text-xs text-[#2B3F38]">
                      {activeTreatment.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <span className="text-[#24594B] font-bold" aria-hidden="true">✓</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setPickedService(activeTreatment.title);
                          document.getElementById("reservasi")?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="w-full min-h-[48px] px-5 py-3 rounded-full bg-[#24594B] hover:bg-[#172520] text-white text-sm font-semibold transition-colors cursor-pointer"
                      >
                        Jadwalkan Layanan Ini
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Right 7 Cols: Interactive Treatment Directory List */}
              <div className="lg:col-span-7 divide-y divide-[#E7E3DB] border-t border-b border-[#E7E3DB]">
                {filteredCatalog.map((item, idx) => {
                  const isFocused = activeTreatment?.id === item.id;
                  const isBooked = pickedService === item.title;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveId(item.id);
                        setPickedService(item.title);
                      }}
                      className={`w-full text-left py-6 px-4 sm:px-5 transition-colors cursor-pointer flex items-start justify-between gap-5 ${
                        isFocused ? "bg-[#F2F6F4]" : "hover:bg-[#FAF9F6]"
                      }`}
                    >
                      <div className="flex items-start gap-4 min-w-0">
                        <span className="font-display-clinical italic text-2xl leading-none text-[#24594B] pt-0.5 tabular-nums shrink-0">
                          0{idx + 1}
                        </span>
                        <div className="space-y-1 min-w-0">
                          <p className="text-xs font-medium text-[#5A6D65]">
                            {item.category} · {item.unitNote}
                          </p>
                          <p className="text-base sm:text-lg font-semibold text-[#172520] leading-snug">
                            {item.title}
                          </p>
                          <p className="text-xs sm:text-sm text-[#4A5E56] leading-relaxed line-clamp-2">
                            {item.summary}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`shrink-0 self-center text-xs font-semibold px-3 py-1.5 rounded-full transition-colors ${
                          isBooked
                            ? "bg-[#172520] text-white"
                            : "text-[#24594B] bg-[#E8F1EE]"
                        }`}
                      >
                        {isBooked ? "Dipilih ✓" : "Detail"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Concierge Booking & Care Standards Split */}
        <section id="reservasi" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Care Standards & Visit Flow */}
          <div id="alur" className="lg:col-span-6 space-y-8">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#24594B]">Kenyamanan &amp; Standar</p>
              <h2 className="font-display-clinical text-4xl leading-tight text-[#172520]">
                {preset.strengthsHeading}
              </h2>
            </div>

            <div className="divide-y divide-[#E5E1D8] border-t border-[#E5E1D8]">
              {preset.strengths.map((s, idx) => (
                <div key={s.title} className="py-5 flex items-start gap-4">
                  <span className="font-display-clinical italic text-2xl leading-none text-[#24594B] pt-0.5 tabular-nums">
                    0{idx + 1}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-[#172520]">{s.title}</h3>
                    <p className="text-sm text-[#4A5E56] leading-relaxed">{s.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div id="lokasi" className="p-6 rounded-2xl bg-[#F1EFEA] space-y-1.5 text-sm">
              <p className="font-semibold text-[#172520]">Lokasi &amp; Kontak Resmi</p>
              <p className="text-[#4A5E56]">
                {profile.address || `Wilayah ${profile.city} dan sekitarnya`}
              </p>
              <p className="tabular-nums text-[#24594B] font-semibold">
                WhatsApp: +{profile.whatsapp}
              </p>
            </div>
          </div>

          {/* Concierge Reservation Card */}
          <div className="lg:col-span-6 bg-white rounded-3xl border border-[#E5E1D8] p-6 sm:p-9 space-y-5">
            <div className="space-y-1.5">
              <p className="text-sm font-semibold text-[#24594B]">Reservasi Cepat</p>
              <h2 className="font-display-clinical text-3xl sm:text-4xl text-[#172520]">
                Atur jadwal kunjungan via WhatsApp
              </h2>
              <p className="text-sm text-[#546860]">
                Pilih layanan dan preferensi waktu, pesan otomatis tersusun rapi ke admin {profile.name}.
              </p>
            </div>

            <div>
              <label htmlFor="clinService" className="block text-xs font-semibold text-[#172520] mb-1.5">
                Layanan yang Diminati
              </label>
              <select
                id="clinService"
                value={pickedService}
                onChange={(e) => setPickedService(e.target.value)}
                className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#DDD8CE] text-sm font-medium text-[#172520] focus:outline-none focus:ring-2 focus:ring-[#24594B]"
              >
                {preset.catalog.map((c) => (
                  <option key={c.id} value={c.title}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <span className="block text-xs font-semibold text-[#172520]">Preferensi Sesi Kunjungan</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {preset.bookingSlots.map((slot) => {
                  const active = pickedSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setPickedSlot(slot)}
                      className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                        active
                          ? "bg-[#172520] text-white border-[#172520]"
                          : "bg-[#FAF9F6] text-[#33463F] border-[#DDD8CE] hover:bg-[#F1EFEA]"
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="clinName" className="block text-xs font-semibold text-[#172520] mb-1.5">
                Nama Anda
              </label>
              <input
                id="clinName"
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Nama lengkap atau panggilan"
                className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#DDD8CE] text-sm text-[#172520] focus:outline-none focus:ring-2 focus:ring-[#24594B]"
              />
            </div>

            <div>
              <label htmlFor="clinNote" className="block text-xs font-semibold text-[#172520] mb-1.5">
                Keluhan / Pertanyaan Singkat (Opsional)
              </label>
              <textarea
                id="clinNote"
                rows={2}
                value={guestNote}
                onChange={(e) => setGuestNote(e.target.value)}
                placeholder="Misal: mau tanya jadwal kosong besok sore atau estimasi biaya..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#DDD8CE] text-sm text-[#172520] focus:outline-none focus:ring-2 focus:ring-[#24594B] resize-none"
              />
            </div>

            <a
              href={bookingHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[50px] px-6 py-3 rounded-full bg-[#172520] hover:bg-[#24594B] text-white text-sm font-semibold inline-flex items-center justify-center transition-colors"
            >
              Konfirmasi Jadwal ke WhatsApp
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E5E1D8] bg-white py-8 px-4 sm:px-6 text-xs text-[#546860]">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <span>© {new Date().getFullYear()} {profile.name} · {profile.city}</span>
          <button
            type="button"
            onClick={onBackToStudio}
            className="text-[#24594B] font-semibold hover:underline cursor-pointer"
          >
            Contoh Demo Profil · DitCraft
          </button>
        </div>
      </footer>
    </div>
  );
}

/* ============================================================================
 * STYLE 3: QUIET LUXURY ATELIER / LOOKBOOK
 * Full-bleed linen-blended hero, sticky 3:4 lookbook plate + editorial menu
 * ============================================================================ */
function EditorialProfileView({ profile, preset, media, onBackToStudio }: StyleViewProps) {
  const [expandedId, setExpandedId] = React.useState<string>(preset.catalog[0]?.id || "");
  const [guestName, setGuestName] = React.useState("");
  const [guestNeed, setGuestNeed] = React.useState(preset.catalog[0]?.title || "");
  const [guestMsg, setGuestMsg] = React.useState("");

  React.useEffect(() => {
    setExpandedId(preset.catalog[0]?.id || "");
    setGuestNeed(preset.catalog[0]?.title || "");
  }, [preset]);

  const activeIndex = Math.max(
    0,
    preset.catalog.findIndex((c) => c.id === expandedId)
  );
  const activeItem = preset.catalog[activeIndex] || preset.catalog[0];

  const consultHref = buildWhatsAppHref(
    profile.whatsapp,
    [
      `Halo ${profile.name}, saya tertarik konsultasi / reservasi:`,
      `- Topik: ${guestNeed || preset.sectorTag}`,
      guestName.trim() ? `- Nama: ${guestName.trim()}` : "",
      guestMsg.trim() ? `- Catatan: ${guestMsg.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n")
  );

  return (
    <div className="min-h-screen bg-[#F6F1EA] text-[#1A1614] font-sans antialiased selection:bg-[#8B4732]/20">
      {/* Subtle Demo Strip */}
      <div className="bg-[#1A1614] text-[#D8CFC5] px-4 py-2 text-[11px]">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>
            Contoh tampilan katalog brand untuk <strong className="text-white">{profile.name}</strong> · Foto asli &amp; daftar paket akan disesuaikan.
          </span>
          <button
            type="button"
            onClick={onBackToStudio}
            className="text-[#E5C199] hover:text-white font-semibold underline underline-offset-2 cursor-pointer"
          >
            Demo oleh DitCraft
          </button>
        </div>
      </div>

      {/* Minimal Editorial Masthead */}
      <header className="sticky top-0 z-30 bg-[#F6F1EA]/94 backdrop-blur-xs border-b border-[#E3D9CC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="font-display-editorial text-xl font-semibold tracking-tight text-[#1A1614] truncate"
          >
            {profile.name}
          </a>

          <nav aria-label="Navigasi editorial" className="hidden md:flex items-center gap-8 text-xs font-medium text-[#5A524C]">
            <a href="#katalog" className="hover:text-[#1A1614] transition-colors">Menu &amp; Kurasi</a>
            <a href="#komitmen" className="hover:text-[#1A1614] transition-colors">Pendekatan</a>
            <a href="#konsultasi" className="hover:text-[#1A1614] transition-colors">Konsultasi WA</a>
          </nav>

          <a
            href="#konsultasi"
            className="min-h-[44px] px-5 py-2 rounded-sm bg-[#1A1614] hover:bg-[#8B4732] text-[#F6F1EA] text-xs font-semibold inline-flex items-center justify-center shrink-0 transition-colors"
          >
            Reservasi WA
          </a>
        </div>
      </header>

      <main id="top">
        {/* Seamlessly Blended Magazine Cover Hero */}
        <section className="relative overflow-hidden border-b border-[#E3D9CC]">
          {/* Mobile top blended visual */}
          <div className="relative h-64 sm:h-80 lg:hidden overflow-hidden">
            <img
              src={media.heroSrc}
              alt={media.heroAlt}
              width={1344}
              height={756}
              fetchPriority="high"
              className="w-full h-full object-cover object-center demo-hero-blend-bottom"
            />
          </div>

          {/* Desktop right-anchored photograph melting organically into #F6F1EA */}
          <div
            className="hidden lg:block absolute inset-y-0 right-0 w-[64%] pointer-events-none select-none"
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
                media.heroTone === "dark"
                  ? "bg-gradient-to-r from-[#F6F1EA] via-[#F6F1EA]/92 via-42% to-[#F6F1EA]/12"
                  : "bg-gradient-to-r from-[#F6F1EA] via-[#F6F1EA]/75 via-35% to-transparent"
              }`}
            />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-14 lg:pt-24 lg:pb-20">
            <div className="max-w-xl space-y-6">
              <p className="text-sm font-medium text-[#8B4732]">
                {preset.sectorTag} · {profile.city}
              </p>

              <h1 className="font-display-editorial text-4xl sm:text-6xl lg:text-[66px] font-medium tracking-[-0.025em] leading-[1.04] text-[#1A1614]">
                {profile.name}
              </h1>

              <p className="text-lg sm:text-xl text-[#2E2825] leading-relaxed font-normal">
                {profile.tagline}
              </p>

              <p className="text-sm text-[#5A524C] leading-relaxed max-w-lg">
                {preset.heroSummary}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#konsultasi"
                  className="min-h-[48px] px-6 py-3 rounded-sm bg-[#8B4732] hover:bg-[#703725] text-white text-sm font-semibold inline-flex items-center justify-center transition-colors"
                >
                  {preset.primaryCta}
                </a>
                <a
                  href="#katalog"
                  className="min-h-[48px] px-3 py-3 text-sm font-semibold text-[#1A1614] hover:text-[#8B4732] underline underline-offset-4 inline-flex items-center transition-colors"
                >
                  {preset.secondaryCta}
                </a>
              </div>

              <div className="pt-6 border-t border-[#DDD2C4] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#5A524C]">
                <span>{profile.address || `${profile.city} dan sekitarnya`}</span>
                {profile.rating > 0 && (
                  <span className="font-semibold tabular-nums text-[#8B4732]">
                    ★ {profile.rating.toFixed(1)} di Google Maps ({profile.reviews} ulasan)
                  </span>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Sticky Lookbook Plate + Interactive Serif Accordion Catalog */}
        <section id="katalog" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#1A1614]">
            <div className="space-y-1.5">
              <p className="text-sm font-medium text-[#8B4732]">Kurasi Layanan</p>
              <h2 className="font-display-editorial text-3xl sm:text-4xl font-medium text-[#1A1614]">
                {preset.catalogHeading}
              </h2>
            </div>
            <p className="text-sm text-[#5A524C] max-w-sm leading-relaxed">{preset.catalogSub}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left 5 Cols: Sticky Portrait Lookbook Plate */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-3">
              <div className="overflow-hidden bg-[#EAE1D4] aspect-[4/3] lg:aspect-[3/4]">
                <img
                  src={media.detailSrc}
                  alt={media.detailAlt}
                  width={864}
                  height={1152}
                  loading="lazy"
                  className="w-full h-full object-cover demo-photo-lift"
                />
              </div>
              {activeItem && (
                <div className="flex items-baseline justify-between gap-4 pt-1 text-xs text-[#5A524C]">
                  <span className="font-medium text-[#1A1614] truncate">{activeItem.title}</span>
                  <span className="tabular-nums shrink-0 text-[#8B4732] font-semibold">
                    0{activeIndex + 1} / 0{preset.catalog.length}
                  </span>
                </div>
              )}
            </aside>

            {/* Right 7 Cols: Editorial Accordion Menu */}
            <div className="lg:col-span-7 divide-y divide-[#DDD2C4] border-b border-[#DDD2C4]">
              {preset.catalog.map((item, idx) => {
                const open = expandedId === item.id;
                return (
                  <div key={item.id} className="py-6">
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => {
                        setExpandedId(open ? "" : item.id);
                        setGuestNeed(item.title);
                      }}
                      className="w-full min-h-[48px] text-left flex items-start justify-between gap-4 group cursor-pointer"
                    >
                      <div className="flex items-baseline gap-4 min-w-0">
                        <span className="font-display-editorial italic text-lg text-[#8B4732] tabular-nums shrink-0">
                          0{idx + 1}
                        </span>
                        <div className="min-w-0 space-y-1">
                          <span className="block text-xs text-[#6E655E] font-medium">
                            {item.category} · {item.unitNote}
                          </span>
                          <span className="block font-display-editorial text-xl sm:text-2xl font-medium text-[#1A1614] group-hover:text-[#8B4732] transition-colors leading-snug">
                            {item.title}
                          </span>
                        </div>
                      </div>
                      <span
                        className="text-xl font-light text-[#6E655E] shrink-0 pt-1"
                        aria-hidden="true"
                      >
                        {open ? "−" : "+"}
                      </span>
                    </button>

                    {open && (
                      <div className="mt-4 pl-8 sm:pl-10 space-y-4">
                        <p className="text-sm text-[#453F3B] leading-relaxed">{item.summary}</p>
                        <ul className="flex flex-wrap gap-2">
                          {item.highlights.map((h) => (
                            <li
                              key={h}
                              className="text-xs px-3 py-1.5 rounded-sm bg-[#EDE5DA] text-[#3B3531]"
                            >
                              {h}
                            </li>
                          ))}
                        </ul>
                        <div className="pt-1">
                          <a
                            href={buildWhatsAppHref(
                              profile.whatsapp,
                              `Halo ${profile.name}, saya ingin tanya jadwal & info untuk: ${item.title}.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[44px] px-5 py-2 rounded-sm bg-[#1A1614] hover:bg-[#8B4732] text-[#F6F1EA] text-xs font-semibold inline-flex items-center justify-center transition-colors"
                          >
                            Tanya Layanan via WA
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

        {/* High-Contrast Dark Espresso Manifesto Band */}
        <section id="komitmen" className="bg-[#1A1614] text-[#F6F1EA]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-24 space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
              <div className="md:col-span-7 space-y-2">
                <p className="text-sm font-medium text-[#E5C199]">Pendekatan Kami</p>
                <h2 className="font-display-editorial text-3xl sm:text-5xl font-medium leading-[1.08]">
                  {preset.strengthsHeading}
                </h2>
              </div>
              <p className="md:col-span-5 text-sm text-[#C7BEB4] leading-relaxed">
                {preset.workflowHeading}: {preset.workflow.map((w) => w.title).join(" · ")}.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-white/12">
              {preset.strengths.map((s, idx) => (
                <div key={s.title} className="space-y-2">
                  <span className="font-display-editorial italic text-xl text-[#E5C199] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="text-lg font-semibold text-white">{s.title}</h3>
                  <p className="text-sm text-[#C7BEB4] leading-relaxed">{s.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stationery-Style Direct Consultation Section */}
        <section id="konsultasi" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-sm font-medium text-[#8B4732]">Kontak &amp; Reservasi</p>
            <h2 className="font-display-editorial text-3xl sm:text-4xl font-medium leading-tight text-[#1A1614]">
              Mulai konsultasi singkat lewat WhatsApp
            </h2>
            <p className="text-sm text-[#5A524C] leading-relaxed">
              Kirim kebutuhan atau waktu luang Anda. Admin {profile.name} siap membantu memilihkan layanan dan jadwal terbaik.
            </p>
            <div className="pt-4 border-t border-[#DDD2C4] text-sm text-[#453F3B] space-y-1">
              <p className="font-semibold text-[#1A1614]">{profile.name}</p>
              <p>{profile.address || `Area ${profile.city}`}</p>
              <p className="tabular-nums font-semibold text-[#8B4732]">+{profile.whatsapp}</p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#E3D9CC] p-6 sm:p-9 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="edName" className="block text-xs font-semibold text-[#2E2825] mb-1">
                  Nama Anda
                </label>
                <input
                  id="edName"
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Nama panggilan"
                  className="w-full min-h-[44px] px-1 py-2 bg-transparent border-0 border-b border-[#CFC3B4] text-sm text-[#1A1614] placeholder:text-[#9A9086] focus:outline-none focus:border-[#8B4732]"
                />
              </div>
              <div>
                <label htmlFor="edNeed" className="block text-xs font-semibold text-[#2E2825] mb-1">
                  Pilihan Layanan
                </label>
                <select
                  id="edNeed"
                  value={guestNeed}
                  onChange={(e) => setGuestNeed(e.target.value)}
                  className="w-full min-h-[44px] px-1 py-2 bg-transparent border-0 border-b border-[#CFC3B4] text-sm text-[#1A1614] focus:outline-none focus:border-[#8B4732]"
                >
                  {preset.catalog.map((c) => (
                    <option key={c.id} value={c.title}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="edMsg" className="block text-xs font-semibold text-[#2E2825] mb-1">
                Catatan / Rencana Jadwal
              </label>
              <textarea
                id="edMsg"
                rows={3}
                value={guestMsg}
                onChange={(e) => setGuestMsg(e.target.value)}
                placeholder="Ceritakan singkat kebutuhan atau hari kunjungan yang diinginkan..."
                className="w-full px-1 py-2 bg-transparent border-0 border-b border-[#CFC3B4] text-sm text-[#1A1614] placeholder:text-[#9A9086] focus:outline-none focus:border-[#8B4732] resize-none"
              />
            </div>

            <a
              href={consultHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[50px] px-6 py-3 rounded-sm bg-[#8B4732] hover:bg-[#703725] text-white text-sm font-semibold inline-flex items-center justify-center transition-colors"
            >
              Lanjut ke WhatsApp {profile.name}
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E3D9CC] py-8 px-4 sm:px-6 text-xs text-[#6E655E]">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <button
            type="button"
            onClick={onBackToStudio}
            className="text-[#8B4732] font-semibold hover:underline cursor-pointer"
          >
            Contoh Demo Profil · DitCraft
          </button>
        </div>
      </footer>
    </div>
  );
}
