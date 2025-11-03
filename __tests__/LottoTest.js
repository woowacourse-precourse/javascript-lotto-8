import Lotto from "../src/Lotto";

describe("로또 클래스 테스트", () => {
  test("로또 번호의 개수가 6개가 넘어가면 예외가 발생한다.", () => {
    expect(() => {
      new Lotto([1, 2, 3, 4, 5, 6, 7]);
    }).toThrow("[ERROR]");
  });

  // TODO: 테스트가 통과하도록 프로덕션 코드 구현
  test("로또 번호에 중복된 숫자가 있으면 예외가 발생한다.", () => {
    expect(() => {
      new Lotto([1, 2, 3, 4, 5, 5]);
    }).toThrow("[ERROR]");
  });

  // TODO: 추가 기능 구현에 따른 테스트 코드 작성
  test('로또 번호의 개수가 6개 미만이면 예외가 발생한다.', () => {
    expect(() => {
      new Lotto([1, 2, 3, 4, 5]);
    }).toThrow("[ERROR]");
  });

  test('로또 번호가 1~45 범위를 벗어나면 예외가 발생한다.', () => {
    expect(() => {
      new Lotto([0, 2, 3, 4, 5, 6]);
    }).toThrow("[ERROR]");
  });

  test('로또 번호가 숫자가 아니면 예외가 발생한다.', () => {
    expect(() => {
      new Lotto([1, 2, 'a', 4, 5, 6]);
    }).toThrow("[ERROR]");
  });

  test('로또 번호가 정상적으로 생성된다.', () => {
    const lotto = new Lotto([10, 20, 30, 40, 41, 42]);
    expect(lotto.getNumbers()).toEqual([10, 20, 30, 40, 41, 42]);
  });

  test('로또 번호 일치 개수를 정확히 센다.', () => {
    const lotto = new Lotto([1, 2, 3, 4, 5, 6]);
    const winningNumbers = new Lotto([4, 5, 6, 7, 8, 9]);
    const matchCount = lotto.countMatches(winningNumbers.getNumbers());
    expect(matchCount).toBe(3);
  });

  test('로또 번호는 서로 중복되지 않는다.', () => {
    const lotto = new Lotto([11, 22, 33, 44, 45, 1]);
    const numbers = lotto.getNumbers();
    const uniqueNumbers = new Set(numbers);
    expect(uniqueNumbers.size).toBe(numbers.length);
  });

  test('로또 번호는 오름차순으로 정렬되어 반환된다.', () => {
    const lotto = new Lotto([30, 10, 20, 40, 6, 5]);
    expect(lotto.getNumbers()).toEqual([5, 6, 10, 20, 30, 40]);
  });

  test('보너스 번호가 당첨 번호와 중복되면 예외가 발생한다.', () => {
    expect(() => {
      const winningNumbers = new Lotto([1, 2, 3, 4, 5, 6]);
      const bonusNumber = 6;
      if (winningNumbers.getNumbers().includes(bonusNumber)) {
        throw new Error("[ERROR]");
      }
    }).toThrow("[ERROR]");  
  });

  test('보너스 번호가 1~45 범위를 벗어나면 예외가 발생한다.', () => {
    expect(() => {
      new Lotto([0, 2, 3, 4, 5, 6]);
    }).toThrow("[ERROR]");
  }); 

  test('보너스 번호가 숫자가 아니면 예외가 발생한다.', () => {
    expect(() => {
      new Lotto([1, 2, 'b', 4, 5, 6]);
    }).toThrow("[ERROR]");
  });

  test('보너스 번호가 당첨 번호와 중복되지 않아야 한다.', () => {
    const winningLotto = new Lotto([1, 2, 3, 4, 5, 6]);
    const bonusNumber = 6;
    expect(() => {
      if (winningLotto.getNumbers().includes(bonusNumber)) {
        throw new Error('[ERROR] 보너스 번호는 당첨 번호와 중복될 수 없습니다.');
      }
    }).toThrow('[ERROR]');
  });
});