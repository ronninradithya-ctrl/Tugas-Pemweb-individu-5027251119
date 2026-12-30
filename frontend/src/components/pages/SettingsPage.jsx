import { Link } from 'react-router';

const options = [
  {
    value: 'grid',
    title: 'Tampilan Grid',
    description: 'Menampilkan produk dalam kartu responsif (1 kolom di HP, 2 di tablet, 3 di desktop).',
  },
  {
    value: 'list',
    title: 'Tampilan List',
    description: 'Menampilkan produk dalam daftar vertikal memanjang untuk pemindaian cepat.',
  },
];

export default function SettingsPage({ viewMode, onChangeViewMode }) {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-extrabold text-slate-900">Settings</h1>
        <p className="mt-1 text-sm text-slate-500">
          Atur preferensi tampilan daftar produk. Perubahan langsung diterapkan di halaman Produk.
        </p>
      </header>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <h2 className="text-lg font-bold text-slate-900">Mode Tampilan Produk</h2>
        <p className="mt-1 text-sm text-slate-500">
          Mode aktif saat ini:{' '}
          <span className="font-semibold capitalize text-teal-700">{viewMode}</span>
        </p>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {options.map((opt) => {
            const active = viewMode === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChangeViewMode(opt.value)}
                className={`cursor-pointer rounded-2xl border-2 p-5 text-left transition ${
                  active
                    ? 'border-teal-700 bg-teal-50/60 shadow-xs'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-lg font-bold text-slate-900">
                    {opt.title}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      active ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {active ? 'Aktif' : 'Pilih'}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-600">{opt.description}</p>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
          <p className="text-xs text-slate-500">
            Pengaturan tersimpan otomatis di browser (localStorage).
          </p>
          <Link
            to="/products"
            className="inline-flex items-center justify-center rounded-xl bg-teal-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-800"
          >
            Lihat Hasil di Halaman Produk →
          </Link>
        </div>
      </section>
    </div>
  );
}
