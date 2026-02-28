export function Select({ children, ...props }) {
  return (
    <select className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm" {...props}>
      {children}
    </select>
  );
}
