import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ReviewSpotlightProps {
  onSelectReviewForBrief: () => void;
}

const SAMPLE_FEEDBACK_NOTES: Record<number, { label: string; route: string; detail: string; action: string }> = {
  1: {
    label: "1 Bintang / Keluhan Berat",
    route: "Dikirim privat ke WhatsApp manajemen",
    detail: "Sistem menahan link ulasan publik dan membuka kolom keluhan internal agar admin dapat langsung menindaklanjuti pelanggan.",
    action: "Kirim Kendala ke Admin",
  },
  2: {
    label: "2 Bintang / Kurang Puas",
    route: "Dikirim privat ke WhatsApp manajemen",
    detail: "Masukan tercatat terstruktur di pesan WhatsApp pengelola lengkap dengan tanggal dan nama cabang tanpa mengekspos skor rendah ke Maps.",
    action: "Kirim Masukan Internal",
  },
  3: {
    label: "3 Bintang / Cukup Baik",
    route: "Dikirim privat ke WhatsApp manajemen",
    detail: "Pelanggan diajak menuliskan saran perbaikan layanan yang diterima langsung oleh pengelola usaha.",
    action: "Kirim Saran Perbaikan",
  },
  4: {
    label: "4 Bintang / Puas",
    route: "Diarahkan ke kotak ulasan Google Maps",
    detail: "Munculkan topik singkat yang mudah dipilih agar pelanggan tidak bingung menulis komentar saat halaman Google Maps terbuka.",
    action: "Lanjut Tulis di Google Maps",
  },
  5: {
    label: "5 Bintang / Sangat Puas",
    route: "Diarahkan ke kotak ulasan Google Maps",
    detail: "Satu klik membawa pelanggan puas langsung ke formulir bintang 5 Google Maps resmi milik usaha Anda.",
    action: "Buka Google Maps Resmi",
  },
};

export function ReviewSpotlight({ onSelectReviewForBrief }: ReviewSpotlightProps) {
  const [selectedStars, setSelectedStars] = React.useState<number>(5);
  const [sampleCopied, setSampleCopied] = React.useState(false);

  const feedback = SAMPLE_FEEDBACK_NOTES[selectedStars] ?? SAMPLE_FEEDBACK_NOTES[5];

  const handleCopySample = async () => {
    const sampleText =
      "Pelayanan tim sangat ramah, penjelasan biaya jelas sejak awal, dan prosesnya cepat serta rapi.";
    try {
      await navigator.clipboard.writeText(sampleText);
      setSampleCopied(true);
      setTimeout(() => setSampleCopied(false), 2200);
    } catch {
      setSampleCopied(false);
    }
  };

  return (
    <section
      id="review-product"
      aria-labelledby="review-heading"
      className="border-b border-border py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Product Copy & Value Clarity */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="default">Produk Siap Pakai</Badge>
              <Badge variant="outline">Rp 149.000 Sekali Bayar</Badge>
            </div>
            <h2
              id="review-heading"
              className="mt-4 text-3xl font-bold tracking-[-0.025em] leading-[1.12] text-foreground sm:text-4xl"
            >
              DitCraft Review
              <span className="mt-1 block text-muted-foreground">
                Filter rating pelanggan sebelum masuk Google Maps.
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-subtle-foreground sm:text-base">
              Dirancang untuk meja kasir atau resepsionis berbagai jenis usaha.
              Pelanggan cukup memindai QR tanpa memasang aplikasi apa pun: rating
              tinggi diarahkan ke ulasan Google Maps, sedangkan kritik masuk
              privat ke WhatsApp pemilik.
            </p>

            <dl className="mt-7 grid grid-cols-1 gap-3 border-t border-border pt-6 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-card p-4">
                <dt className="text-xs text-muted-foreground">Paket Termasuk</dt>
                <dd className="mt-1 text-sm font-bold text-foreground">
                  Tautan Khusus + Stand QR A5 Siap Cetak
                </dd>
              </div>
              <div className="rounded-xl border border-border bg-card p-4">
                <dt className="text-xs text-muted-foreground">Model Biaya</dt>
                <dd className="mt-1 text-sm font-bold text-foreground tabular-nums">
                  Rp 149.000 / aktif permanen
                </dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button variant="default" size="lg" onClick={onSelectReviewForBrief}>
                Pesan DitCraft Review
              </Button>
              <a
                href="https://review.acrossthis.net"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="lg">
                  Buka review.acrossthis.net
                </Button>
              </a>
            </div>
          </div>

          {/* Right: Live Phone Simulator */}
          <div className="lg:col-span-6">
            <div className="workspace-shadow rounded-2xl border border-border bg-card p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
                <div>
                  <span className="text-xs font-medium text-muted-foreground">
                    Simulasi Layar Pelanggan
                  </span>
                  <h3 className="mt-0.5 text-sm font-bold text-foreground">
                    Bagaimana pengalaman hari ini di usaha kami?
                  </h3>
                </div>
                <Badge variant="default">
                  {feedback.label}
                </Badge>
              </div>

              {/* 1-5 Star Selector Buttons (44x44px minimum) */}
              <div
                className="mt-5 flex flex-wrap items-center gap-2"
                role="group"
                aria-label="Pilih jumlah bintang simulasi"
              >
                {[1, 2, 3, 4, 5].map((star) => {
                  const active = selectedStars >= star;
                  return (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setSelectedStars(star)}
                      aria-label={`Pilih ${star} bintang`}
                      aria-pressed={selectedStars === star}
                      className={cn(
                        "flex min-h-[44px] min-w-[44px] flex-1 items-center justify-center gap-1 rounded-lg border text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                        active
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-input bg-background text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <span>{star}</span>
                      <span aria-hidden="true">★</span>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Output Card */}
              <div className="mt-5 rounded-xl border border-border bg-background p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-foreground">
                    {feedback.route}
                  </span>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {selectedStars}/5
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {feedback.detail}
                </p>

                {selectedStars >= 4 ? (
                  <div className="mt-4 rounded-lg border border-border bg-card p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium text-subtle-foreground">
                        Contoh topik bantu (opsional):
                      </span>
                      <button
                        type="button"
                        onClick={handleCopySample}
                        className="inline-flex min-h-[44px] items-center rounded-md px-3 text-xs font-semibold text-foreground underline underline-offset-4 hover:bg-surface-elevated"
                      >
                        {sampleCopied ? "Tersalin" : "Salin contoh teks"}
                      </button>
                    </div>
                    <p className="mt-1.5 text-xs italic text-muted-foreground">
                      "Pelayanan tim sangat ramah, penjelasan biaya jelas sejak awal, dan prosesnya cepat serta rapi."
                    </p>
                  </div>
                ) : (
                  <div className="mt-4 rounded-lg border border-border bg-card p-3">
                    <p className="text-[11px] font-medium text-subtle-foreground">
                      Alur privat aktif:
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Pelanggan mengisi detail kendala lalu klik "{feedback.action}" ke WhatsApp admin internal.
                    </p>
                  </div>
                )}

                <div className="mt-4 pt-3 border-t border-border flex items-center justify-between gap-3">
                  <span className="text-[11px] text-muted-foreground">
                    Tampilan asli memuat logo & warna usaha Anda.
                  </span>
                  <a
                    href="https://review.acrossthis.net/demo-klinik/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center px-2 text-xs font-semibold text-foreground underline underline-offset-4 hover:text-subtle-foreground"
                  >
                    Coba Demo Langsung
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
