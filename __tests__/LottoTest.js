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
  test("로또 번호가 6개 미만이면 예외가 발생한다.", () => {
    expect(() => {
      new Lotto([1, 2, 3, 4, 5]);
    }).toThrow("[ERROR]");
  });

  test("로또 번호가 1~45 범위를 벗어나면 예외가 발생한다.", () => {
    expect(() => {
      new Lotto([0, 2, 3, 4, 5, 6]); // 0은 범위 밖
    }).toThrow("[ERROR]");

    expect(() => {
      new Lotto([1, 2, 3, 4, 5, 46]); // 46은 범위 밖
    }).toThrow("[ERROR]");
  });

  test("getSortedNumbers()는 번호를 오름차순으로 정렬해 반환한다.", () => {
    const lotto = new Lotto([45, 1, 23, 7, 12, 30]);
    expect(lotto.getSortedNumbers()).toEqual([1, 7, 12, 23, 30, 45]);
  });

  test("getSortedNumbers()는 원본 배열을 변경하지 않는다.", () => {
    const numbers = [45, 1, 23, 7, 12, 30];
    const lotto = new Lotto(numbers);
    const sorted = lotto.getSortedNumbers();

    expect(numbers).toEqual([45, 1, 23, 7, 12, 30]); // 원본 유지
    expect(sorted).toEqual([1, 7, 12, 23, 30, 45]); // 정렬된 배열 반환
  });
});

describe("Lotto.calculateRank()", () => {
  const winningNumbers = [1, 2, 3, 4, 5, 6];
  const bonusNumber = 7;

  test("1등: 6개 일치", () => {
    const lotto = new Lotto([1, 2, 3, 4, 5, 6]);
    expect(lotto.calculateRank(winningNumbers, bonusNumber)).toBe(1);
  });

  test("2등: 5개 + 보너스 일치", () => {
    const lotto = new Lotto([1, 2, 3, 4, 5, 7]);
    expect(lotto.calculateRank(winningNumbers, bonusNumber)).toBe(2);
  });

  test("3등: 5개 일치, 보너스 불일치", () => {
    const lotto = new Lotto([1, 2, 3, 4, 5, 8]);
    expect(lotto.calculateRank(winningNumbers, bonusNumber)).toBe(3);
  });

  test("4등: 4개 일치", () => {
    const lotto = new Lotto([1, 2, 3, 4, 10, 11]);
    expect(lotto.calculateRank(winningNumbers, bonusNumber)).toBe(4);
  });

  test("5등: 3개 일치", () => {
    const lotto = new Lotto([1, 2, 3, 10, 11, 12]);
    expect(lotto.calculateRank(winningNumbers, bonusNumber)).toBe(5);
  });

  test("꽝: 2개 이하 일치", () => {
    const lotto = new Lotto([1, 2, 10, 11, 12, 13]);
    expect(lotto.calculateRank(winningNumbers, bonusNumber)).toBe(0);
  });
});
