import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { sendDonationProof } from "@/lib/donation.functions";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function DonationForm() {
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [donorName, setDonorName] = useState("");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0];
    if (!selected) return;

    if (selected.size > MAX_FILE_SIZE) {
      toast.error("Ukuran foto terlalu besar. Maksimal 5 MB.");
      e.target.value = "";
      return;
    }
    if (!["image/jpeg", "image/png", "image/webp"].includes(selected.type)) {
      toast.error("Gunakan format JPG, PNG, atau WEBP.");
      e.target.value = "";
      return;
    }

    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!donorName.trim()) {
      toast.error("Isi nama atas donasi terlebih dahulu.");
      return;
    }
    if (!file) {
      toast.error("Unggah foto bukti transfer terlebih dahulu.");
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("proof", file);
      formData.append("donorName", donorName.trim());
      formData.append("note", note);

      const result = await sendDonationProof({ data: formData });

      if (result.ok) {
        setDone(true);
        toast.success(result.message);
      } else {
        toast.error(result.message);
      }
    } catch {
      toast.error("Terjadi kesalahan. Silakan coba lagi.");
    } finally {
      setSubmitting(false);
    }
  }

  function reset() {
    setFile(null);
    setPreview(null);
    setDonorName("");
    setNote("");
    setDone(false);
    if (inputRef.current) inputRef.current.value = "";
  }

  if (done) {
    return (
      <div className="ink-well p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-2xl font-bold text-ink">
            Terima Kasih Atas Dukungan Kamu
          </h3>
          <span className="ink-tag ink-tag--in">Diterima</span>
        </div>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-2">
          Bukti transfer sudah diterima dengan baik. Kontribusi kamu membantu menjaga server dan
          layanan ini tetap aktif untuk seluruh pengguna.
        </p>
        <Button type="button" variant="outline" onClick={reset} className="mt-6">
          <i className="fa-solid fa-rotate-left text-xs" aria-hidden="true" />
          <span>Kirim Bukti Lain</span>
        </Button>
      </div>
    );
  }

  return (
    <div className="ink-paper p-6 sm:p-8">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="rounded-control border border-rule bg-paper-2 p-4 text-sm leading-relaxed text-ink-2">
          Minimal donasi <strong className="font-semibold text-ink">Rp1.000</strong> agar saldo QRIS
          dapat dicairkan. Mohon lampirkan tangkapan layar bukti transfer untuk konfirmasi.
        </div>

        <div className="space-y-2">
          <Label htmlFor="donorName" className="text-sm font-semibold text-ink">
            Nama Pengirim atau Inisial
          </Label>
          <Input
            id="donorName"
            type="text"
            value={donorName}
            onChange={(e) => setDonorName(e.target.value)}
            placeholder="Nama kamu atau Anonim"
            maxLength={100}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="proof" className="text-sm font-semibold text-ink">
            Bukti Transfer (JPG, PNG, WEBP, maks 5 MB)
          </Label>
          <input
            ref={inputRef}
            id="proof"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="sr-only"
            required
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="motion-press flex min-h-28 w-full flex-col items-center justify-center gap-2 rounded-control border border-dashed border-ink-muted bg-paper-2 px-4 py-6 text-center transition-colors duration-[120ms] hover:border-ink hover:bg-paper-3"
          >
            <i className="fa-solid fa-cloud-arrow-up text-base text-signal" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-ink">
                {file ? file.name : "Pilih atau unggah gambar bukti transfer"}
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                {file ? (
                  <span className="mono-num">{formatFileSize(file.size)}</span>
                ) : (
                  "Klik untuk membuka galeri perangkat"
                )}
              </p>
            </div>
          </button>

          {preview && (
            <div className="animate-step-enter mt-3 overflow-hidden rounded-control border border-rule bg-paper-2 p-2">
              <img
                src={preview}
                alt="Pratinjau bukti transfer"
                className="mx-auto max-h-60 rounded-md object-contain"
              />
            </div>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="note" className="text-sm font-semibold text-ink">
            Pesan atau Catatan Dukungan (Opsional)
          </Label>
          <Textarea
            id="note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Tulis pesan atau masukan untuk pengembangan layanan ini…"
            maxLength={500}
            rows={3}
            className="rounded-control border-ink-muted bg-paper text-base text-ink focus-visible:outline-focus sm:text-sm"
          />
        </div>

        <Button type="submit" disabled={submitting} className="w-full">
          <i
            className={
              submitting ? "fa-solid fa-spinner fa-spin text-xs" : "fa-solid fa-paper-plane text-xs"
            }
            aria-hidden="true"
          />
          <span>{submitting ? "Mengirim Bukti…" : "Kirim Konfirmasi Donasi"}</span>
        </Button>
      </form>
    </div>
  );
}
