export function BackgroundFX() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Base grid */}
      <div
        className="absolute inset-0 opacity-[0.04] dark:opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(139,92,246,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(59,130,246,0.5) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />
      {/* Glowing orbs */}
      <div className="absolute -top-40 -left-32 h-[30rem] w-[30rem] rounded-full bg-violet-600/20 dark:bg-violet-600/25 blur-[120px] animate-pulse-glow" />
      <div
        className="absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full bg-blue-600/15 dark:bg-blue-600/20 blur-[120px] animate-pulse-glow"
        style={{ animationDelay: '1.5s' }}
      />
      <div
        className="absolute -bottom-32 left-1/3 h-[26rem] w-[26rem] rounded-full bg-cyan-500/15 dark:bg-cyan-500/20 blur-[120px] animate-pulse-glow"
        style={{ animationDelay: '3s' }}
      />
    </div>
  );
}
