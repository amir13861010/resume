export function ResumeLoading() {
  return (
    <main className="folio-loading" aria-busy="true" aria-label="در حال بارگذاری پورتفولیو">
      <span className="folio-loading-mark" aria-hidden="true">AM<span>.</span></span>
      <span className="folio-loading-line" aria-hidden="true"><i /></span>
    </main>
  );
}
