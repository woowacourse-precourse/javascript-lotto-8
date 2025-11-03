import LottoIssuer from '../src/entity/LottoIssuer.js';

describe('LottoIssuer 테스트', () => {
  test.each([
    [1000, 1],
    [2000, 2],
    [5000, 5],
    [10000, 10],
    [14000, 14],
  ])('1000원 당 1개의 로또를 발행한다', (amount, expectedCount) => {
    const lottos = LottoIssuer.issue(amount);
    expect(lottos).toHaveLength(expectedCount);
  });

  test('발행된 모든 로또는 6개의 번호를 가진다', () => {
    const lottos = LottoIssuer.issue(5000);

    lottos.forEach((lotto) => {
      expect(lotto.getNumbers()).toHaveLength(6);
    });
  });

  test('발행된 모든 로또는 1~45 범위의 번호를 가진다', () => {
    const lottos = LottoIssuer.issue(5000);

    lottos.forEach((lotto) => {
      const numbers = lotto.getNumbers();
      numbers.forEach((num) => {
        expect(num).toBeGreaterThanOrEqual(1);
        expect(num).toBeLessThanOrEqual(45);
      });
    });
  });

  test('발행된 모든 로또는 중복되지 않은 번호를 가진다', () => {
    const lottos = LottoIssuer.issue(5000);

    lottos.forEach((lotto) => {
      const numbers = lotto.getNumbers();
      const uniqueNumbers = new Set(numbers);
      expect(uniqueNumbers.size).toBe(6);
    });
  });

  test('발행된 모든 로또는 오름차순으로 정렬된다', () => {
    const lottos = LottoIssuer.issue(5000);

    lottos.forEach((lotto) => {
      const numbers = lotto.getNumbers();
      const sorted = [...numbers].sort((a, b) => a - b);
      expect(numbers).toEqual(sorted);
    });
  });
});
