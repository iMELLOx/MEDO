function GlassCard({ children, className = '' }) {
  return (
    <div
      className={`light-leak surface-panel overflow-hidden p-6 shadow-[0_20px_80px_rgba(0,0,0,0.35)] ${className}`}
    >
      {children}
    </div>
  );
}

export default GlassCard;
