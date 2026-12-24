import { useState, useEffect } from "react";
import Header from "./components/Header";
import SummaryCards from "./components/SummaryCards";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import "./App.css";

export default function App() {
  const [transaksi, setTransaksi] = useState(() => {
    const tersimpan = localStorage.getItem("data-keuangan-v2");
    return tersimpan ? JSON.parse(tersimpan) : [];
  });

  const [filter, setFilter] = useState("semua");
  const [cari, setCari] = useState("");

  useEffect(() => {
    localStorage.setItem("data-keuangan-v2", JSON.stringify(transaksi));
  }, [transaksi]);

  const tambahTransaksi = (baru) => {
    setTransaksi([baru, ...transaksi]);
  };

  const hapusTransaksi = (id) => {
    setTransaksi(transaksi.filter((item) => item.id !== id));
  };

  const resetSemua = () => {
    if (window.confirm("Yakin ingin menghapus semua data transaksi?")) {
      setTransaksi([]);
    }
  };

  const totalPemasukan = transaksi
    .filter((item) => item.jenis === "pemasukan")
    .reduce((acc, item) => acc + item.nominal, 0);

  const totalPengeluaran = transaksi
    .filter((item) => item.jenis === "pengeluaran")
    .reduce((acc, item) => acc + item.nominal, 0);

  const saldo = totalPemasukan - totalPengeluaran;
  const totalArus = totalPemasukan + totalPengeluaran;
  const persenMasuk = totalArus > 0 ? Math.round((totalPemasukan / totalArus) * 100) : 0;
  const persenKeluar = totalArus > 0 ? 100 - persenMasuk : 0;

  const dataTampil = transaksi.filter((item) => {
    const cocokFilter = filter === "semua" || item.jenis === filter;
    const cocokCari = item.judul.toLowerCase().includes(cari.toLowerCase());
    return cocokFilter && cocokCari;
  });

  const formatRupiah = (angka) => `Rp ${angka.toLocaleString("id-ID")}`;

  return (
    <div className="container">
      <Header hasData={transaksi.length > 0} onReset={resetSemua} />

      <SummaryCards
        saldo={saldo}
        totalPemasukan={totalPemasukan}
        totalPengeluaran={totalPengeluaran}
        jumlahTransaksi={transaksi.length}
        persenMasuk={persenMasuk}
        persenKeluar={persenKeluar}
        formatRupiah={formatRupiah}
      />

      <div className="grid-main">
        <TransactionForm onTambah={tambahTransaksi} />
        <TransactionList
          data={dataTampil}
          filter={filter}
          setFilter={setFilter}
          cari={cari}
          setCari={setCari}
          onHapus={hapusTransaksi}
          formatRupiah={formatRupiah}
        />
      </div>
    </div>
  );
}