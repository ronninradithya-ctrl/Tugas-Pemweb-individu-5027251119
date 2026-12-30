export default function Modal({ title, subtitle, onClose, children }) {
  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-slate-950/50 p-4 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="absolute top-3 right-3.5 cursor-pointer rounded-lg px-2 py-0.5 text-2xl leading-none text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          aria-label="Tutup"
          onClick={onClose}
        >
          ×
        </button>
        {title && <h2 className="text-xl font-bold text-slate-900">{title}</h2>}
        {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
        {children}
      </div>
    </div>
  );
}
