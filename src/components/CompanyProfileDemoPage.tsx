import * as React from "react";
import {
  DEMO_NICHE_PRESETS,
  buildWhatsAppHref,
  decodeDemoProfileFromSearch,
  type DecodedDemoProfile,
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

  React.useEffect(() => {
    document.title = `${profile.name} | ${preset.sectorTag}`;
  }, [profile.name, preset.sectorTag]);

  if (profile.style === "clinical") {
    return <ClinicalProfileView profile={profile} preset={preset} onBackToStudio={onBackToStudio} />;
  }
  if (profile.style === "editorial") {
    return <EditorialProfileView profile={profile} preset={preset} onBackToStudio={onBackToStudio} />;
  }
  return <IndustrialProfileView profile={profile} preset={preset} onBackToStudio={onBackToStudio} />;
}

interface StyleViewProps {
  profile: DecodedDemoProfile;
  preset: DemoNichePreset;
  onBackToStudio: () => void;
}

/* ============================================================================
 * STYLE 1: CORPORATE INDUSTRIAL (B2B, Kontraktor HVAC, APAR, Pest Control)
 * ============================================================================ */
function IndustrialProfileView({ profile, preset, onBackToStudio }: StyleViewProps) {
  const categories = React.useMemo(
    () => ["Semua", ...Array.from(new Set(preset.catalog.map((c) => c.category)))],
    [preset.catalog]
  );
  const [activeCategory, setActiveCategory] = React.useState("Semua");
  const [selectedIds, setSelectedIds] = React.useState<string[]>([preset.catalog[0]?.id || ""]);
  const [senderName, setSenderName] = React.useState("");
  const [companyOrg, setCompanyOrg] = React.useState("");
  const [projectNote, setProjectNote] = React.useState("");

  React.useEffect(() => {
    setActiveCategory("Semua");
    setSelectedIds(preset.catalog[0] ? [preset.catalog[0].id] : []);
  }, [preset]);

  const filteredCatalog =
    activeCategory === "Semua"
      ? preset.catalog
      : preset.catalog.filter((item) => item.category === activeCategory);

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
    <div className="min-h-screen bg-white text-[#0F172A] font-sans antialiased selection:bg-sky-200 selection:text-slate-900">
      {/* Subtle Honest Demo Strip */}
      <div className="bg-[#0B1220] text-slate-300 border-b border-slate-800 px-4 py-2 text-[11px]">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>
            Contoh demo profil usaha untuk <strong className="text-white">{profile.name}</strong> · Foto asli &amp; daftar layanan dapat disesuaikan sepenuhnya.
          </span>
          <button
            type="button"
            onClick={onBackToStudio}
            className="text-sky-400 hover:text-sky-300 font-semibold underline underline-offset-2 cursor-pointer"
          >
            Dibuat oleh DitCraft
          </button>
        </div>
      </div>

      {/* Corporate Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3 min-w-0">
            <span className="w-10 h-10 rounded-lg bg-[#0F172A] text-white font-bold text-sm flex items-center justify-center shrink-0 tracking-wide">
              {getInitials(profile.name)}
            </span>
            <div className="min-w-0">
              <p className="text-sm font-bold text-slate-900 truncate">{profile.name}</p>
              <p className="text-[11px] text-slate-500 truncate">{preset.sectorTag}</p>
            </div>
          </a>

          <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-6 text-xs font-semibold text-slate-600">
            <a href="#katalog" className="hover:text-slate-900 transition-colors">Katalog Layanan</a>
            <a href="#alur" className="hover:text-slate-900 transition-colors">Alur Kerja</a>
            <a href="#standar" className="hover:text-slate-900 transition-colors">Standar Vendor</a>
            <a href="#penawaran" className="hover:text-slate-900 transition-colors">Minta Penawaran</a>
          </nav>

          <a
            href={quoteHref}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-4 py-2 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-bold inline-flex items-center justify-center shrink-0 transition-colors"
          >
            Hubungi WA
          </a>
        </div>
      </header>

      <main id="top">
        {/* Asymmetric Split Hero (Deep Slate Navy) */}
        <section className="bg-[#0F172A] text-white border-b border-slate-800">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-300">
                <span className="w-2 h-2 rounded-full bg-amber-400" aria-hidden="true" />
                <span>{preset.sectorTag} · {profile.city}</span>
              </div>

              <h1 className="text-3xl sm:text-[42px] font-bold tracking-tight leading-[1.14] text-white">
                {profile.name}
              </h1>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                {profile.tagline}
              </p>

              <p className="text-sm text-slate-400 leading-relaxed max-w-2xl">
                {preset.heroSummary}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#penawaran"
                  className="min-h-[46px] px-5 py-3 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-bold inline-flex items-center justify-center transition-colors"
                >
                  {preset.primaryCta}
                </a>
                <a
                  href="#katalog"
                  className="min-h-[46px] px-5 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 text-sm font-semibold inline-flex items-center justify-center transition-colors"
                >
                  {preset.secondaryCta}
                </a>
              </div>
            </div>

            {/* Right: Vendor Readiness Specification Table */}
            <aside className="lg:col-span-5 bg-[#162033] border border-slate-700/80 rounded-xl overflow-hidden">
              <div className="px-5 py-3.5 border-b border-slate-700/80 flex items-center justify-between gap-2 bg-slate-900/60">
                <span className="font-mono text-[11px] uppercase tracking-wider text-sky-300 font-semibold">
                  {preset.specLabel}
                </span>
                {profile.rating > 0 && (
                  <span className="font-mono text-xs font-bold text-amber-300">
                    ★ {profile.rating.toFixed(1)} ({profile.reviews} ulasan Maps)
                  </span>
                )}
              </div>
              <dl className="divide-y divide-slate-700/70 text-xs">
                <div className="px-5 py-3.5 flex flex-col gap-0.5">
                  <dt className="text-slate-400 font-medium">Area Operasional</dt>
                  <dd className="text-slate-100 font-semibold">
                    {profile.address ? profile.address : `${profile.city} dan sekitarnya`}
                  </dd>
                </div>
                {preset.specRows.map((row) => (
                  <div key={row.label} className="px-5 py-3.5 flex flex-col gap-0.5">
                    <dt className="text-slate-400 font-medium">{row.label}</dt>
                    <dd className="text-slate-100 font-semibold">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </section>

        {/* Interactive Service Catalog & Quote Selector */}
        <section id="katalog" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-slate-200">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-wider text-[#0284C7] font-semibold">
                Katalog &amp; Spesifikasi
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                {preset.catalogHeading}
              </h2>
              <p className="text-sm text-slate-600">{preset.catalogSub}</p>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter kategori layanan">
              {categories.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat)}
                    className={`min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                      active
                        ? "bg-[#0F172A] text-white border-[#0F172A]"
                        : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredCatalog.map((item) => {
              const isSelected = selectedIds.includes(item.id);
              return (
                <article
                  key={item.id}
                  className={`rounded-xl border p-6 flex flex-col justify-between gap-5 transition-colors ${
                    isSelected
                      ? "border-[#0284C7] bg-sky-50/40"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-semibold text-[#0369A1]">{item.category}</span>
                      <span className="text-slate-500 font-medium">{item.unitNote}</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 leading-snug">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.summary}</p>
                    <ul className="space-y-1.5 pt-1 text-xs text-slate-700">
                      {item.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="text-[#0284C7] font-bold" aria-hidden="true">✓</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => toggleCatalogItem(item.id)}
                      className={`min-h-[44px] px-4 py-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-[#0284C7] text-white border-[#0284C7]"
                          : "bg-white text-slate-800 border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      {isSelected ? "Terpilih di Penawaran ✓" : "+ Pilih ke Penawaran"}
                    </button>
                    <a
                      href={buildWhatsAppHref(
                        profile.whatsapp,
                        `Halo tim ${profile.name}, saya ingin tanya estimasi untuk layanan: ${item.title}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-3 py-2 text-xs font-semibold text-[#0369A1] hover:underline inline-flex items-center"
                    >
                      Tanya langsung
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Operational Workflow Band */}
        <section id="alur" className="bg-slate-50 border-y border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
            <div className="max-w-2xl mb-10 space-y-2">
              <p className="font-mono text-xs uppercase tracking-wider text-[#0284C7] font-semibold">
                Prosedur Operasional
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                {preset.workflowHeading}
              </h2>
            </div>

            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 border border-slate-200 rounded-xl overflow-hidden">
              {preset.workflow.map((step) => (
                <li key={step.code} className="bg-white p-6 space-y-2.5">
                  <span className="font-mono text-xs font-bold text-[#0284C7]">{step.code}</span>
                  <h3 className="text-base font-bold text-slate-900">{step.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{step.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Vendor Standards & Direct Quote Form */}
        <section id="standar" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-wider text-[#0284C7] font-semibold">
                Kesiapan Kerja Sama
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                {preset.strengthsHeading}
              </h2>
            </div>
            <div className="divide-y divide-slate-200 border-t border-slate-200">
              {preset.strengths.map((s, idx) => (
                <div key={s.title} className="py-4 flex items-start gap-4">
                  <span className="font-mono text-xs font-bold text-slate-400 pt-0.5">
                    0{idx + 1}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-slate-900">{s.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{s.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div id="penawaran" className="lg:col-span-6 bg-[#0F172A] text-white rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="space-y-1">
              <p className="font-mono text-[11px] uppercase tracking-wider text-sky-300 font-semibold">
                Formulir Permintaan Penawaran
              </p>
              <h2 className="text-xl font-bold">Kirim Kebutuhan ke WhatsApp {profile.name}</h2>
              <p className="text-xs text-slate-400">
                {selectedItems.length > 0
                  ? `${selectedItems.length} layanan terpilih dari katalog siap dikirim.`
                  : "Pilih layanan di katalog atas atau tulis kebutuhan proyek Anda di bawah."}
              </p>
            </div>

            {selectedItems.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {selectedItems.map((item) => (
                  <span
                    key={item.id}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800 border border-slate-700 text-[11px] text-sky-200"
                  >
                    <span>{item.title}</span>
                    <button
                      type="button"
                      onClick={() => toggleCatalogItem(item.id)}
                      aria-label={`Hapus ${item.title}`}
                      className="text-slate-400 hover:text-white cursor-pointer"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="indName" className="block text-xs font-semibold text-slate-300 mb-1">
                  Nama PIC
                </label>
                <input
                  id="indName"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Misal: Pak Budi"
                  className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
              <div>
                <label htmlFor="indOrg" className="block text-xs font-semibold text-slate-300 mb-1">
                  Perusahaan / Lokasi
                </label>
                <input
                  id="indOrg"
                  type="text"
                  value={companyOrg}
                  onChange={(e) => setCompanyOrg(e.target.value)}
                  placeholder={`Misal: Kantor di ${profile.city}`}
                  className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
            </div>

            <div>
              <label htmlFor="indNote" className="block text-xs font-semibold text-slate-300 mb-1">
                Detail Singkat (Jumlah Unit / Target Jadwal)
              </label>
              <textarea
                id="indNote"
                rows={3}
                value={projectNote}
                onChange={(e) => setProjectNote(e.target.value)}
                placeholder="Misal: 12 unit AC kantor butuh kontrak cuci rutin atau 8 tabung APAR perlu refill bulan ini..."
                className="w-full px-3 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 resize-none"
              />
            </div>

            <a
              href={quoteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-bold inline-flex items-center justify-center transition-colors"
            >
              Kirim Permintaan Penawaran via WhatsApp
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-slate-50 py-8 px-4 sm:px-6 text-xs text-slate-600">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-bold text-slate-900">{profile.name}</p>
            <p>{profile.address || `Area layanan ${profile.city} dan sekitarnya`}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-mono text-slate-500">WA: +{profile.whatsapp}</span>
            <button
              type="button"
              onClick={onBackToStudio}
              className="text-[#0369A1] font-semibold hover:underline cursor-pointer"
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
 * STYLE 2: CLINICAL & STUDIO CLEAN (Klinik Gigi, Medis, Konsultan)
 * ============================================================================ */
function ClinicalProfileView({ profile, preset, onBackToStudio }: StyleViewProps) {
  const categories = React.useMemo(
    () => ["Semua", ...Array.from(new Set(preset.catalog.map((c) => c.category)))],
    [preset.catalog]
  );
  const [activeCategory, setActiveCategory] = React.useState("Semua");
  const [pickedService, setPickedService] = React.useState(preset.catalog[0]?.title || "");
  const [pickedSlot, setPickedSlot] = React.useState(preset.bookingSlots[0] || "Pagi");
  const [guestName, setGuestName] = React.useState("");
  const [guestNote, setGuestNote] = React.useState("");

  React.useEffect(() => {
    setActiveCategory("Semua");
    setPickedService(preset.catalog[0]?.title || "");
    setPickedSlot(preset.bookingSlots[0] || "Pagi");
  }, [preset]);

  const filteredCatalog =
    activeCategory === "Semua"
      ? preset.catalog
      : preset.catalog.filter((c) => c.category === activeCategory);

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
    <div className="min-h-screen bg-[#F7FAF9] text-[#10231E] font-sans antialiased">
      {/* Subtle Demo Strip */}
      <div className="bg-[#10231E] text-[#D2E4DE] px-4 py-2 text-[11px]">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>
            Pratinjau halaman profil untuk <strong className="text-white">{profile.name}</strong> · Foto klinik, jadwal dokter, &amp; daftar tarif dapat disesuaikan.
          </span>
          <button
            type="button"
            onClick={onBackToStudio}
            className="text-teal-300 hover:text-white font-semibold underline underline-offset-2 cursor-pointer"
          >
            Demo oleh DitCraft
          </button>
        </div>
      </div>

      {/* Airy Clinical Navigation */}
      <header className="sticky top-0 z-30 bg-[#F7FAF9]/95 backdrop-blur-xs border-b border-[#DCEAE5]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-full bg-[#0F766E] text-white font-bold text-xs flex items-center justify-center shrink-0">
              {getInitials(profile.name)}
            </span>
            <span className="text-sm font-bold text-[#10231E] truncate">{profile.name}</span>
          </a>

          <nav aria-label="Navigasi klinik" className="hidden md:flex items-center gap-6 text-xs font-semibold text-[#4A655D]">
            <a href="#layanan" className="hover:text-[#10231E] transition-colors">Daftar Layanan</a>
            <a href="#reservasi" className="hover:text-[#10231E] transition-colors">Atur Jadwal</a>
            <a href="#alur" className="hover:text-[#10231E] transition-colors">Alur Kunjungan</a>
            <a href="#lokasi" className="hover:text-[#10231E] transition-colors">Lokasi</a>
          </nav>

          <a
            href="#reservasi"
            className="min-h-[44px] px-4 py-2 rounded-full bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-bold inline-flex items-center justify-center shrink-0 transition-colors"
          >
            Booking WA
          </a>
        </div>
      </header>

      <main id="top">
        {/* Centered Calm Clinical Hero */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-14 pb-16 text-center space-y-6">
          <p className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E6F4F0] text-[#0F766E] text-xs font-semibold border border-[#CBE4DC]">
            <span>{preset.sectorTag} · {profile.city}</span>
            {profile.rating > 0 && (
              <span>· ★ {profile.rating.toFixed(1)} ({profile.reviews} ulasan)</span>
            )}
          </p>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.15] text-[#10231E]">
            {profile.name}
          </h1>

          <p className="text-base sm:text-lg text-[#38524B] leading-relaxed max-w-2xl mx-auto">
            {profile.tagline}
          </p>

          <p className="text-sm text-[#4A655D] leading-relaxed max-w-xl mx-auto">
            {preset.heroSummary}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="#reservasi"
              className="min-h-[48px] px-6 py-3 rounded-full bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-bold inline-flex items-center justify-center transition-colors"
            >
              {preset.primaryCta}
            </a>
            <a
              href="#layanan"
              className="min-h-[48px] px-6 py-3 rounded-full bg-white hover:bg-[#EFF6F4] text-[#10231E] border border-[#CFE0DA] text-sm font-semibold inline-flex items-center justify-center transition-colors"
            >
              {preset.secondaryCta}
            </a>
          </div>
        </section>

        {/* Clean Two-Column Treatment Directory */}
        <section id="layanan" className="bg-white border-y border-[#DCEAE5]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">Menu Layanan</p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{preset.catalogHeading}</h2>
              </div>
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter layanan">
                {categories.map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCategory(cat)}
                      className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                        active
                          ? "bg-[#0F766E] text-white border-[#0F766E]"
                          : "bg-[#F7FAF9] text-[#38524B] border-[#DCEAE5] hover:bg-[#EBF4F1]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredCatalog.map((item) => {
                const chosen = pickedService === item.title;
                return (
                  <article
                    key={item.id}
                    className={`rounded-2xl p-6 border transition-colors flex flex-col justify-between gap-4 ${
                      chosen
                        ? "border-[#0F766E] bg-[#F2FAF8]"
                        : "border-[#DCEAE5] bg-[#FAFDFC] hover:border-[#BBD5CC]"
                    }`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-[#0F766E]">{item.category}</span>
                        <span className="text-[#567169] font-mono text-[11px]">{item.unitNote}</span>
                      </div>
                      <h3 className="text-base font-bold text-[#10231E]">{item.title}</h3>
                      <p className="text-sm text-[#4A655D] leading-relaxed">{item.summary}</p>
                      <ul className="space-y-1 pt-1 text-xs text-[#38524B]">
                        {item.highlights.map((h) => (
                          <li key={h}>· {h}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-[#DCEAE5] flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setPickedService(item.title);
                          document.getElementById("reservasi")?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="min-h-[44px] px-4 py-2 rounded-full bg-white hover:bg-[#E6F4F0] text-[#0F766E] border border-[#0F766E]/30 text-xs font-bold transition-colors cursor-pointer"
                      >
                        {chosen ? "Dipilih untuk Booking ✓" : "Pilih Layanan Ini"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interactive Booking Card + Numbered Strengths Split */}
        <section id="reservasi" className="max-w-5xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Interactive Booking Form */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-[#CFE0DA] p-6 sm:p-7 space-y-5 shadow-xs">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">Reservasi Cepat</p>
              <h2 className="text-xl font-bold text-[#10231E]">Atur Jadwal Kunjungan via WhatsApp</h2>
              <p className="text-xs text-[#4A655D]">
                Pilih layanan dan preferensi waktu, pesan otomatis tersusun rapi ke admin {profile.name}.
              </p>
            </div>

            <div>
              <label htmlFor="clinService" className="block text-xs font-bold text-[#10231E] mb-1.5">
                Layanan yang Diminati
              </label>
              <select
                id="clinService"
                value={pickedService}
                onChange={(e) => setPickedService(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#F7FAF9] border border-[#CFE0DA] text-xs font-medium text-[#10231E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
              >
                {preset.catalog.map((c) => (
                  <option key={c.id} value={c.title}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <span className="block text-xs font-bold text-[#10231E]">Preferensi Sesi Kunjungan</span>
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
                          ? "bg-[#0F766E] text-white border-[#0F766E]"
                          : "bg-[#F7FAF9] text-[#38524B] border-[#CFE0DA] hover:bg-[#EBF4F1]"
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="clinName" className="block text-xs font-bold text-[#10231E] mb-1.5">
                Nama Anda
              </label>
              <input
                id="clinName"
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Nama lengkap atau panggilan"
                className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#F7FAF9] border border-[#CFE0DA] text-xs text-[#10231E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
              />
            </div>

            <div>
              <label htmlFor="clinNote" className="block text-xs font-bold text-[#10231E] mb-1.5">
                Keluhan / Pertanyaan Singkat (Opsional)
              </label>
              <textarea
                id="clinNote"
                rows={2}
                value={guestNote}
                onChange={(e) => setGuestNote(e.target.value)}
                placeholder="Misal: mau tanya jadwal kosong besok sore atau estimasi biaya..."
                className="w-full px-3 py-2.5 rounded-xl bg-[#F7FAF9] border border-[#CFE0DA] text-xs text-[#10231E] focus:outline-none focus:ring-2 focus:ring-[#0F766E] resize-none"
              />
            </div>

            <a
              href={bookingHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[48px] px-5 py-3 rounded-full bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-bold inline-flex items-center justify-center transition-colors"
            >
              Konfirmasi Jadwal ke WhatsApp
            </a>
          </div>

          {/* Numbered Strengths + Visit Steps */}
          <div id="alur" className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">Kenyamanan &amp; Standar</p>
              <h2 className="text-2xl font-bold tracking-tight text-[#10231E]">
                {preset.strengthsHeading}
              </h2>
              <div className="divide-y divide-[#DCEAE5] border-t border-[#DCEAE5]">
                {preset.strengths.map((s, idx) => (
                  <div key={s.title} className="py-4 flex items-start gap-4">
                    <span className="font-mono text-xs font-bold text-[#0F766E] pt-0.5">0{idx + 1}</span>
                    <div className="space-y-1">
                      <h3 className="text-sm font-bold text-[#10231E]">{s.title}</h3>
                      <p className="text-xs text-[#4A655D] leading-relaxed">{s.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div id="lokasi" className="p-5 rounded-2xl bg-[#EBF5F2] border border-[#CFE0DA] space-y-2 text-xs">
              <p className="font-bold text-[#10231E] text-sm">Lokasi &amp; Kontak Resmi</p>
              <p className="text-[#38524B]">
                {profile.address || `Wilayah ${profile.city} dan sekitarnya`}
              </p>
              <p className="font-mono text-[#0F766E] font-semibold">WhatsApp: +{profile.whatsapp}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#DCEAE5] bg-white py-7 px-4 sm:px-6 text-xs text-[#4A655D]">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <span>© {new Date().getFullYear()} {profile.name} · {profile.city}</span>
          <button
            type="button"
            onClick={onBackToStudio}
            className="text-[#0F766E] font-semibold hover:underline cursor-pointer"
          >
            Contoh Demo Profil · DitCraft
          </button>
        </div>
      </footer>
    </div>
  );
}

/* ============================================================================
 * STYLE 3: EDITORIAL MODERN (Boutique Skincare, Estetik Premium, Studio Brand)
 * ============================================================================ */
function EditorialProfileView({ profile, preset, onBackToStudio }: StyleViewProps) {
  const [expandedId, setExpandedId] = React.useState<string>(preset.catalog[0]?.id || "");
  const [guestName, setGuestName] = React.useState("");
  const [guestNeed, setGuestNeed] = React.useState(preset.catalog[0]?.title || "");
  const [guestMsg, setGuestMsg] = React.useState("");

  React.useEffect(() => {
    setExpandedId(preset.catalog[0]?.id || "");
    setGuestNeed(preset.catalog[0]?.title || "");
  }, [preset]);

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
    <div className="min-h-screen bg-[#FAF7F2] text-[#1C1917] font-sans antialiased">
      {/* Subtle Demo Strip */}
      <div className="bg-[#1C1917] text-[#D6CFC7] px-4 py-2 text-[11px]">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>
            Contoh tampilan katalog brand untuk <strong className="text-white">{profile.name}</strong> · Foto asli &amp; daftar paket akan disesuaikan.
          </span>
          <button
            type="button"
            onClick={onBackToStudio}
            className="text-[#E5B887] hover:text-white font-semibold underline underline-offset-2 cursor-pointer"
          >
            Demo oleh DitCraft
          </button>
        </div>
      </div>

      {/* Minimal Editorial Masthead */}
      <header className="sticky top-0 z-30 bg-[#FAF7F2]/95 backdrop-blur-xs border-b border-[#E5DDD2]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="text-base sm:text-lg font-semibold tracking-[0.04em] uppercase truncate"
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
          >
            {profile.name}
          </a>

          <nav aria-label="Navigasi editorial" className="hidden md:flex items-center gap-7 text-xs font-medium text-[#57534E]">
            <a href="#katalog" className="hover:text-[#1C1917] transition-colors">Menu &amp; Katalog</a>
            <a href="#komitmen" className="hover:text-[#1C1917] transition-colors">Komitmen</a>
            <a href="#konsultasi" className="hover:text-[#1C1917] transition-colors">Konsultasi WA</a>
          </nav>

          <a
            href="#konsultasi"
            className="min-h-[44px] px-4 py-2 rounded-lg bg-[#1C1917] hover:bg-[#292524] text-[#FAF7F2] text-xs font-semibold inline-flex items-center justify-center shrink-0 transition-colors"
          >
            Reservasi WA
          </a>
        </div>
      </header>

      <main id="top">
        {/* Oversized Editorial Serif Masthead Hero */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-14 sm:pt-20 pb-14">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8E4A36] font-semibold">
            {preset.sectorTag} · {profile.city}
          </p>

          <h1
            className="mt-4 text-4xl sm:text-6xl font-semibold tracking-[-0.02em] leading-[1.08] text-[#1C1917] max-w-4xl"
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
          >
            {profile.name}
          </h1>

          <div className="mt-8 pt-8 border-t border-[#DFD5C8] grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-7 space-y-4">
              <p className="text-lg sm:text-xl text-[#292524] leading-relaxed font-medium">
                {profile.tagline}
              </p>
              <p className="text-sm text-[#57534E] leading-relaxed">
                {preset.heroSummary}
              </p>
            </div>
            <div className="md:col-span-5 flex flex-col gap-3 md:items-end">
              {profile.rating > 0 && (
                <p className="font-mono text-xs text-[#8E4A36] font-semibold">
                  ★ {profile.rating.toFixed(1)} di Google Maps ({profile.reviews} ulasan)
                </p>
              )}
              <p className="text-xs text-[#57534E] md:text-right">
                {profile.address || `${profile.city} dan sekitarnya`}
              </p>
              <div className="flex flex-wrap gap-2.5 pt-2">
                <a
                  href="#konsultasi"
                  className="min-h-[46px] px-5 py-3 rounded-lg bg-[#8E4A36] hover:bg-[#763B2A] text-white text-xs font-bold inline-flex items-center justify-center transition-colors"
                >
                  {preset.primaryCta}
                </a>
                <a
                  href="#katalog"
                  className="min-h-[46px] px-5 py-3 rounded-lg border border-[#C9BDB0] hover:bg-[#F1EAE0] text-[#1C1917] text-xs font-semibold inline-flex items-center justify-center transition-colors"
                >
                  {preset.secondaryCta}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Editorial Accordion Catalog */}
        <section id="katalog" className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 border-b border-[#1C1917]">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8E4A36] font-semibold">
                Kurasi Layanan
              </p>
              <h2
                className="text-2xl sm:text-3xl font-semibold mt-1"
                style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
              >
                {preset.catalogHeading}
              </h2>
            </div>
            <p className="text-xs text-[#57534E] max-w-sm">{preset.catalogSub}</p>
          </div>

          <div className="divide-y divide-[#DFD5C8]">
            {preset.catalog.map((item, idx) => {
              const open = expandedId === item.id;
              return (
                <div key={item.id} className="py-5">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setExpandedId(open ? "" : item.id)}
                    className="w-full min-h-[48px] text-left flex items-center justify-between gap-4 group cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span className="font-mono text-xs text-[#8E4A36] font-semibold">0{idx + 1}</span>
                      <div className="min-w-0">
                        <span className="block text-[11px] uppercase tracking-wider text-[#78716C] font-semibold">
                          {item.category} · {item.unitNote}
                        </span>
                        <span
                          className="block text-lg sm:text-xl font-semibold text-[#1C1917] group-hover:text-[#8E4A36] transition-colors mt-0.5"
                          style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
                        >
                          {item.title}
                        </span>
                      </div>
                    </div>
                    <span className="font-mono text-lg text-[#78716C] shrink-0" aria-hidden="true">
                      {open ? "-" : "+"}
                    </span>
                  </button>

                  {open && (
                    <div className="mt-4 pl-8 sm:pl-10 grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                      <div className="md:col-span-8 space-y-3">
                        <p className="text-sm text-[#44403C] leading-relaxed">{item.summary}</p>
                        <ul className="flex flex-wrap gap-2">
                          {item.highlights.map((h) => (
                            <li
                              key={h}
                              className="text-xs px-3 py-1 rounded-full bg-[#F1EAE0] text-[#44403C] border border-[#E2D7C8]"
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
                            `Halo ${profile.name}, saya ingin tanya jadwal & info untuk: ${item.title}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[44px] px-4 py-2 rounded-lg bg-[#1C1917] hover:bg-[#8E4A36] text-[#FAF7F2] text-xs font-semibold inline-flex items-center justify-center transition-colors"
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
        </section>

        {/* High-Contrast Dark Espresso Commitments Band */}
        <section id="komitmen" className="bg-[#1C1917] text-[#FAF7F2] mt-10">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
              <div className="md:col-span-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E5B887]">
                  Pendekatan Kami
                </p>
                <h2
                  className="text-2xl sm:text-4xl font-semibold mt-2 leading-tight"
                  style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
                >
                  {preset.strengthsHeading}
                </h2>
              </div>
              <p className="md:col-span-5 text-xs text-[#C7BEB4] leading-relaxed">
                {preset.workflowHeading}: {preset.workflow.map((w) => w.title).join(" -> ")}.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#342F2C]">
              {preset.strengths.map((s, idx) => (
                <div key={s.title} className="space-y-2">
                  <span className="font-mono text-xs text-[#E5B887]">0{idx + 1}</span>
                  <h3 className="text-base font-semibold text-white">{s.title}</h3>
                  <p className="text-xs text-[#C7BEB4] leading-relaxed">{s.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Direct Consultation Section */}
        <section id="konsultasi" className="max-w-5xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8E4A36] font-semibold">
              Kontak &amp; Reservasi
            </p>
            <h2
              className="text-3xl font-semibold leading-tight"
              style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
            >
              Mulai konsultasi singkat lewat WhatsApp
            </h2>
            <p className="text-sm text-[#57534E] leading-relaxed">
              Kirim kebutuhan atau waktu luang Anda. Admin {profile.name} siap membantu memilihkan layanan dan jadwal terbaik.
            </p>
            <div className="pt-3 text-xs text-[#44403C] space-y-1">
              <p className="font-semibold">{profile.name}</p>
              <p>{profile.address || `Area ${profile.city}`}</p>
              <p className="font-mono text-[#8E4A36]">+{profile.whatsapp}</p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E5DDD2] p-6 sm:p-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="edName" className="block text-xs font-semibold text-[#292524] mb-1">
                  Nama Anda
                </label>
                <input
                  id="edName"
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Nama panggilan"
                  className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-[#FAF7F2] border border-[#DDD3C6] text-xs text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#8E4A36]"
                />
              </div>
              <div>
                <label htmlFor="edNeed" className="block text-xs font-semibold text-[#292524] mb-1">
                  Pilihan Layanan
                </label>
                <select
                  id="edNeed"
                  value={guestNeed}
                  onChange={(e) => setGuestNeed(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-[#FAF7F2] border border-[#DDD3C6] text-xs text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#8E4A36]"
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
              <label htmlFor="edMsg" className="block text-xs font-semibold text-[#292524] mb-1">
                Catatan / Rencana Jadwal
              </label>
              <textarea
                id="edMsg"
                rows={3}
                value={guestMsg}
                onChange={(e) => setGuestMsg(e.target.value)}
                placeholder="Ceritakan singkat kebutuhan atau hari kunjungan yang diinginkan..."
                className="w-full px-3 py-2.5 rounded-lg bg-[#FAF7F2] border border-[#DDD3C6] text-xs text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#8E4A36] resize-none"
              />
            </div>

            <a
              href={consultHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[48px] px-5 py-3 rounded-lg bg-[#8E4A36] hover:bg-[#763B2A] text-white text-sm font-bold inline-flex items-center justify-center transition-colors"
            >
              Lanjut ke WhatsApp {profile.name}
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E5DDD2] py-7 px-4 sm:px-6 text-xs text-[#78716C]">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <button
            type="button"
            onClick={onBackToStudio}
            className="text-[#8E4A36] font-semibold hover:underline cursor-pointer"
          >
            Contoh Demo Profil · DitCraft
          </button>
        </div>
      </footer>
    </div>
  );
}
