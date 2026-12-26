import { Reveal, SectionIndex, SpotlightSurface } from "@/components/site/MotionPrimitives";
import { KeyframeDivider, ProShieldEmblem } from "@/components/site/StudioDecor";

const steps = [
  {
    title: "Gunakan Email yang Sama",
    desc: "Pastikan masuk memakai alamat email yang sama seperti yang kamu daftarkan saat aktivasi.",
    icon: "fa-solid fa-envelope",
  },
  {
    title: "Buka Alight Motion",
    desc: "Jalankan aplikasi Alight Motion versi resmi di perangkat Android atau iOS kamu.",
    icon: "fa-solid fa-mobile-screen-button",
  },
  {
    title: "Login Akun Email",
    desc: "Masuk dengan metode akun email (atau Google) sesuai email yang baru diverifikasi.",
    icon: "fa-solid fa-right-to-bracket",
  },
  {
    title: "Cek Status Pro",
    desc: "Buka menu profil di pojok kanan atas untuk memastikan lencana Membership / Pro sudah aktif.",
    icon: "fa-solid fa-award",
  },
  {
    title: "Muat Ulang Jika Perlu",
    desc: "Jika status belum muncul seketika, tutup paksa aplikasi lalu buka kembali setelah 1 menit.",
    icon: "fa-solid fa-arrows-rotate",
  },
];

export function AfterSuccess() {
  return (
    <>
      <KeyframeDivider label="PASCA AKTIVASI" />

      <section aria-labelledby="after-title" className="container-page section-pad">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <SectionIndex index="04" label="Langkah Berikutnya" detail="5 Tahap Singkat" />
              <h2 id="after-title" className="mt-3 text-2xl font-semibold sm:text-3xl">
                Setelah Aktivasi Berhasil
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                Ikuti urutan praktis berikut agar status keanggotaan Pro kamu langsung tersinkron
                dengan benar di aplikasi Alight Motion.
              </p>
            </div>
          </div>
        </Reveal>

        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, index) => (
            <li key={step.title} className="h-full">
              <Reveal delay={index * 65} className="h-full">
                <SpotlightSurface className="relative flex h-full flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 font-mono text-xs font-semibold text-primary tabular-nums">
                        0{index + 1}
                      </span>
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground">
                        <i className={`${step.icon} text-xs`} aria-hidden="true" />
                      </div>
                    </div>
                    <h3 className="mt-4 text-sm font-semibold text-foreground">{step.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      {step.desc}
                    </p>
                  </div>

                  {/* Subtle step progress hairline */}
                  <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-surface" aria-hidden="true">
                    <div
                      className="h-full rounded-full bg-primary/55"
                      style={{ width: `${(index + 1) * 20}%` }}
                    />
                  </div>
                </SpotlightSurface>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal delay={180}>
          <div className="mt-6 flex flex-wrap items-center gap-3.5 rounded-2xl border border-border bg-card px-5 py-4 shadow-2xs">
            <ProShieldEmblem className="h-9 w-9 shrink-0" />
            <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
              <strong className="font-semibold text-foreground">Jaminan Zero-Password:</strong>{" "}
              Layanan ini tidak akan pernah meminta password akun, kode OTP, atau kredensial
              pribadi apa pun dari kamu.
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
