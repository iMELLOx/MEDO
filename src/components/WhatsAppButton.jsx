function WhatsAppButton() {
  return (
    <a
      aria-label="WhatsApp support"
      className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-[#25D366] text-lg font-bold text-slate-950 shadow-[0_12px_40px_rgba(37,211,102,0.35)] transition duration-300 hover:-translate-y-1"
      href="https://wa.me/201000000000"
      rel="noreferrer"
      target="_blank"
    >
      WA
    </a>
  );
}

export default WhatsAppButton;
