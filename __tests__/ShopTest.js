import Lotto from '../src/models/Lotto.js';
import Shop from '../src/models/Shop.js';

describe('Shop 클래스 테스트', () => {
  describe('Shop 생성 및 데이터 관리', () => {
    test('유효한 구입 금액과 티켓으로 Shop을 생성한다.', () => {
      const tickets = [
        new Lotto([1, 2, 3, 4, 5, 6]),
        new Lotto([7, 8, 9, 10, 11, 12]),
      ];
      const shop = new Shop(2000, tickets);

      expect(shop.purchaseAmount).toBe(2000);
      expect(shop.tickets).toEqual(tickets);
      expect(shop.ticketsCount).toBe(2);
    });
  });

  describe('구입 금액 유효성 검증 - 숫자 타입', () => {
    test('구입 금액이 숫자가 아니면 예외가 발생한다.', () => {
      expect(() => {
        new Shop('1000', []);
      }).toThrow('[ERROR]');
    });

    test('구입 금액이 NaN이면 예외가 발생한다.', () => {
      expect(() => {
        new Shop(NaN, []);
      }).toThrow('[ERROR]');
    });
  });

  describe('구입 금액 유효성 검증 - 양수', () => {
    test('구입 금액이 0이면 예외가 발생한다.', () => {
      expect(() => {
        new Shop(0, []);
      }).toThrow('[ERROR]');
    });

    test('구입 금액이 음수이면 예외가 발생한다.', () => {
      expect(() => {
        new Shop(-1000, []);
      }).toThrow('[ERROR]');
    });
  });

  describe('구입 금액 유효성 검증 - 1000원 단위', () => {
    test('구입 금액이 1000원 단위가 아니면 예외가 발생한다.', () => {
      expect(() => {
        new Shop(1500, []);
      }).toThrow('[ERROR]');
    });
  });

  describe('정상적인 Shop 생성', () => {
    test('8000원으로 Shop을 생성한다.', () => {
      const tickets = Array.from(
        { length: 8 },
        (_, i) => new Lotto([1, 2, 3, 4, 5, 6 + i]),
      );
      const shop = new Shop(8000, tickets);

      expect(shop.purchaseAmount).toBe(8000);
      expect(shop.ticketsCount).toBe(8);
    });
  });
});
