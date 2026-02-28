export function Card({ className = '', ...props }) {
  return <div className={`rounded-xl border border-slate-800 bg-slate-900 p-4 ${className}`} {...props} />;
}
