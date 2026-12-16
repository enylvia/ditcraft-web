import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ProductShowcaseProps {
  onSelectProjectForBrief: (scope: "focused" | "custom", note: string) => void;
}

interface ProductCardItem {
  id: string;
  index: string;
  badge: string;
  priceOrType: string;
  name: string;
  tagline: string;
  description: string;
  scope: "focused" | "custom";
  briefNote: string;
  ctaLabel: string;
  externalUrl?: string;
  externalLabel?: string;
}

const PRODUCT_ITEMS: ProductCardItem[] = [
  {
    id: "ditcraft-review",
    index: "01",
    badge: "Produk Siap Pakai",
    priceOrType: "Rp 149.000 Sekali Bayar",
    name: "DitCraft Review",
    tagline: "Smart QR pengarah ulasan pelanggan tanpa instal aplikasi.",
    description:
      "Pelanggan cukup memindai QR di meja kasir. Rating 4 sampai 5 bintang diarahkan ke Google Maps dengan pilihan contoh kalimat, sedangkan keluhan 1 sampai 3 bintang masuk privat ke WhatsApp manajemen.",
    scope: "focused",
    briefNote:
      "Tertarik memesan DitCraft Review (Rp 149.000 sekali bayar) lengkap dengan file Stand QR A5.",
    ctaLabel: "Pesan DitCraft Review",
    externalUrl: "https://review.acrossthis.net/",
    externalLabel: "Buka Halaman Produk",
  },
  {
    id: "ops-portal",
    index: "02",
    badge: "Sistem Operasional",
    priceOrType: "Custom Multi-Peran",
    name: "Portal Operasional & Persetujuan",
    tagline: "Alur pekerjaan harian tim dalam satu papan terstruktur.",
    description:
      "Menggantikan rekap berulang di grup chat menjadi antrean tugas yang jelas antara frontdesk, operator lapangan, admin, hingga persetujuan pimpinan dengan riwayat tercatat.",
    scope: "custom",
    briefNote:
      "Ingin membangun Portal Operasional & Persetujuan internal sesuai alur kerja tim kami.",
    ctaLabel: "Ajukan Proyek Ini",
  },
  {
    id: "booking-portal",
    index: "03",
    badge: "Website & Katalog Siap Pakai",
    priceOrType: "3 Pilihan Style · 4-7 Hari",
    name: "Company Profile, Katalog & Booking WA",
    tagline: "Etalase resmi usaha, daftar layanan, hingga form penawaran/jadwal langsung ke WhatsApp.",
    description:
      "Tersedia dalam 3 karakter desain (Corporate B2B, Clinical Clean, dan Editorial Modern). Klien tinggal memilih layanan atau jadwal kosong lalu pesan otomatis tersusun rapi ke nomor WhatsApp PIC.",
    scope: "focused",
    briefNote:
      "Ingin membuat Website Company Profile & Katalog Layanan yang terhubung ke WhatsApp admin.",
    ctaLabel: "Ajukan Website Ini",
    externalUrl: "/demo-profil",
    externalLabel: "Lihat Contoh Live",
  },
  {
    id: "wa-pdf-pipeline",
    index: "04",
    badge: "Integrasi Dokumen",
    priceOrType: "Custom Otomatisasi",
    name: "Generator PDF & Notifikasi WhatsApp",
    tagline: "Ubah isian form web menjadi berkas cetak & ringkasan siap kirim.",
    description:
      "Formulir proyek atau pemesanan langsung menghasilkan berkas tanda terima PDF rapi ukuran A4 atau A5 sekaligus meneruskan salinannya ke penanggung jawab divisi.",
    scope: "custom",
    briefNote:
      "Membutuhkan sistem form web dengan generator PDF otomatis dan notifikasi ke WhatsApp tim.",
    ctaLabel: "Ajukan Proyek Ini",
  },
];

