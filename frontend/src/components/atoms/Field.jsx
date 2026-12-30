export default function Field({ id, label, error, hint, ...inputProps }) {
  return (
    <div className="mt-3.5">
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold text-slate-700">
        {label}
      </label>
      <input
        id={id}
        className={`w-full rounded-xl border bg-white px-3 py-2.5 text-sm text-slate-900 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
          error ? 'border-red-500' : 'border-slate-300'
        }`}
        {...inputProps}
      />
      <p className={`mt-1 min-h-4 text-xs ${error ? 'text-red-600' : 'text-slate-500'}`}>
        {error || hint}
      </p>
    </div>
  );
}
