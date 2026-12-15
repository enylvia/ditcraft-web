import { FAQ_ENTRIES } from "@/data/modules";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FaqPageProps {
  onNavigate: (path: string, hash?: string) => void;
}

export function FaqPage({ onNavigate }: FaqPageProps) {
  return (
    <section
      aria-labelledby="faq-heading"
      className="py-14 sm:py-20"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/");
            }}
            className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-foreground"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12.5 8h-9M7.5 4l-4 4 4 4" />
            </svg>
            <span>Kembali ke Beranda</span>
          </a>

          <h1
            id="faq-heading"
            className="mt-4 text-3xl font-bold tracking-[-0.025em] leading-[1.12] text-foreground sm:text-4xl"
          >
            Pertanyaan yang sering diajukan
            <span className="mt-1.5 block text-muted-foreground">
              Tentang pengerjaan, kepemilikan kode, dan biaya.
            </span>
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-subtle-foreground sm:text-base">
            Penjelasan ringkas mengenai alur kerja DitCraft sebelum Anda
            menyusun brief proyek.
          </p>
        </div>

        <div className="mt-10 rounded-2xl border border-border bg-card px-5 py-2 sm:px-7">
          <Accordion type="single" collapsible defaultValue="faq-1">
            {FAQ_ENTRIES.map((entry) => (
              <AccordionItem key={entry.id} value={entry.id}>
                <AccordionTrigger>{entry.question}</AccordionTrigger>
                <AccordionContent>{entry.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6 specular-edge">
          <div>
            <h2 className="text-base font-bold text-foreground">
              Masih ada hal spesifik tentang alur bisnis Anda?
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Kirim rincian kebutuhan lewat pembuat brief untuk berdiskusi langsung.
            </p>
          </div>
          <Button
            variant="default"
            onClick={() => onNavigate("/", "#brief")}
          >
            Susun Brief Proyek
          </Button>
        </div>
      </div>
    </section>
  );
}
