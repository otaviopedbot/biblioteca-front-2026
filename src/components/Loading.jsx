export function Loading({ fullPage = false, label = 'Carregando...' }) {
  if (fullPage) {
    return (
      <div className="loading-fullpage">
        <div className="spinner" aria-hidden="true" />
        <p>{label}</p>
      </div>
    );
  }

  return (
    <div className="loading-inline">
      <div className="spinner spinner-sm" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
