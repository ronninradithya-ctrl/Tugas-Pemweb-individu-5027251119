import ProductCard from '../molecules/ProductCard';

export default function ProductList({
  products,
  viewMode = 'grid',
  emptyText,
  onEdit,
  onDelete,
}) {
  if (products.length === 0) {
    return (
      <p className="rounded-2xl border-2 border-dashed border-slate-300 py-12 text-center text-sm text-slate-500">
        {emptyText}
      </p>
    );
  }

  return (
    <section
      className={
        viewMode === 'list'
          ? 'flex flex-col gap-3'
          : 'grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'
      }
    >
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          viewMode={viewMode}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </section>
  );
}
