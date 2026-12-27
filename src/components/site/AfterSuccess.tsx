const steps = [
  {
    title: "Gunakan Email yang Sama",
    desc: "Pastikan masuk memakai alamat email yang sama seperti yang kamu daftarkan saat aktivasi.",
  },
  {
    title: "Buka Alight Motion",
    desc: "Jalankan aplikasi Alight Motion versi resmi di perangkat Android atau iOS kamu.",
  },
  {
    title: "Login Akun Email",
    desc: "Masuk dengan metode akun email (atau Google) sesuai email yang baru diverifikasi.",
  },
  {
    title: "Cek Status Pro",
    desc: "Buka menu profil di pojok kanan atas untuk memastikan lencana Membership / Pro sudah aktif.",
  },
  {
    title: "Muat Ulang Jika Perlu",
    desc: "Jika status belum muncul seketika, tutup paksa aplikasi lalu buka kembali setelah 1 menit.",
  },
];

export function AfterSuccess() {
  return (
    <section aria-labelledby="after-title" className="ink-band section-pad">
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <h2 id="after-title" className="editorial-heading text-ink">
              Setelah Aktivasi Berhasil
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="lead">
              Ikuti urutan praktis berikut agar status keanggotaan Pro kamu langsung tersinkron di
              aplikasi Alight Motion.
            </p>
          </div>
        </div>

        <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, index) => (
            <li key={step.title} className="border-t border-ink pt-5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-display text-3xl font-bold tracking-[-0.04em] text-ink">
                  {index + 1}
                </span>
                {index === 3 && <span className="ink-tag ink-tag--in">Pro aktif</span>}
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">{step.desc}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 border-t border-rule pt-6">
          <p className="text-sm leading-relaxed text-ink-2">
            <strong className="font-semibold text-ink">Jaminan Zero-Password:</strong> Layanan ini
            tidak akan pernah meminta password akun, kode OTP, atau kredensial pribadi apa pun dari
            kamu.
          </p>
        </div>
      </div>
    </section>
  );
}
