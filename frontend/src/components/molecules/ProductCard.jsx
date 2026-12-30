import { Link } from 'react-router';
import Button from '../atoms/Button';
import { formatPrice } from '../../utils/formatPrice';

export default function ProductCard({ product, viewMode = 'grid', onEdit, onDelete }) {
  if (viewMode === 'list') {
    return (
      <article className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition hover:border-teal-300 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-block rounded-md bg-teal-50 px-2 py-0.5 text-xs font-bold text-teal-800">
              ID: {product.id}
            </span>
            <h3 className="truncate text-lg font-bold text-slate-900">{product.name}</h3>
          </div>
          <p className="mt-1 font-display text-xl font-extrabold text-teal-700">
            {formatPrice(product.price)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to={`/products/${product.id}`}
            className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            Detail
          </Link>
          <Button variant="outline" onClick={() => onEdit(product)}>
            Edit
          </Button>
          <Button variant="danger-outline" onClick={() => onDelete(product)}>
            Hapus
          </Button>
        </div>
      </article>
    );
  }

  return (
    <article className="relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition hover:border-teal-300 hover:shadow-sm">
      <div>
        <div className="flex items-center justify-between">
          <span className="inline-block rounded-md bg-teal-50 px-2 py-0.5 text-xs font-bold text-teal-800">
            ID: {product.id}
          </span>
          <span className="h-2.5 w-2.5 rounded-full border border-slate-300 bg-slate-100" />
        </div>
        <h3 className="mt-2.5 break-words text-lg font-bold text-slate-900">{product.name}</h3>
        <p className="mt-0.5 font-display text-2xl font-extrabold text-teal-700">
          {formatPrice(product.price)}
        </p>
      </div>

      <div className="mt-4 flex flex-col gap-2">
        <Link
          to={`/products/${product.id}`}
          className="inline-flex w-full items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800"
        >
          Lihat Detail
        </Link>
        <div className="flex gap-2">
          <Button variant="outline" className="flex-1" onClick={() => onEdit(product)}>
            Edit
          </Button>
          <Button variant="danger-outline" className="flex-1" onClick={() => onDelete(product)}>
            Hapus
          </Button>
        </div>
      </div>
    </article>
  );
}
