export default function TransactionList({ data, filter, setFilter, cari, setCari, onHapus, formatRupiah }) {
  return (
    <section className="panel list-panel">
      <div className="list-header">
        <h3>Riwayat Transaksi</h3>
        <div className="filters">
          {["semua", "pemasukan", "pengeluaran"].map((f) => (
            <button key={f} className={filter === f ? "active" : ""} onClick={() => setFilter(f)}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <input type="text" className="search-input" placeholder="🔍 Cari transaksi..." value={cari} onChange={(e) => setCari(e.target.value)} />

      {data.length === 0 ? (
        <div className="kosong">
          <p>Belum ada transaksi yang cocok.</p>
          <small>Tambahkan data di form sebelah kiri.</small>
        </div>
      ) : (
        <ul className="list">
          {data.map((item) => (
            <li key={item.id} className="list-item">
              <div className="item-info">
                <div className={`dot ${item.jenis}`} />
                <div>
                  <strong>{item.judul}</strong>
                  <div className="meta">
                    <span className="badge">{item.kategori}</span>
                    <small>{item.tanggal}</small>
                  </div>
                </div>
              </div>
              <div className="right">
                <span className={item.jenis === "pemasukan" ? "text-masuk" : "text-keluar"}>
                  {item.jenis === "pemasukan" ? "+" : "-"} {formatRupiah(item.nominal)}
                </span>
                <button className="btn-hapus" onClick={() => onHapus(item.id)} title="Hapus transaksi">
                  ✕
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
