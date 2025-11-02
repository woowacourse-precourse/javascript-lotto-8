import Money from '../src/model/Money.js';
import { ERROR_MESSAGE, LOTTO } from '../src/constant/index.js';

describe('Money 클래스 테스트', () => {
  describe('기능 테스트', () => {
    test('구입 금액이 유효하면 Money 객체를 생성할 수 있다.', () => {
      const money = Money.of(LOTTO.PRICE * 5);
      expect(money).toBeInstanceOf(Money);
    });

    test('문자열 형태의 금액도 정상적으로 생성할 수 있다.', () => {
      const money = Money.of(String(LOTTO.PRICE * 2));
      expect(money.countOf()).toBe(2);
    });

    test('구입 가능한 로또 개수를 계산할 수 있다.', () => {
      const money = Money.of(LOTTO.PRICE * 8);
      expect(money.countOf()).toBe(8);
    });
  });

  describe('예외 테스트', () => {
    test('금액이 0이거나 음수면 예외가 발생한다.', () => {
      const msg = ERROR_MESSAGE.INVALID_NUMBER_TYPE;

      expect(() => Money.of('0')).toThrow(msg);
      expect(() => Money.of(-1000)).toThrow(msg);
    });

    test('금액이 정수가 아니면 예외가 발생한다.', () => {
      const msg = ERROR_MESSAGE.INVALID_NUMBER_TYPE;

      expect(() => Money.of(1000.5)).toThrow(msg);
      expect(() => Money.of('500.3')).toThrow(msg);
    });

    test('로또 가격(1000원)으로 나누어 떨어지지 않으면 예외가 발생한다.', () => {
      const msg = ERROR_MESSAGE.NOT_DIVISIBLE_PRICE;

      expect(() => Money.of(2500)).toThrow(msg);
      expect(() => Money.of(999)).toThrow(msg);
    });
  });
});
