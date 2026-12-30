import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import Button from '../atoms/Button';
import ProductFormModal from '../organisms/ProductFormModal';
import DeleteModal from '../organisms/DeleteModal';
import { formatPrice } from '../../utils/formatPrice';

export default function ProductDetailPage({
  products,
  loading,
  loadError,
  onReload,
  onSave,
  onDelete,
}) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const product = products.find((p) => String(p.id) === id);

  async function handleSave(data) {
    await onSave(data);
    setIsEditOpen(false);
  }

  async function handleDelete(productId) {
    await onDelete(productId);
    setIsDeleteOpen(false);
    navigate('/products');
  }

  if (loading) {
    return (
      <p className="rounded-2xl border-2 border-dashed border-slate-300 py-12 text-center text-sm text-slate-500">
        Memuat detail produk...
      </p>
    );
  }

  if (loadError) {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          <span>{loadError}</span>
          <Button onClick={onReload}>Coba lagi</Button>
        </div>
        <Link
          to="/products"
          className="inline-flex items-center text-sm font-semibold text-teal-700 hover:underline"
        >
          ← Kembali ke daftar produk
        </Link>
      </div>
    );
  }

  if (!product) {
    return (
      <section className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs">
        <span className="inline-block rounded-lg bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">
          ID #{id} tidak ditemukan
        </span>
        <h1 className="mt-3 text-2xl font-extrabold text-slate-900">Produk tidak ditemukan</h1>
        <p className="mt-2 text-sm text-slate-500">
          Data produk dengan ID <code className="rounded bg-slate-100 px-1.5 py-0.5">{id}</code>{' '}
          tidak tersedia atau sudah dihapus.
        </p>
        <div className="mt-6">
          <Link
            to="/products"
            className="inline-flex items-center justify-center rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800"
          >
            ← Kembali ke Produk
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div className="space-y-5">
      <Link
        to="/products"
        className="inline-flex items-center gap-1 text-sm font-semibold text-teal-700 hover:underline"
      >
        ← Kembali ke Daftar Produk
      </Link>

      <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-block rounded-md bg-teal-50 px-2.5 py-1 text-xs font-bold text-teal-800">
              ID Produk: {product.id}
            </span>
            <h1 className="mt-3 text-3xl font-extrabold text-slate-900">{product.name}</h1>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setIsEditOpen(true)}>
              Edit Produk
            </Button>
            <Button variant="danger-outline" onClick={() => setIsDeleteOpen(true)}>
              Hapus
            </Button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-100 pt-6 sm:grid-cols-2">
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Harga</p>
            <p className="mt-1 font-display text-3xl font-extrabold text-teal-700">
              {formatPrice(product.price)}
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Alamat Route
            </p>
            <p className="mt-2 font-mono text-sm font-semibold text-slate-800">
              /products/{product.id}
            </p>
          </div>
        </div>
      </article>

      {isEditOpen && (
        <ProductFormModal
          product={product}
          onSave={handleSave}
          onClose={() => setIsEditOpen(false)}
        />
      )}
      {isDeleteOpen && (
        <DeleteModal
          product={product}
          onConfirm={handleDelete}
          onClose={() => setIsDeleteOpen(false)}
        />
      )}
    </div>
  );
}
