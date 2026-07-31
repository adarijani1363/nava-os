export function Footer() {
  return (
    <footer className="relative px-6 py-12 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-foreground/30 tracking-wide">
          &copy; NAVA
        </p>
        <p className="text-xs text-foreground/20 tracking-widest uppercase">
          Financial Intelligence Platform
        </p>
      </div>
    </footer>
  );
}