const STAR_ROUTE_DETAILS: Record<number, { label: string; route: string; summary: string }> = {
  1: {
    label: "1 Bintang",
    route: "Masuk privat ke WhatsApp pengelola",
    summary: "Sistem membuka form kendala internal agar tim segera menindaklanjuti.",
  },
  2: {
    label: "2 Bintang",
    route: "Masuk privat ke WhatsApp pengelola",
    summary: "Masukan internal diterima langsung tanpa terekspos ke ulasan publik.",
  },
  3: {
    label: "3 Bintang",
    route: "Masuk privat ke WhatsApp pengelola",
    summary: "Pelanggan diarahkan menyampaikan saran perbaikan secara langsung.",
  },
  4: {
    label: "4 Bintang",
    route: "Diarahkan ke kotak ulasan Google Maps",
    summary: "Menampilkan topik bantu singkat siap salin sebelum membuka Maps.",
  },
  5: {
    label: "5 Bintang",
    route: "Diarahkan ke kotak ulasan Google Maps",
    summary: "Satu klik membawa pelanggan puas ke form bintang 5 Google Maps resmi.",
  },
};

export function ProductShowcase({ onSelectProjectForBrief }: ProductShowcaseProps) {
  const trackRef = React.useRef<HTMLDivElement>(null);
  const slideRefs = React.useRef<(HTMLElement | null)[]>([]);
  const dragState = React.useRef<{ active: boolean; startX: number; scrollLeft: number; moved: boolean }>({
    active: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });

  const [activeIndex, setActiveIndex] = React.useState(0);
  const [statusMessage, setStatusMessage] = React.useState("");
  const lastSettledRef = React.useRef(0);

  // Interactive previews inside product cards
  const [previewStars, setPreviewStars] = React.useState(5);
  const [opsStage, setOpsStage] = React.useState<"Frontdesk" | "Supervisor">("Frontdesk");
  const [bookingSlot, setBookingSlot] = React.useState("Selasa, 14:00 WIB");
  const [pdfTab, setPdfTab] = React.useState<"pdf" | "notif">("pdf");

  const scrollToSlide = (targetIndex: number) => {
    const wrapped = (targetIndex + PRODUCT_ITEMS.length) % PRODUCT_ITEMS.length;
    const track = trackRef.current;
    const slideEl = slideRefs.current[wrapped];
    if (!track || !slideEl) return;

    const targetLeft = slideEl.offsetLeft - track.offsetLeft;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({
      left: targetLeft,
      behavior: reduced ? "auto" : "smooth",
    });

    setActiveIndex(wrapped);
    if (wrapped !== lastSettledRef.current) {
      lastSettledRef.current = wrapped;
      setStatusMessage(
        `Slide ${wrapped + 1} dari ${PRODUCT_ITEMS.length}: ${PRODUCT_ITEMS[wrapped].name}`
      );
    }
  };

  React.useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    let settleTimer: number | undefined;

    const computeNearestIndex = () => {
      const scrollLeft = track.scrollLeft;
      let nearest = 0;
      let minDist = Infinity;
      slideRefs.current.forEach((slide, idx) => {
        if (!slide) return;
        const left = slide.offsetLeft - track.offsetLeft;
        const dist = Math.abs(left - scrollLeft);
        if (dist < minDist) {
          minDist = dist;
          nearest = idx;
        }
      });
      return nearest;
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          const idx = computeNearestIndex();
          setActiveIndex(idx);
        });
      }
      if (settleTimer) window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => {
        const idx = computeNearestIndex();
        if (idx !== lastSettledRef.current) {
          lastSettledRef.current = idx;
          setStatusMessage(
            `Slide ${idx + 1} dari ${PRODUCT_ITEMS.length}: ${PRODUCT_ITEMS[idx].name}`
          );
        }
      }, 140);
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
      if (settleTimer) window.clearTimeout(settleTimer);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    if (e.target instanceof Element && e.target.closest("button, a, input, [role='tab']")) {
      return;
    }
    const track = trackRef.current;
    if (!track) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: track.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active) return;
    const track = trackRef.current;
    if (!track) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 4) {
      dragState.current.moved = true;
    }
    track.scrollLeft = dragState.current.scrollLeft - dx;
  };

  const handlePointerUp = () => {
    dragState.current.active = false;
  };

  const activeStarDetail = STAR_ROUTE_DETAILS[previewStars] ?? STAR_ROUTE_DETAILS[5];

  return (
    <section
      id="produk"
      aria-roledescription="carousel"
      aria-labelledby="produk-heading"
      className="border-b border-border py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Heading + Previous/Next Controls (before track in DOM order) */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="min-w-0 max-w-2xl">
            <h2
              id="produk-heading"
              className="text-3xl font-bold tracking-[-0.025em] leading-[1.12] text-foreground sm:text-4xl"
            >
              Produk &amp; proyek DitCraft
              <span className="mt-1 block text-muted-foreground">
                Geser untuk menjelajahi solusi yang siap pakai maupun custom.
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-subtle-foreground sm:text-base">
              Mulai dari produk kasir QR siap pasang hingga blueprint aplikasi
              internal yang dirancang mengikuti proses kerja tim Anda.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2.5 self-start sm:self-auto">
            <span className="mr-1 whitespace-nowrap text-xs font-medium text-muted-foreground tabular-nums">
              {String(activeIndex + 1).padStart(2, "0")} / {String(PRODUCT_ITEMS.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              aria-label="Produk sebelumnya"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-input bg-card text-foreground transition-colors hover:bg-surface-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M10 3.5 5.5 8 10 12.5" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              aria-label="Produk berikutnya"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-input bg-card text-foreground transition-colors hover:bg-surface-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 3.5 10.5 8 6 12.5" />
              </svg>
            </button>
          </div>
        </div>

        {/* Horizontal Snap Carousel Track with Parallax Depth */}
        <div
          ref={trackRef}
          tabIndex={0}
          role="group"
          aria-label="Daftar produk dan proyek DitCraft"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="product-carousel-track mt-10 select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          {PRODUCT_ITEMS.map((item, idx) => (
            <article
              key={item.id}
              ref={(el) => {
                slideRefs.current[idx] = el;
              }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} dari ${PRODUCT_ITEMS.length}`}
              className="product-carousel-slide relative flex flex-[0_0_96%] flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-4 sm:flex-[0_0_84%] sm:p-8 lg:flex-[0_0_78%] xl:flex-[0_0_66%] specular-edge"
              style={{ scrollSnapAlign: "start" }}
            >
              {/* Subtle Parallax Atmospheric Backdrop Grid */}
              <div
                aria-hidden="true"
                className="product-parallax-backdrop pointer-events-none absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 85% 15%, var(--border-strong) 0%, transparent 55%)",
                }}
              />

              <div className="relative z-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                {/* Text Column */}
                <div className="lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-muted-foreground tabular-nums">
                      {item.index}
                    </span>
                    <Badge variant="default">{item.badge}</Badge>
                    <Badge variant="outline">{item.priceOrType}</Badge>
                  </div>

                  <h3 className="mt-4 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-subtle-foreground">
                    {item.tagline}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {item.description}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5">
                    <Button
                      size="sm"
                      variant="default"
                      onClick={() => onSelectProjectForBrief(item.scope, item.briefNote)}
                    >
                      {item.ctaLabel}
                    </Button>
                    {item.externalUrl && item.externalLabel && (
                      <a
                        href={item.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button size="sm" variant="outline">
                          {item.externalLabel}
                        </Button>
                      </a>
                    )}
                  </div>
                </div>

                {/* Foreground Parallax Stage */}
                <div className="product-parallax-stage lg:col-span-6">
                  <div className="rounded-xl border border-border bg-background p-3.5 sm:p-4 specular-edge">
                    {item.id === "ditcraft-review" && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2 border-b border-border pb-2.5">
                          <span className="text-xs font-semibold text-foreground">
                            Simulasi Rating Kasir
                          </span>
                          <span className="text-xs text-muted-foreground tabular-nums">
                            {previewStars}/5 ★
                          </span>
                        </div>
                        <div className="grid grid-cols-5 gap-1.5" role="group" aria-label="Pilih bintang simulasi">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setPreviewStars(star)}
                              aria-label={`Pilih ${star} bintang`}
                              aria-pressed={previewStars === star}
                              className={cn(
                                "flex h-11 w-full items-center justify-center rounded-lg border text-xs font-bold transition-colors",
                                previewStars >= star
                                  ? "border-primary bg-primary text-primary-foreground"
                                  : "border-input bg-card text-muted-foreground hover:text-foreground"
                              )}
                            >
                              {star}★
                            </button>
                          ))}
                        </div>
                        <div className="rounded-lg border border-border bg-card p-3">
                          <p className="text-xs font-semibold text-foreground">
                            {activeStarDetail.route}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                            {activeStarDetail.summary}
                          </p>
                        </div>
                      </div>
                    )}

                    {item.id === "ops-portal" && (
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2 border-b border-border pb-2.5">
                          {(["Frontdesk", "Supervisor"] as const).map((role) => (
                            <button
                              key={role}
                              type="button"
                              onClick={() => setOpsStage(role)}
                              aria-pressed={opsStage === role}
                              className={cn(
                                "min-h-[44px] rounded-lg border px-3 text-xs font-semibold transition-colors",
                                opsStage === role
                                  ? "border-border-strong bg-surface-elevated text-foreground"
                                  : "border-border bg-transparent text-muted-foreground hover:text-foreground"
                              )}
                            >
                              Peran: {role}
                            </button>
                          ))}
                        </div>
                        <div className="space-y-2 rounded-lg border border-border bg-card p-3">
                          <p className="text-xs font-semibold text-foreground">
                            {opsStage === "Frontdesk"
                              ? "Input data pesanan & tanda terima harian"
                              : "Persetujuan biaya & audit catatan selesai"}
                          </p>
                          <p className="text-xs leading-relaxed text-muted-foreground">
                            {opsStage === "Frontdesk"
                              ? "Staf mengisi formulir ringkas lalu sistem menandai status siap diperiksa."
                              : "Manajer memberi ACC satu klik dengan catatan riwayat tersimpan rapi."}
                          </p>
                        </div>
                      </div>
                    )}

                    {item.id === "booking-portal" && (
                      <div className="space-y-3">
                        <p className="text-xs font-semibold text-foreground">
                          Pilih jadwal contoh:
                        </p>
                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {["Selasa, 14:00 WIB", "Rabu, 10:00 WIB"].map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setBookingSlot(slot)}
                              aria-pressed={bookingSlot === slot}
                              className={cn(
                                "min-h-[44px] rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors",
                                bookingSlot === slot
                                  ? "border-border-strong bg-surface-elevated text-foreground"
                                  : "border-input bg-card text-muted-foreground hover:text-foreground"
                              )}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                        <div className="rounded-lg border border-border bg-card p-3 text-xs text-muted-foreground">
                          <strong className="text-foreground">WhatsApp Admin:</strong>{" "}
                          Slot {bookingSlot} terkunci menunggu konfirmasi.
                        </div>
                      </div>
                    )}

                    {item.id === "wa-pdf-pipeline" && (
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2 border-b border-border pb-2.5">
                          <button
                            type="button"
                            onClick={() => setPdfTab("pdf")}
                            aria-pressed={pdfTab === "pdf"}
                            className={cn(
                              "min-h-[44px] rounded-lg border px-3 text-xs font-semibold transition-colors",
                              pdfTab === "pdf"
                                ? "border-border-strong bg-surface-elevated text-foreground"
                                : "border-border text-muted-foreground hover:text-foreground"
                            )}
                          >
                            Hasil PDF
                          </button>
                          <button
                            type="button"
                            onClick={() => setPdfTab("notif")}
                            aria-pressed={pdfTab === "notif"}
                            className={cn(
                              "min-h-[44px] rounded-lg border px-3 text-xs font-semibold transition-colors",
                              pdfTab === "notif"
                                ? "border-border-strong bg-surface-elevated text-foreground"
                                : "border-border text-muted-foreground hover:text-foreground"
                            )}
                          >
                            Rangkuman WA
                          </button>
                        </div>
                        <div className="rounded-lg border border-border bg-card p-3 text-xs leading-relaxed text-muted-foreground">
                          {pdfTab === "pdf"
                            ? "Sistem otomatis menyusun dokumen PDF ukuran A4 atau A5 siap unduh tanpa layout berantakan."
                            : "Format ringkasan bersih langsung dikirim ke WhatsApp penanggung jawab agar tindak lanjut lebih cepat."}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Accessible Slide Markers + Live Status Region */}
        <p className="skip-link" role="status" aria-live="polite">
          {statusMessage}
        </p>

        <nav
          aria-label="Pilih slide produk"
          className="mt-5 flex items-center justify-center gap-1"
        >
          {PRODUCT_ITEMS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSlide(idx)}
                aria-label={`Produk ${idx + 1}: ${item.name}`}
                aria-current={isActive ? "true" : undefined}
                className="flex h-11 min-w-[44px] items-center justify-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-2 rounded-full transition-all",
                    isActive
                      ? "w-8 bg-foreground"
                      : "w-2 bg-border-strong hover:bg-muted-foreground"
                  )}
                />
              </button>
            );
          })}
        </nav>
      </div>
    </section>
  );
}
