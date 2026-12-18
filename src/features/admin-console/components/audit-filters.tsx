export function AuditFilters({
  category,
  outcome,
  actor,
}: {
  category?: string;
  outcome?: string;
  actor?: string;
}) {
  return (
    <form
      method="get"
      className="mb-4 grid gap-2 sm:grid-cols-[150px_150px_1fr_auto]"
    >
      <select
        name="category"
        defaultValue={category ?? ''}
        aria-label="Category"
        className="field-input"
      >
        <option value="">All categories</option>
        {['auth', 'authz', 'data', 'admin', 'system'].map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <select
        name="outcome"
        defaultValue={outcome ?? ''}
        aria-label="Outcome"
        className="field-input"
      >
        <option value="">All outcomes</option>
        {['success', 'failure', 'denied'].map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <input
        name="actor"
        defaultValue={actor ?? ''}
        aria-label="Actor email"
        placeholder="Actor email"
        maxLength={160}
        className="field-input"
      />
      <button type="submit" className="button button-primary min-h-[44px] px-4">
        Filter
      </button>
    </form>
  );
}
