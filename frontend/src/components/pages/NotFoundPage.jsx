import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center px-4 text-center">
      <div className="w-full rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
        <p className="font-display text-6xl font-extrabold text-teal-700">404</p>
        <h1 className="mt-2 text-2xl font-extrabold text-slate-900">Halaman tidak ditemukan</h1>
        <p className="mt-2 text-sm text-slate-500">
          Alamat URL yang kamu buka tidak tersedia di aplikasi Manajemen Produk.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <Link
            to="/products"
            className="inline-flex items-center justify-center rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800"
          >
            Kembali ke Produk
          </Link>
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Ke Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}
