export const formatDate = (iso) =>
  iso ? new Date(iso + 'T00:00:00').toLocaleDateString('es-CL', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';

export const initials = (name) => name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();

// Estado de un préstamo: devuelto, vencido o vigente.
export function loanStatus(loan, today = new Date()) {
  if (loan.returnDate) return 'devuelto';
  return new Date(loan.dueDate + 'T00:00:00') < today ? 'vencido' : 'vigente';
}
