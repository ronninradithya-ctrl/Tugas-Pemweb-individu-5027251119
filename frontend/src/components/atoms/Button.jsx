const variantStyles = {
  default: 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50',
  primary: 'border-teal-700 bg-teal-700 text-white hover:bg-teal-800',
  secondary: 'border-teal-700 bg-white text-teal-800 hover:bg-teal-50',
  outline: 'border-teal-600 bg-white text-teal-800 hover:bg-teal-50',
  'danger-outline': 'border-red-300 bg-white text-red-600 hover:bg-red-50',
  danger: 'border-red-600 bg-red-600 text-white hover:bg-red-700',
};

export default function Button({
  variant = 'default',
  className = '',
  children,
  ...props
}) {
  return (
    <button
      type="button"
      className={`inline-flex cursor-pointer items-center justify-center rounded-xl border px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 disabled:cursor-wait disabled:opacity-60 ${variantStyles[variant] || variantStyles.default} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
