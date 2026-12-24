import { useState } from "react";

const KATEGORI = [
  "Gaji / Uang Saku",
  "Makan & Minum",
  "Transportasi",
  "Belanja",
  "Hiburan",
  "Tagihan",
  "Lainnya",
];

export default function TransactionForm({ onTambah }) {
  const [judul, setJudul] = useState("");
  const [nominal, setNominal] = useState("");
  const [jenis, setJenis] = useState("pemasukan");
  const [kategori, setKategori] = useState("Gaji / Uang Saku");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!judul.trim() || !nominal || Number(nominal) <= 0) return;

    onTambah({
      id: Date.now(),
      judul: judul.trim(),
      nominal: Number(nominal),
      jenis,
      kategori,
      tanggal: new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    });

    setJudul("");
    setNominal("");
  };

  return (
    <section className="panel form-panel">
      <h3>Tambah Transaksi</h3>
      <form onSubmit={handleSubmit} className="form">
        <div className="field">
          <label>Keterangan</label>
          <input
            type="text"
            placeholder="Contoh: Beli makan siang"
            value={judul}
            onChange={(e) => setJudul(e.target.value)}
          />
        </div>

        <div className="field">
          <label>Nominal (Rp)</label>
          <input
            type="number"
            placeholder="Contoh: 25000"
            value={nominal}
            onChange={(e) => setNominal(e.target.value)}
          />
        </div>

        <div className="field-row">
          <div className="field">
            <label>Jenis</label>
            <select value={jenis} onChange={(e) => setJenis(e.target.value)}>
              <option value="pemasukan">Pemasukan</option>
              <option value="pengeluaran">Pengeluaran</option>
            </select>
          </div>
          <div className="field">
            <label>Kategori</label>
            <select value={kategori} onChange={(e) => setKategori(e.target.value)}>
              {KATEGORI.map((kat) => (
                <option key={kat} value={kat}>
                  {kat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button type="submit" className="btn-submit">
          + Simpan Transaksi
        </button>
      </form>
    </section>
  );
}