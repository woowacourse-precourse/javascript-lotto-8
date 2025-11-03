import issueLottos from './issueLottos.js';
import ERROR_MESSAGES from '../constants/errorMessages.js';

describe('issueLottos', () => {
  test('구입 금액에 따라 올바른 개수의 로또를 발행한다', () => {
    const purchaseAmount = 5000;

    const lottos = issueLottos(purchaseAmount);

    expect(lottos.length).toBe(5);
  });

  test('발행된 각 로또는 6개의 번호를 가진다', () => {
    const purchaseAmount = 3000;

    const lottos = issueLottos(purchaseAmount);

    lottos.forEach((lotto) => {
      expect(lotto.getNumbers().length).toBe(6);
    });
  });

  test('발행된 각 로또의 번호는 정렬되어 있다', () => {
    const purchaseAmount = 3000;
    const lottos = issueLottos(purchaseAmount);

    lottos.forEach((lotto) => {
      const numbers = lotto.getNumbers();
      const sortedNumbers = [...numbers].sort((a, b) => a - b);
      expect(numbers).toEqual(sortedNumbers);
    });
  });

  test('구입 금액이 1000원 미만이면 예외가 발생한다', () => {
    const purchaseAmount = 500;

    expect(() => issueLottos(purchaseAmount)).toThrow(ERROR_MESSAGES.PURCHASE_AMOUNT_TOO_SMALL);
  });

  test('구입 금액이 1000원 단위가 아니면 예외가 발생한다', () => {
    const purchaseAmount = 1500;

    expect(() => issueLottos(purchaseAmount)).toThrow(ERROR_MESSAGES.PURCHASE_AMOUNT_NOT_DIVISIBLE);
  });
});
