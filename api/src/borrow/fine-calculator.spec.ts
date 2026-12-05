import { calculateFine } from './fine-calculator';
describe('Fine', () => {
  it('R0 on time', () => expect(calculateFine(new Date('2026-12-10'), new Date('2026-12-10'))).toBe(0));
  it('R15 for 3 days late', () => expect(calculateFine(new Date('2026-12-10'), new Date('2026-12-13'))).toBe(15));
});