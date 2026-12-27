const clauses = [
  {
    title: "Layanan Unofficial",
    body: "Website ini merupakan layanan unofficial yang dibuat oleh Nimzz dan bukan merupakan website resmi Alight Motion atau Alight Creative.",
  },
  {
    title: "Gratis dan Anti-Resale",
    body: "Seluruh fitur disediakan secara gratis untuk komunitas kreator dan dilarang keras untuk diperjualbelikan kembali.",
  },
  {
    title: "Multi-Node Failover",
    body: "Ketersediaan layanan didukung sistem failover otomatis beberapa node server, namun tetap bergantung pada layanan email pihak ketiga.",
  },
];

export function Disclaimer() {
  return (
    <section aria-labelledby="disclaimer-title" className="container-page section-pad">
      <div className="border-t border-ink pt-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-baseline">
          <h2
            id="disclaimer-title"
            className="editorial-heading text-ink"
            style={{ fontSize: "var(--text-title)" }}
          >
            Transparansi dan Disclaimer
          </h2>
          <p className="text-sm text-ink-muted">Kebijakan layanan komunitas</p>
        </div>

        <dl className="mt-8 grid gap-8 sm:grid-cols-3">
          {clauses.map((item) => (
            <div key={item.title} className="border-t border-rule pt-4">
              <dt className="text-base font-semibold text-ink">{item.title}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-ink-2">{item.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
