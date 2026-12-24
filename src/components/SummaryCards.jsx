export default function SummaryCards({
  saldo,
  totalPemasukan,
  totalPengeluaran,
  jumlahTransaksi,
  persenMasuk,
  persenKeluar,
  formatRupiah,
}) {
  return (
    <>
      <section className="cards">
        <div className="card saldo-card">
          <span>Total Saldo</span>
          <h2>{formatRupiah(saldo)}</h2>
          <small>{jumlahTransaksi} transaksi tercatat</small>
        </div>
        <div className="card masuk-card">
          <span>📈 Pemasukan</span>
          <h2>{formatRupiah(totalPemasukan)}</h2>
          <small>{persenMasuk}% dari total arus</small>
        </div>
        <div className="card keluar-card">
          <span>📉 Pengeluaran</span>
          <h2>{formatRupiah(totalPengeluaran)}</h2>
          <small>{persenKeluar}% dari total arus</small>
        </div>
      </section>

      <section className="panel ratio-panel">
        <div className="ratio-header">
          <span>Perbandingan Arus Kas</span>
          <span>
            <strong className="text-masuk">{persenMasuk}% Masuk</strong> ·{" "}
            <strong className="text-keluar">{persenKeluar}% Keluar</strong>
          </span>
        </div>
        <div className="progress-bar">
          <div className="progress-masuk" style={{ width: `${persenMasuk}%` }} />
          <div className="progress-keluar" style={{ width: `${persenKeluar}%` }} />
        </div>
      </section>
    </>
  );
}