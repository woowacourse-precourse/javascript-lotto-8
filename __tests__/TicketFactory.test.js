import TicketFactory from '../src/model/TicketFactory.js';
import { LOTTO } from '../src/model/constants.js';

describe('TicketFactory', () => {
  it('번호 6개, 오름차순, 중복X, 1~45', () => {
    const tickets = TicketFactory.generate(10);
    tickets.forEach(nums => {
      expect(nums.length).toBe(LOTTO.COUNT);
      expect([...nums].sort((a, b) => a - b)).toEqual(nums);
      expect(new Set(nums).size).toBe(LOTTO.COUNT);
      nums.forEach(n => {
        expect(n).toBeGreaterThanOrEqual(LOTTO.MIN);
        expect(n).toBeLessThanOrEqual(LOTTO.MAX);
      });
    });
  });
});
