function SectionShell({ children, className = '', id }) {
  return (
    <section className={`mx-auto max-w-7xl px-6 py-16 sm:py-20 ${className}`} id={id}>
      {children}
    </section>
  );
}

export default SectionShell;
