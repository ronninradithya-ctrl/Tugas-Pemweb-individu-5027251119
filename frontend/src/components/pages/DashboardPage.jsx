import { Link } from 'react-router';
import Button from '../atoms/Button';
import { formatPrice } from '../../utils/formatPrice';

export default function DashboardPage({ products, loading, loadError, viewMode, onReload }) {
  const totalValue = products.reduce((sum, p) => sum + Number(p.price || 0), 0);
  const averagePrice = products.length > 0 ? Math.round(totalValue / products.length) : 0;
  const recentProducts = products.slice(-3).reverse();

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-block rounded-lg bg-teal-50 px-2.5 py-1 text-xs font-bold text-teal-800">
            Ringkasan Aplikasi
          </span>
          <h1 className="mt-2 text-3xl font-extrabold text-slate-900">Dashboard</h1>
          <p className="mt-1 text-sm text-slate-500">
            Pantau ringkasan produk dan akses cepat ke halaman pengelolaan.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            to="/products"
            className="inline-flex items-center justify-center rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800"
          >
            Kelola Produk
          </Link>
          <Link
            to="/settings"
            className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Atur Tampilan
          </Link>
        </div>
      </header>

      {loadError && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          <span>{loadError}</span>
          <Button onClick={onReload}>Coba lagi</Button>
        </div>
      )}

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Total Produk
          </p>
          <p className="mt-2 font-display text-3xl font-extrabold text-slate-900">
            {loading ? '...' : products.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">Tersimpan di database</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Rata-rata Harga
          </p>
          <p className="mt-2 font-display text-3xl font-extrabold text-teal-700">
            {loading ? '...' : formatPrice(averagePrice)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Total nilai: {loading ? '...' : formatPrice(totalValue)}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Mode Tampilan
          </p>
          <p className="mt-2 font-display text-3xl font-extrabold capitalize text-slate-900">
            {viewMode}
          </p>
          <Link
            to="/settings"
            className="mt-1 inline-block text-xs font-semibold text-teal-700 hover:underline"
          >
            Ubah di Settings →
          </Link>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-slate-900">Produk Terbaru</h2>
          <Link to="/products" className="text-sm font-semibold text-teal-700 hover:underline">
            Lihat semua →
          </Link>
        </div>

        {loading ? (
          <p className="mt-4 text-sm text-slate-500">Memuat data produk...</p>
        ) : recentProducts.length === 0 ? (
          <p className="mt-4 text-sm text-slate-500">
            Belum ada produk. Buka halaman Produk untuk menambahkan data baru.
          </p>
        ) : (
          <div className="mt-4 divide-y divide-slate-100">
            {recentProducts.map((product) => (
              <div
                key={product.id}
                className="flex flex-wrap items-center justify-between gap-2 py-3 first:pt-0 last:pb-0"
              >
                <div>
                  <span className="mr-2 rounded-md bg-teal-50 px-2 py-0.5 text-xs font-bold text-teal-800">
                    ID: {product.id}
                  </span>
                  <span className="font-semibold text-slate-900">{product.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-display text-base font-extrabold text-teal-700">
                    {formatPrice(product.price)}
                  </span>
                  <Link
                    to={`/products/${product.id}`}
                    className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    Detail
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
