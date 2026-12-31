export default function Field({ label, children }) {
  return (
    <label className="grid min-w-0 gap-1.5 font-semibold">
      {label}
      {children}
    </label>
  )
}
