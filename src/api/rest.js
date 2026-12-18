// Cliente REST: usuarios y sus préstamos.
export async function fetchUsers() {
  const res = await fetch('/api/users');
  if (!res.ok) throw new Error(`Error REST ${res.status}`);
  return res.json();
}
