export function ResumeLoading() {
  return (
    <main
      className="min-h-[100dvh] page-bg flex flex-col items-center justify-center p-6 relative overflow-x-clip"
      aria-busy="true"
      aria-label="در حال بارگذاری رزومه"
    >
      <div className="orb orb-1 w-[500px] h-[500px] -top-32 -right-32" aria-hidden="true" />
      <div className="orb orb-2 w-[400px] h-[400px] bottom-0 -left-24" aria-hidden="true" />
      <div className="stars-bg absolute inset-0 pointer-events-none" aria-hidden="true" />

      <div className="liquid-glass-strong rounded-2xl px-8 py-10 flex flex-col items-center gap-5 relative z-10 loading-enter">
        <div className="loading-ring" aria-hidden="true">
          <div className="loading-ring-inner" />
        </div>
        <p className="theme-text-muted text-sm font-medium">
          در حال بارگذاری
          <span className="loading-dots" aria-hidden="true">
            <span>.</span>
            <span>.</span>
            <span>.</span>
          </span>
        </p>
      </div>
    </main>
  );
}
