import { formatDate, initials, loanStatus } from '../src/utils.js';

test('initials toma las dos primeras iniciales', () => expect(initials('camila rojas soto')).toBe('CR'));
test('formatDate maneja fechas nulas', () => expect(formatDate(null)).toBe('—'));
test('formatDate formatea', () => expect(formatDate('2026-11-05')).toMatch(/2026/));
describe('loanStatus', () => {
  const today = new Date('2026-12-18T00:00:00');
  it('devuelto', () => expect(loanStatus({ returnDate: '2026-11-01', dueDate: '2026-11-20' }, today)).toBe('devuelto'));
  it('vencido', () => expect(loanStatus({ returnDate: null, dueDate: '2026-11-20' }, today)).toBe('vencido'));
  it('vigente', () => expect(loanStatus({ returnDate: null, dueDate: '2027-01-20' }, today)).toBe('vigente'));
});
