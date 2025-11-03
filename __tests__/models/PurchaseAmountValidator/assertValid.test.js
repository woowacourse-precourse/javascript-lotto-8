import PurchaseAmountValidator from '../../../src/models/PurchaseAmountValidator';

describe('PurchaseAmountValidator 클래스 assertValid', () => {
  test.each([[1000], [2000], [5000], [10000]])(
    '구매금액이 %i원일 때 예외가 발생하지 않아야 한다.',
    (amount) => {
      expect(() => {
        PurchaseAmountValidator.assertValid(amount);
      }).not.toThrow();
    }
  );

  test('구매금액이 NaN이면 예외가 발생해야 한다.', () => {
    // given
    const amount = NaN;

    // when
    // then
    expect(() => {
      PurchaseAmountValidator.assertValid(amount);
    }).toThrow('[ERROR]');
  });

  test('구매금액이 1000보다 작은 숫자면 예외가 발생해야 한다.', () => {
    // given
    const amount = 900;

    // when
    // then
    expect(() => {
      PurchaseAmountValidator.assertValid(amount);
    }).toThrow('[ERROR]');
  });

  test('구매금액이 1000의 배수가 아니면 예외가 발생해야 한다.', () => {
    // given
    const amount = 1100;

    // when
    // then
    expect(() => {
      PurchaseAmountValidator.assertValid(amount);
    }).toThrow('[ERROR]');
  });
});
