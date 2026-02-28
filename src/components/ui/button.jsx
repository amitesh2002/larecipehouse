export function Button({ className = '', variant = 'default', ...props }) {
  const variants = {
    default: 'bg-gold text-slate-950 hover:bg-yellow-400',
    outline: 'border border-gold text-gold hover:bg-gold/10',
    ghost: 'text-slate-200 hover:bg-slate-800'
  };
  return <button className={`rounded-md px-4 py-2 font-semibold transition ${variants[variant]} ${className}`} {...props} />;
}
