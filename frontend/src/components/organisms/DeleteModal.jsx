import { useState } from 'react';
import Modal from '../molecules/Modal';
import Button from '../atoms/Button';
import { formatPrice } from '../../utils/formatPrice';

export default function DeleteModal({ product, onConfirm, onClose }) {
  const [deleting, setDeleting] = useState(false);
  const [serverError, setServerError] = useState('');

  async function handleConfirm() {
    setDeleting(true);
    setServerError('');
    try {
      await onConfirm(product.id);
    } catch (err) {
      setServerError(err.message);
      setDeleting(false);
    }
  }

  return (
    <Modal onClose={onClose}>
      <div className="text-center">
        <div className="mx-auto mb-2.5 grid h-12 w-12 place-items-center rounded-full bg-red-100 text-xl">
          🗑
        </div>
        <h2 className="text-xl font-bold text-slate-900">Hapus Produk?</h2>
        <p className="mt-1 text-sm text-slate-500">Produk yang dihapus tidak dapat dikembalikan.</p>
      </div>
      <div className="mt-4 flex flex-col gap-0.5 rounded-xl border border-dashed border-slate-300 px-4 py-3">
        <small className="text-xs text-slate-500">ID: {product.id}</small>
        <strong className="text-base text-slate-900">{product.name}</strong>
        <span className="font-display text-lg font-extrabold text-teal-700">
          {formatPrice(product.price)}
        </span>
      </div>
      {serverError && (
        <p className="mt-3 rounded-xl bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
          {serverError}
        </p>
      )}
      <div className="mt-5 flex gap-2.5">
        <Button className="flex-1 py-2.5" onClick={onClose}>
          Batal
        </Button>
        <Button
          variant="danger"
          className="flex-1 py-2.5"
          onClick={handleConfirm}
          disabled={deleting}
        >
          {deleting ? 'Menghapus...' : 'Hapus Produk'}
        </Button>
      </div>
    </Modal>
  );
}
