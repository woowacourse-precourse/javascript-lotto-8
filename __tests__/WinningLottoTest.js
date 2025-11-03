import WinningLotto from '../src/models/WinningLotto.js';

describe('WinningLotto 클래스 테스트', () => {
  describe('WinningLotto 생성 및 데이터 관리', () => {
    test('유효한 당첨 번호와 보너스 번호로 WinningLotto를 생성한다.', () => {
      const winningLotto = new WinningLotto('1,2,3,4,5,6', 7);

      expect(winningLotto.winningLotto).toEqual([1, 2, 3, 4, 5, 6]);
      expect(winningLotto.bonusNumber).toBe(7);
    });

    test('당첨 번호는 배열로 반환된다.', () => {
      const winningLotto = new WinningLotto('10,20,30,40,41,45', 1);

      expect(Array.isArray(winningLotto.winningLotto)).toBe(true);
      expect(winningLotto.winningLotto).toHaveLength(6);
    });
  });

  describe('당첨 번호 형식 검증', () => {
    test('쉼표가 없으면 예외가 발생한다.', () => {
      expect(() => {
        new WinningLotto('123456', 7);
      }).toThrow('[ERROR]');
    });
  });

  describe('당첨 번호 개수 검증', () => {
    test('당첨 번호가 6개가 아니면 예외가 발생한다. (5개)', () => {
      expect(() => {
        new WinningLotto('1,2,3,4,5', 7);
      }).toThrow('[ERROR]');
    });

    test('당첨 번호가 6개가 아니면 예외가 발생한다. (7개)', () => {
      expect(() => {
        new WinningLotto('1,2,3,4,5,6,7', 8);
      }).toThrow('[ERROR]');
    });
  });

  describe('당첨 번호 타입 검증', () => {
    test('당첨 번호에 문자가 포함되면 예외가 발생한다.', () => {
      expect(() => {
        new WinningLotto('1,2,3,4,5,a', 7);
      }).toThrow('[ERROR]');
    });
  });

  describe('당첨 번호 중복 검증', () => {
    test('당첨 번호에 중복이 있으면 예외가 발생한다.', () => {
      expect(() => {
        new WinningLotto('1,2,3,4,5,5', 7);
      }).toThrow('[ERROR]');
    });
  });

  describe('당첨 번호 범위 검증', () => {
    test('당첨 번호가 1보다 작으면 예외가 발생한다.', () => {
      expect(() => {
        new WinningLotto('0,2,3,4,5,6', 7);
      }).toThrow('[ERROR]');
    });

    test('당첨 번호가 45보다 크면 예외가 발생한다.', () => {
      expect(() => {
        new WinningLotto('1,2,3,4,5,46', 7);
      }).toThrow('[ERROR]');
    });

    test('당첨 번호가 음수이면 예외가 발생한다.', () => {
      expect(() => {
        new WinningLotto('-1,2,3,4,5,6', 7);
      }).toThrow('[ERROR]');
    });
  });

  describe('보너스 번호 타입 검증', () => {
    test('보너스 번호가 숫자가 아니면 예외가 발생한다.', () => {
      expect(() => {
        new WinningLotto('1,2,3,4,5,6', '7');
      }).toThrow('[ERROR]');
    });

    test('보너스 번호가 NaN이면 예외가 발생한다.', () => {
      expect(() => {
        new WinningLotto('1,2,3,4,5,6', NaN);
      }).toThrow('[ERROR]');
    });
  });

  describe('보너스 번호 범위 검증', () => {
    test('보너스 번호가 1보다 작으면 예외가 발생한다.', () => {
      expect(() => {
        new WinningLotto('1,2,3,4,5,6', 0);
      }).toThrow('[ERROR]');
    });

    test('보너스 번호가 45보다 크면 예외가 발생한다.', () => {
      expect(() => {
        new WinningLotto('1,2,3,4,5,6', 46);
      }).toThrow('[ERROR]');
    });

    test('보너스 번호가 음수이면 예외가 발생한다.', () => {
      expect(() => {
        new WinningLotto('1,2,3,4,5,6', -1);
      }).toThrow('[ERROR]');
    });
  });

  describe('보너스 번호 중복 검증', () => {
    test('보너스 번호가 당첨 번호와 중복되면 예외가 발생한다.', () => {
      expect(() => {
        new WinningLotto('1,2,3,4,5,6', 6);
      }).toThrow('[ERROR]');
    });
  });

  describe('정상적인 WinningLotto 생성', () => {
    test('유효한 당첨 번호와 보너스 번호로 생성한다.', () => {
      const winningLotto = new WinningLotto('1,2,3,4,5,6', 7);

      expect(winningLotto.winningLotto).toEqual([1, 2, 3, 4, 5, 6]);
      expect(winningLotto.bonusNumber).toBe(7);
    });
  });
});

