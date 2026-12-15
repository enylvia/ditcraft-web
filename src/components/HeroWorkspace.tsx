import * as React from "react";
import { STUDIO_MODULES, type StudioModule } from "@/data/modules";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface HeroWorkspaceProps {
  onSelectModuleForBrief: (mod: StudioModule) => void;
  onJumpToSection: (hash: string) => void;
}

export function HeroWorkspace({
  onSelectModuleForBrief,
  onJumpToSection,
}: HeroWorkspaceProps) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [activeId, setActiveId] = React.useState<string>(STUDIO_MODULES[0].id);

  // Interactive states inside the live module previews
  const [opsRoleFilter, setOpsRoleFilter] = React.useState<"Semua" | "Admin" | "Manajer">("Semua");
  const [demoStars, setDemoStars] = React.useState<number>(5);
  const [selectedSlot, setSelectedSlot] = React.useState<string>("Selasa, 14:00 WIB");
  const [docMode, setDocMode] = React.useState<"preview" | "payload">("preview");
  const [profileViewport, setProfileViewport] = React.useState<"desktop" | "mobile">("desktop");

  const filteredModules = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return STUDIO_MODULES;
    return STUDIO_MODULES.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.shortDesc.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const activeModule =
    STUDIO_MODULES.find((m) => m.id === activeId) ?? STUDIO_MODULES[0];

  const opsItems = [
    { id: "TK-104", title: "Verifikasi order cabang utama", role: "Admin", status: "Siap diproses" },
    { id: "TK-105", title: "Persetujuan pengadaan barang", role: "Manajer", status: "Butuh ACC" },
    { id: "TK-106", title: "Serah terima laporan akhir", role: "Admin", status: "Selesai" },
  ].filter((item) => opsRoleFilter === "Semua" || item.role === opsRoleFilter);

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative border-b border-border pt-14 pb-16 sm:pt-20 sm:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Typographic Hero (Polar two-tone contrast cadence) */}
        <div className="max-w-3xl">
          <h1
            id="hero-heading"
            className="text-4xl font-bold tracking-[-0.03em] leading-[1.08] text-foreground sm:text-5xl lg:text-[56px]"
          >
            Aplikasi web custom
            <span className="mt-1.5 block text-muted-foreground">
              Sesuai cara kerja tim Anda.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-subtle-foreground sm:text-lg">
            Dari situs profil resmi perusahaan, portal layanan pelanggan, hingga
            sistem operasional dan laporan WhatsApp otomatis yang langsung
            dipakai tim harian.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Button
              size="lg"
              variant="default"
              onClick={() => onJumpToSection("#brief")}
            >
              <span>Susun Brief Proyek</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3.5 8h9M8.5 4l4 4-4 4" />
              </svg>
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => onJumpToSection("#review-product")}
            >
              Lihat DitCraft Review
            </Button>
          </div>
        </div>

        {/* 3-Pane Interactive Workspace Showcase */}
        <div className="mt-12 sm:mt-16">
          <div className="workspace-shadow rounded-2xl border border-border bg-card">
            {/* Window Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-5">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
                  <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
                  <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
                </div>
                <span className="text-xs text-muted-foreground">
                  ditcraft.acrossthis.net / arsitektur-modul
                </span>
              </div>
              <Badge variant="default">Pratinjau Interaktif</Badge>
            </div>

            {/* 3-Column Body */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Pane 1: Filterable Module Sidebar */}
              <div className="border-b border-border p-4 lg:col-span-3 lg:border-r lg:border-b-0">
                <div className="mb-3">
                  <label htmlFor="module-search" className="sr-only">
                    Cari modul sistem
                  </label>
                  <Input
                    id="module-search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari modul..."
                    className="min-h-[44px] bg-background text-sm"
                  />
                </div>
                <p className="mb-2 px-1 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                  Modul Tersedia ({filteredModules.length})
                </p>
                <div
                  role="list"
                  aria-label="Daftar modul arsitektur"
                  className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-1"
                >
                  {filteredModules.length === 0 ? (
                    <div className="rounded-lg border border-dashed border-border px-3 py-4 text-center text-xs text-muted-foreground">
                      Tidak ada modul yang cocok.{" "}
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        className="mt-2 inline-flex min-h-[44px] items-center px-3 font-semibold text-foreground underline underline-offset-4"
                      >
                        Reset filter
                      </button>
                    </div>
                  ) : (
                    filteredModules.map((mod) => {
                      const isActive = mod.id === activeModule.id;
                      return (
                        <button
                          key={mod.id}
                          type="button"
                          onClick={() => setActiveId(mod.id)}
                          aria-pressed={isActive}
                          className={cn(
                            "flex min-h-[48px] w-full flex-col items-start rounded-lg border px-3 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                            isActive
                              ? "border-border-strong bg-surface-elevated text-foreground"
                              : "border-transparent bg-transparent text-muted-foreground hover:border-border hover:bg-surface-subtle hover:text-foreground"
                          )}
                        >
                          <span className="text-[13px] font-semibold leading-snug">
                            {mod.name}
                          </span>
                          <span className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
                            {mod.category}
                          </span>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Pane 2: Center Interactive Workbench Stage */}
              <div className="p-4 sm:p-6 lg:col-span-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
                  <div>
                    <h2 className="text-base font-bold tracking-tight text-foreground sm:text-lg">
                      {activeModule.name}
                    </h2>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                      {activeModule.shortDesc}
                    </p>
                  </div>
                </div>

                {/* Live Interactive Module Canvas */}
                <div className="rounded-xl border border-border bg-background p-4 specular-edge">
                  {activeModule.id === "ops-system" && (
                    <Tabs defaultValue="antrean" className="w-full">
                      <TabsList className="w-full grid grid-cols-2">
                        <TabsTrigger value="antrean">Antrean Tim</TabsTrigger>
                        <TabsTrigger value="peran">Hak Akses</TabsTrigger>
                      </TabsList>
                      <TabsContent value="antrean" className="mt-4 space-y-3">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {(["Semua", "Admin", "Manajer"] as const).map((role) => (
                            <button
                              key={role}
                              type="button"
                              onClick={() => setOpsRoleFilter(role)}
                              aria-pressed={opsRoleFilter === role}
                              className={cn(
                                "min-h-[44px] min-w-[44px] rounded-md border px-3.5 py-1.5 text-xs font-medium transition-colors",
                                opsRoleFilter === role
                                  ? "border-border-strong bg-surface-elevated text-foreground"
                                  : "border-border bg-transparent text-muted-foreground hover:text-foreground"
                              )}
                            >
                              {role}
                            </button>
                          ))}
                        </div>
                        <div className="divide-y divide-border rounded-lg border border-border bg-card">
                          {opsItems.map((item) => (
                            <div
                              key={item.id}
                              className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5"
                            >
                              <div className="min-w-0">
                                <p className="truncate text-xs font-semibold text-foreground">
                                  {item.title}
                                </p>
                                <p className="text-[11px] text-muted-foreground tabular-nums">
                                  {item.id} · {item.role}
                                </p>
                              </div>
                              <Badge
                                variant={
                                  item.status === "Selesai" ? "default" : "outline"
                                }
                              >
                                {item.status}
                              </Badge>
                            </div>
                          ))}
                        </div>
                      </TabsContent>
                      <TabsContent value="peran" className="mt-4 space-y-2.5">
                        {[
                          {
                            role: "Admin Operasional",
                            access: "Input data baru, ubah status antrean, unduh laporan harian",
                          },
                          {
                            role: "Supervisor / Manajer",
                            access: "Persetujuan biaya, log audit aktivitas, ekspor rekap penuh",
                          },
                        ].map((row) => (
                          <div
                            key={row.role}
                            className="rounded-lg border border-border bg-card p-3"
                          >
                            <p className="text-xs font-semibold text-foreground">
                              {row.role}
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                              {row.access}
                            </p>
                          </div>
                        ))}
                      </TabsContent>
                    </Tabs>
                  )}

                  {activeModule.id === "review-qr" && (
                    <div className="space-y-4">
                      <div>
                        <p className="text-xs font-medium text-subtle-foreground">
                          Klik bintang di bawah untuk menguji rute umpan balik:
                        </p>
                        <div className="mt-2.5 flex items-center gap-1.5">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setDemoStars(star)}
                              aria-label={`Uji ${star} bintang`}
                              aria-pressed={demoStars === star}
                              className={cn(
                                "flex h-11 w-11 items-center justify-center rounded-lg border text-sm font-bold transition-colors",
                                demoStars >= star
                                  ? "border-primary bg-primary text-primary-foreground"
                                  : "border-input bg-card text-muted-foreground hover:text-foreground"
                              )}
                            >
                              {star}★
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="rounded-lg border border-border bg-card p-3.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-medium text-muted-foreground">
                            Keputusan Rute ({demoStars} bintang)
                          </span>
                          <Badge variant="default">
                            {demoStars >= 4 ? "Jalur Publik" : "Jalur Privat"}
                          </Badge>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-foreground">
                          {demoStars >= 4
                            ? "Pelanggan puas diarahkan ke kotak ulasan Google Maps dengan draf komentar opsional agar proses menulis lebih cepat."
                            : "Masukan internal dikirim privat ke WhatsApp pengelola agar keluhan ditangani langsung sebelum dipublikasikan."}
                        </p>
                      </div>
                    </div>
                  )}

                  {activeModule.id === "booking-flow" && (
                    <div className="space-y-3.5">
                      <p className="text-xs font-medium text-subtle-foreground">
                        Pilih jadwal simulasi untuk melihat pesan konfirmasi:
                      </p>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {[
                          "Senin, 10:00 WIB",
                          "Selasa, 14:00 WIB",
                          "Rabu, 09:30 WIB",
                          "Kamis, 16:00 WIB",
                        ].map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            aria-pressed={selectedSlot === slot}
                            className={cn(
                              "min-h-[44px] rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors",
                              selectedSlot === slot
                                ? "border-border-strong bg-surface-elevated text-foreground"
                                : "border-input bg-card text-muted-foreground hover:text-foreground"
                            )}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                      <div className="rounded-lg border border-border bg-card p-3">
                        <p className="text-[11px] font-medium text-muted-foreground">
                          Preview Pesan Admin WhatsApp:
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-foreground">
                          Jadwal dipilih: {selectedSlot}. Status: Menunggu konfirmasi admin.
                        </p>
                      </div>
                    </div>
                  )}

                  {activeModule.id === "wa-pdf-automation" && (
                    <div className="space-y-3.5">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setDocMode("preview")}
                          aria-pressed={docMode === "preview"}
                          className={cn(
                            "min-h-[44px] rounded-lg border px-3 text-xs font-semibold transition-colors",
                            docMode === "preview"
                              ? "border-border-strong bg-surface-elevated text-foreground"
                              : "border-border text-muted-foreground hover:text-foreground"
                          )}
                        >
                          Output PDF
                        </button>
                        <button
                          type="button"
                          onClick={() => setDocMode("payload")}
                          aria-pressed={docMode === "payload"}
                          className={cn(
                            "min-h-[44px] rounded-lg border px-3 text-xs font-semibold transition-colors",
                            docMode === "payload"
                              ? "border-border-strong bg-surface-elevated text-foreground"
                              : "border-border text-muted-foreground hover:text-foreground"
                          )}
                        >
                          Payload JSON
                        </button>
                      </div>
                      {docMode === "preview" ? (
                        <div className="rounded-lg border border-border bg-card p-3.5 space-y-2">
                          <div className="flex items-center justify-between border-b border-border pb-2">
                            <span className="text-xs font-semibold text-foreground tabular-nums">
                              DOKUMEN-SERAH-TERIMA.PDF
                            </span>
                            <Badge variant="default">Siap Unduh</Badge>
                          </div>
                          <p className="text-xs leading-relaxed text-muted-foreground">
                            Ringkasan form otomatis dicetak menjadi dokumen PDF rapi dan dikirim sebagai lampiran ke grup tim atau PIC terkait.
                          </p>
                        </div>
                      ) : (
                        <pre className="overflow-x-auto rounded-lg border border-border bg-card p-3 font-mono text-[11px] leading-relaxed text-subtle-foreground">
{`{
  "event": "form_submitted",
  "generate_pdf": true,
  "notify_whatsapp": "PIC_Divisi",
  "format": "A5 / A4"
}`}
                        </pre>
                      )}
                    </div>
                  )}

                  {activeModule.id === "company-profile" && (
                    <div className="space-y-3.5">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setProfileViewport("desktop")}
                          aria-pressed={profileViewport === "desktop"}
                          className={cn(
                            "min-h-[44px] rounded-lg border px-3 text-xs font-semibold transition-colors",
                            profileViewport === "desktop"
                              ? "border-border-strong bg-surface-elevated text-foreground"
                              : "border-border text-muted-foreground hover:text-foreground"
                          )}
                        >
                          Tampilan Desktop
                        </button>
                        <button
                          type="button"
                          onClick={() => setProfileViewport("mobile")}
                          aria-pressed={profileViewport === "mobile"}
                          className={cn(
                            "min-h-[44px] rounded-lg border px-3 text-xs font-semibold transition-colors",
                            profileViewport === "mobile"
                              ? "border-border-strong bg-surface-elevated text-foreground"
                              : "border-border text-muted-foreground hover:text-foreground"
                          )}
                        >
                          Tampilan Mobile
                        </button>
                      </div>
                      <div
                        className={cn(
                          "mx-auto rounded-lg border border-border bg-card p-3.5 transition-all",
                          profileViewport === "mobile" ? "max-w-[230px]" : "w-full"
                        )}
                      >
                        <div className="flex items-center justify-between border-b border-border pb-2">
                          <span className="text-xs font-bold text-foreground">
                            PT Nama Usaha Anda
                          </span>
                          <span className="text-[11px] text-muted-foreground tabular-nums">
                            {profileViewport === "mobile" ? "375px" : "1440px"}
                          </span>
                        </div>
                        <p className="mt-2.5 text-xs font-semibold text-foreground">
                          Halaman Utama + Katalog + Kontak Cepat
                        </p>
                        <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                          Struktur informasi jelas agar calon klien menemukan layanan, legalitas, dan kontak resmi dalam sekali gulir.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Pane 3: Overlapping Floating Inspector Card */}
              <div className="border-t border-border p-4 sm:p-5 lg:col-span-4 lg:border-t-0 lg:border-l lg:bg-surface-subtle/50">
                <div className="flex h-full flex-col justify-between rounded-xl border border-border-strong bg-popover p-4 sm:p-5 specular-edge">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
                      <span className="text-xs font-semibold text-foreground">
                        Spesifikasi Modul
                      </span>
                      <span className="text-xs font-medium text-muted-foreground">
                        Tersedia
                      </span>
                    </div>

                    <dl className="space-y-2.5 text-xs">
                      <div className="flex items-start justify-between gap-3">
                        <dt className="text-muted-foreground">Kategori</dt>
                        <dd className="text-right font-medium text-foreground">
                          {activeModule.category}
                        </dd>
                      </div>
                      <div className="flex items-start justify-between gap-3">
                        <dt className="text-muted-foreground">Estimasi</dt>
                        <dd className="text-right font-medium text-foreground tabular-nums">
                          {activeModule.estimate}
                        </dd>
                      </div>
                      <div className="flex items-start justify-between gap-3">
                        <dt className="text-muted-foreground">Akses</dt>
                        <dd className="text-right font-medium text-foreground">
                          {activeModule.accessModel}
                        </dd>
                      </div>
                      <div className="flex items-start justify-between gap-3">
                        <dt className="text-muted-foreground">Kepemilikan</dt>
                        <dd className="text-right font-semibold text-foreground">
                          {activeModule.ownership}
                        </dd>
                      </div>
                    </dl>

                    <div className="border-t border-border pt-3">
                      <p className="text-xs font-semibold text-foreground">
                        Termasuk di dalam modul
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {activeModule.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs leading-snug text-subtle-foreground"
                          >
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 14 14"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                              className="mt-0.5 shrink-0 text-subtle-foreground"
                            >
                              <path d="M2.8 7.2 5.5 10 11.2 4" />
                            </svg>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-border">
                    <Button
                      className="w-full"
                      variant="default"
                      onClick={() => onSelectModuleForBrief(activeModule)}
                    >
                      Pilih Modul Ini ke Brief
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
