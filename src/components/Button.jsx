import { Link } from 'react-router-dom';

function Button({ children, className = '', href, to, variant = 'primary', ...props }) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-display text-sm font-semibold tracking-[0.14em] uppercase transition duration-300';
  const variants = {
    primary:
      'bg-cyanBright text-slate-950 shadow-neon hover:-translate-y-0.5 hover:shadow-[0_0_34px_rgba(0,210,255,0.35)]',
    ghost: 'border border-cyan/30 bg-white/[0.03] text-cyan hover:border-cyan hover:bg-cyan/10',
    violet: 'border border-violet/30 bg-violet/10 text-violet hover:-translate-y-0.5 hover:shadow-violet',
  };
  const classes = `${base} ${variants[variant]} ${className}`.trim();

  if (to) {
    return (
      <Link className={classes} to={to} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a className={classes} href={href} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}

export default Button;
