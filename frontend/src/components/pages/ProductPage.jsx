import { useState } from 'react';
import { Link } from 'react-router';
import Button from '../atoms/Button';
import ProductList from '../organisms/ProductList';
import ProductFormModal from '../organisms/ProductFormModal';
import DeleteModal from '../organisms/DeleteModal';

const sorters = {
  id: (a, b) => a.id - b.id,
  cheap: (a, b) => a.price - b.price,
  expensive: (a, b) => b.price - a.price,
  az: (a, b) => a.name.localeCompare(b.name, 'id'),
};

export default function ProductPage({
  products,
  loading,
  loadError,
  viewMode,
  onReload,
  onSave,
  onDelete,
}) {
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('id');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [toDelete, setToDelete] = useState(null);

  function openAdd() {
    setSelected(null);
    setIsFormOpen(true);
  }

  function openEdit(product) {
    setSelected(product);
    setIsFormOpen(true);
  }

  function closeForm() {
    setIsFormOpen(false);
    setSelected(null);
  }

  async function handleSave(data) {
    await onSave(data);
    closeForm();
  }

  async function handleRemove(id) {
    await onDelete(id);
    setToDelete(null);
  }

  const visible = products
    .filter((p) => p.name.toLowerCase().includes(search.trim().toLowerCase()))
    .sort(sorters[sort]);

  return (
    <div>
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Manajemen Produk</h1>
          <p className="mt-1 text-sm text-slate-500">
            Kelola daftar produk dan harga dalam satu tempat.
          </p>
        </div>
        <Button variant="primary" onClick={openAdd}>
          + Tambah Produk
        </Button>
      </header>

      <div className="my-6 flex flex-wrap items-center gap-2.5">
        <input
          className="min-w-60 flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          type="search"
          placeholder="Cari nama produk..."
          aria-label="Cari nama produk"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          aria-label="Urutkan"
        >
          <option value="id">Urut ID</option>
          <option value="cheap">Harga termurah</option>
          <option value="expensive">Harga termahal</option>
          <option value="az">Nama A-Z</option>
        </select>
        <Link
          to="/settings"
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-teal-300 hover:text-teal-700"
          title="Ubah tampilan di Settings"
        >
          Tampilan: <span className="capitalize text-teal-700">{viewMode}</span>
        </Link>
        <span className="ml-auto text-xs font-medium text-slate-500">
          {products.length} produk
        </span>
      </div>

      {loading && (
        <p className="rounded-2xl border-2 border-dashed border-slate-300 py-12 text-center text-sm text-slate-500">
          Memuat produk...
        </p>
      )}

      {!loading && loadError && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          <span>{loadError}</span>
          <Button onClick={onReload}>Coba lagi</Button>
        </div>
      )}

      {!loading && !loadError && (
        <>
          <ProductList
            products={visible}
            viewMode={viewMode}
            emptyText={
              products.length === 0
                ? 'Belum ada produk. Klik "Tambah Produk" untuk mulai.'
                : 'Tidak ada produk yang cocok.'
            }
            onEdit={openEdit}
            onDelete={setToDelete}
          />
          <p className="mt-4 text-xs text-slate-500">
            Menampilkan {visible.length} dari {products.length} produk (mode {viewMode})
          </p>
        </>
      )}

      {isFormOpen && (
        <ProductFormModal product={selected} onSave={handleSave} onClose={closeForm} />
      )}
      {toDelete && (
        <DeleteModal
          product={toDelete}
          onConfirm={handleRemove}
          onClose={() => setToDelete(null)}
        />
      )}
    </div>
  );
}
