import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";

interface BriefSelection {
  scope: "focused" | "custom";
  note: string;
  tick: number;
}

interface ServicesAndBriefProps {
  externalSelection: BriefSelection | null;
}

const ADDON_OPTIONS = [
  { id: "wa", label: "Koneksi alur WhatsApp ke PIC terkait" },
  { id: "pdf", label: "Ekspor dokumen PDF atau materi cetak QR" },
  { id: "auth", label: "Login terproteksi & hak akses peran tim" },
] as const;

export function ServicesAndBrief({ externalSelection }: ServicesAndBriefProps) {
  const [businessName, setBusinessName] = React.useState("");
  const [businessField, setBusinessField] = React.useState("");
  const [scope, setScope] = React.useState<"focused" | "custom">("focused");
  const [addons, setAddons] = React.useState<string[]>(["wa"]);
  const [notes, setNotes] = React.useState("");
  const [touchedBusiness, setTouchedBusiness] = React.useState(false);
  const [businessError, setBusinessError] = React.useState<string | null>(null);
  const [bannerError, setBannerError] = React.useState<string | null>(null);
  const [generatedBrief, setGeneratedBrief] = React.useState<string | null>(null);
  const [copied, setCopied] = React.useState(false);

  const businessInputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (!externalSelection) return;
    setScope(externalSelection.scope);
    if (externalSelection.note) {
      setNotes(externalSelection.note);
    }
  }, [externalSelection]);

  const validateBusiness = (value: string) => {
    const trimmed = value.trim();
    if (trimmed.length < 2) {
      return "Nama usaha atau organisasi wajib diisi (minimal 2 karakter).";
    }
    return null;
  };

  const handleBusinessChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setBusinessName(val);
    if (businessError) {
      const err = validateBusiness(val);
      if (!err) {
        setBusinessError(null);
        setBannerError(null);
      }
    }
  };

  const handleBusinessBlur = () => {
    setTouchedBusiness(true);
    if (businessName.trim().length > 0) {
      setBusinessError(validateBusiness(businessName));
    }
  };

  const toggleAddon = (id: string, checked: boolean) => {
    setAddons((prev) =>
      checked ? Array.from(new Set([...prev, id])) : prev.filter((item) => item !== id)
    );
  };

  const selectTrackForBrief = (targetScope: "focused" | "custom") => {
    setScope(targetScope);
    const el = document.getElementById("brief");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    businessInputRef.current?.focus({ preventScroll: true });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouchedBusiness(true);
    const err = validateBusiness(businessName);
    if (err) {
      setBusinessError(err);
      setBannerError("Mohon lengkapi nama usaha sebelum membuat ringkasan brief.");
      businessInputRef.current?.focus();
      return;
    }

    setBusinessError(null);
    setBannerError(null);

    const scopeLabel =
      scope === "focused"
        ? "Aplikasi Terfokus / Produk Siap Pakai (3-7 hari)"
        : "Sistem Operasional Custom (multi-peran & alur tim)";

    const selectedAddonLabels = ADDON_OPTIONS.filter((opt) =>
      addons.includes(opt.id)
    ).map((opt) => opt.label);

    const lines = [
      "Halo DitCraft, saya ingin konsultasi pembuatan sistem berikut:",
      `Nama Usaha: ${businessName.trim()}`,
      businessField.trim() ? `Bidang Usaha: ${businessField.trim()}` : null,
      `Lingkup: ${scopeLabel}`,
      selectedAddonLabels.length > 0
        ? `Kebutuhan Tambahan: ${selectedAddonLabels.join(", ")}`
        : null,
      notes.trim() ? `Catatan Alur Kerja: ${notes.trim()}` : null,
    ].filter(Boolean);

    setGeneratedBrief(lines.join("\n"));
    setCopied(false);
  };

  const handleCopyBrief = async () => {
    if (!generatedBrief) return;
    try {
      await navigator.clipboard.writeText(generatedBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const whatsappHref = generatedBrief
    ? `https://wa.me/6285248055585?text=${encodeURIComponent(generatedBrief)}`
    : "#brief";

  return (
    <section
      id="layanan"
      aria-labelledby="layanan-heading"
      className="py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Part A: Two Service Tracks */}
        <div className="max-w-2xl">
          <h2
            id="layanan-heading"
            className="text-3xl font-bold tracking-[-0.025em] leading-[1.12] text-foreground sm:text-4xl"
          >
            Pilih jalur pengerjaan
            <span className="mt-1 block text-muted-foreground">
              yang pas dengan skala kebutuhan saat ini.
            </span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-subtle-foreground sm:text-base">
            Mulai dari aplikasi tunggal siap pasang hingga sistem internal penuh.
            Semua kesepakatan fitur dan estimasi disusun tertulis di muka.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Track 01 */}
          <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 sm:p-8 specular-edge">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-subtle-foreground tabular-nums">
                  Jalur 01 · Cepat &amp; Terfokus
                </span>
                <span className="text-xs text-muted-foreground tabular-nums">
                  1 sampai 7 hari kerja
                </span>
              </div>
              <h3 className="mt-3 text-xl font-bold tracking-tight text-foreground">
                Aplikasi Web Terfokus
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Cocok untuk profil resmi perusahaan, portal layanan pelanggan,
                halaman booking terarah ke WhatsApp, maupun pemasangan DitCraft
                Review.
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-border pt-5 text-sm text-subtle-foreground">
                <li className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground" />
                  <span>Struktur rapi untuk desktop dan ponsel</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground" />
                  <span>Formulir terstruktur langsung terhubung WhatsApp</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground" />
                  <span>DitCraft Review siap pakai mulai Rp 149.000</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 border-t border-border pt-5">
              <Button
                variant="outline"
                className="w-full"
                onClick={() => selectTrackForBrief("focused")}
              >
                Pilih Aplikasi Terfokus
              </Button>
            </div>
          </div>

          {/* Track 02 */}
          <div className="flex flex-col justify-between rounded-2xl border border-border-strong bg-card p-6 sm:p-8 specular-edge">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-subtle-foreground tabular-nums">
                  Jalur 02 · Alur Tim &amp; Data
                </span>
                <span className="text-xs text-muted-foreground tabular-nums">
                  Berdasarkan lingkup fitur
                </span>
              </div>
              <h3 className="mt-3 text-xl font-bold tracking-tight text-foreground">
                Sistem Operasional Custom
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Dirancang khusus untuk alur internal bisnis yang memerlukan login
                multi-peran, antrean persetujuan, laporan PDF, dan database tim.
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-border pt-5 text-sm text-subtle-foreground">
                <li className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground" />
                  <span>Pembagian hak akses Admin, Staff, dan Pimpinan</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground" />
                  <span>Ekspor dokumen PDF & rekap otomatis terarsip</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground" />
                  <span>100% kepemilikan aplikasi tanpa iuran fitur bulanan</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 border-t border-border pt-5">
              <Button
                variant="default"
                className="w-full"
                onClick={() => selectTrackForBrief("custom")}
              >
                Pilih Sistem Custom
              </Button>
            </div>
          </div>
        </div>

        {/* Part B: Interactive Brief Builder */}
        <div
          id="brief"
          className="mt-16 scroll-mt-24 rounded-2xl border border-border bg-card p-6 sm:p-8 lg:p-10 specular-edge"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left: Form */}
            <div className="lg:col-span-7">
              <span className="text-xs font-medium text-muted-foreground">
                Pembuat Brief Proyek
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Rangkum kebutuhan dalam 1 menit
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Isi rincian singkat agar diskusi awal lewat WhatsApp langsung
                fokus pada arsitektur sistem dan estimasi kerja.
              </p>

              {bannerError && (
                <div
                  role="alert"
                  className="mt-5 rounded-lg border border-destructive-border bg-destructive-soft px-4 py-3 text-xs font-medium text-destructive-ink"
                >
                  {bannerError}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="brief-business">
                      Nama usaha atau organisasi <span className="text-destructive-ink">*</span>
                    </Label>
                    <Input
                      ref={businessInputRef}
                      id="brief-business"
                      name="businessName"
                      value={businessName}
                      onChange={handleBusinessChange}
                      onBlur={handleBusinessBlur}
                      aria-invalid={Boolean(touchedBusiness && businessError)}
                      aria-describedby={businessError ? "brief-business-error" : undefined}
                      placeholder="Contoh: PT Maju Logistik"
                      className="mt-2"
                    />
                    {businessError && (
                      <p
                        id="brief-business-error"
                        className="mt-1.5 text-xs font-medium text-destructive-ink"
                      >
                        {businessError}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="brief-field">Bidang usaha (opsional)</Label>
                    <Input
                      id="brief-field"
                      name="businessField"
                      value={businessField}
                      onChange={(e) => setBusinessField(e.target.value)}
                      placeholder="Contoh: Jasa, Retail, Kesehatan, B2B"
                      className="mt-2"
                    />
                  </div>
                </div>

                <fieldset>
                  <legend className="text-sm font-medium text-foreground">
                    Pilih lingkup awal
                  </legend>
                  <RadioGroup
                    value={scope}
                    onValueChange={(val) =>
                      setScope(val === "custom" ? "custom" : "focused")
                    }
                    className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                  >
                    <label
                      htmlFor="scope-focused"
                      className={cn(
                        "flex min-h-[52px] cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-2.5 transition-colors",
                        scope === "focused"
                          ? "border-border-strong bg-surface-elevated"
                          : "border-input bg-background hover:bg-surface-subtle"
                      )}
                    >
                      <RadioGroupItem value="focused" id="scope-focused" />
                      <span className="text-xs font-semibold text-foreground">
                        Aplikasi Terfokus / Review QR
                      </span>
                    </label>
                    <label
                      htmlFor="scope-custom"
                      className={cn(
                        "flex min-h-[52px] cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-2.5 transition-colors",
                        scope === "custom"
                          ? "border-border-strong bg-surface-elevated"
                          : "border-input bg-background hover:bg-surface-subtle"
                      )}
                    >
                      <RadioGroupItem value="custom" id="scope-custom" />
                      <span className="text-xs font-semibold text-foreground">
                        Sistem Operasional Custom
                      </span>
                    </label>
                  </RadioGroup>
                </fieldset>

                <fieldset>
                  <legend className="text-sm font-medium text-foreground">
                    Integrasi atau fitur pendukung (opsional)
                  </legend>
                  <div className="mt-2.5 space-y-2">
                    {ADDON_OPTIONS.map((option) => {
                      const isChecked = addons.includes(option.id);
                      return (
                        <label
                          key={option.id}
                          htmlFor={`addon-${option.id}`}
                          className="flex min-h-[44px] cursor-pointer items-center gap-3 rounded-lg border border-border bg-background px-3.5 py-2 hover:border-border-strong"
                        >
                          <Checkbox
                            id={`addon-${option.id}`}
                            checked={isChecked}
                            onCheckedChange={(checked) =>
                              toggleAddon(option.id, checked === true)
                            }
                          />
                          <span className="text-xs font-medium text-subtle-foreground">
                            {option.label}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div>
                  <Label htmlFor="brief-notes">
                    Ceritakan proses kerja yang ingin dirapikan
                  </Label>
                  <Textarea
                    id="brief-notes"
                    name="notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Contoh: Tim kami saat ini masih rekap pesanan manual di chat dan perlu formulir online + PDF otomatis."
                    className="mt-2"
                  />
                </div>

                <Button type="submit" size="lg" variant="default">
                  Buat Ringkasan Brief
                </Button>
              </form>
            </div>

            {/* Right: Deterministic Output State */}
            <div className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-xl border border-border bg-background p-5 sm:p-6">
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
                    <span className="text-xs font-semibold text-foreground">
                      Pratinjau Pesan WhatsApp
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {generatedBrief ? "Siap kirim" : "Menunggu isian"}
                    </span>
                  </div>

                  {generatedBrief ? (
                    <pre className="mt-4 whitespace-pre-wrap rounded-lg border border-border bg-card p-4 font-sans text-xs leading-relaxed text-foreground">
                      {generatedBrief}
                    </pre>
                  ) : (
                    <div className="mt-4 rounded-lg border border-dashed border-border bg-card/50 p-5 text-xs leading-relaxed text-muted-foreground">
                      Ringkasan teks proyek Anda akan muncul otomatis di kotak
                      ini setelah menekan tombol{" "}
                      <strong className="text-foreground">
                        Buat Ringkasan Brief
                      </strong>
                      . Konsultasi awal gratis tanpa ikatan kontrak.
                    </div>
                  )}
                </div>

                {generatedBrief && (
                  <div className="mt-6 space-y-2.5 border-t border-border pt-5">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full"
                    >
                      <Button variant="default" className="w-full" size="lg">
                        Kirim ke WhatsApp DitCraft
                      </Button>
                    </a>
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={handleCopyBrief}
                    >
                      {copied ? "Brief Tersalin ke Clipboard" : "Salin Teks Brief"}
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
