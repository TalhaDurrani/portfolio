export default function Loading() {
  return (
    <main id="main-content" className="shell route-page" aria-busy="true">
      <p className="eyebrow">Talha Durrani / Studio</p>
      <h1>Opening the next chapter.</h1>
      <div className="loading-placeholder glass" />
      <p role="status">Loading content…</p>
    </main>
  );
}
