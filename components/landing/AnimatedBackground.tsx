export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-background">
      <div
        className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full animate-float animate-pulse-glow"
        style={{
          background:
            "radial-gradient(circle, rgba(0,229,255,0.12) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute top-[30%] right-[-15%] w-[700px] h-[700px] rounded-full animate-float-delayed animate-pulse-glow"
        style={{
          background:
            "radial-gradient(circle, rgba(79,124,255,0.1) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-[-10%] left-[20%] w-[500px] h-[500px] rounded-full animate-float-slow"
        style={{
          background:
            "radial-gradient(circle, rgba(0,229,255,0.08) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
    </div>
  );
}
