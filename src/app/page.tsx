export default function Home() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(88,28,235,0.15),_transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(6,182,212,0.1),_transparent_50%)]" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(6,182,212,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow ring */}
      <div className="absolute h-[500px] w-[500px] rounded-full border border-cyan-500/20 shadow-[0_0_80px_rgba(6,182,212,0.15)]" />
      <div className="absolute h-[300px] w-[300px] rounded-full border border-purple-500/20 shadow-[0_0_60px_rgba(139,92,246,0.1)] animate-pulse" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-6 text-center">
        <p className="font-mono text-sm tracking-[0.3em] uppercase text-cyan-400/80">
          // system.initialized
        </p>
        <h1 className="text-7xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 sm:text-8xl">
          hello friend
        </h1>
        <p className="max-w-md font-mono text-lg text-zinc-500">
          welcome to the future — we&apos;ve been expecting you.
        </p>
        <div className="mt-4 h-px w-40 bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
      </div>
    </div>
  );
}
