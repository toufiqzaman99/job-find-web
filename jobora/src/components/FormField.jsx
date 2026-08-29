export default function FormField({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  autoComplete,
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-medium text-muted">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="h-12 w-full rounded-xl border border-white/10 bg-surface-2 px-4 text-[15px] text-white placeholder:text-subtle transition-colors focus:border-white/40 focus:outline-none"
      />
    </label>
  );
}
