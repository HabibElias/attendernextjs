/** Plain GET form so the search lives in the URL and works without JavaScript. */
export function UserSearch({ q, role }: { q: string; role: string }) {
  return (
    <form
      method="get"
      className="mb-4 grid gap-2 sm:grid-cols-[1fr_160px_auto]"
    >
      <input
        name="q"
        defaultValue={q}
        aria-label="Search users"
        placeholder="Search name or email"
        maxLength={120}
        className="field-input"
      />
      <select
        name="role"
        defaultValue={role}
        aria-label="Role filter"
        className="field-input"
      >
        <option value="">All roles</option>
        <option value="student">Students</option>
        <option value="teacher">Teachers</option>
        <option value="admin">Admins</option>
      </select>
      <button type="submit" className="button button-primary min-h-[44px] px-4">
        Search
      </button>
    </form>
  );
}
