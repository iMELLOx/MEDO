function MetricCard({ label, value, tone = 'cyan' }) {
  const toneClass = {
    cyan: 'text-cyan',
    violet: 'text-violet',
    mint: 'text-mint',
  }[tone];

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan/30">
      <div className={`font-display text-3xl font-bold ${toneClass}`}>{value}</div>
      <p className="mt-2 text-sm uppercase tracking-[0.22em] text-textSoft">{label}</p>
    </div>
  );
}

export default MetricCard;
