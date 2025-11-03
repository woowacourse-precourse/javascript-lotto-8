import Lotto from "../src/Lotto";

describe("로또 클래스 테스트", () => {
  test("로또 번호의 개수가 6개가 넘어가면 예외가 발생한다.", () => {
    expect(() => {
      new Lotto([1, 2, 3, 4, 5, 6, 7]);
    }).toThrow("[ERROR]");
  });

  test("로또 번호에 중복된 숫자가 있으면 예외가 발생한다.", () => {
    expect(() => {
      new Lotto([1, 2, 3, 4, 5, 5]);
    }).toThrow("[ERROR]");
  });

  test("로또 번호가 6개 미만이면 예외가 발생한다.", () => {
    expect(() => {
      new Lotto([1, 2, 3, 4, 5]);
    }).toThrow("[ERROR]");
  });

  test("로또 번호가 비어있으면 예외가 발생한다.", () => {
    expect(() => {
      new Lotto([]);
    }).toThrow("[ERROR]");
  });

  test("당첨 번호와 일치하는 개수를 정확히 계산한다.", () => {
    const lotto = new Lotto([1, 2, 3, 4, 5, 6]);
    const winningNumbers = [1, 2, 3, 7, 8, 9];

    expect(lotto.countMatches(winningNumbers)).toBe(3);
  });

  test("당첨 번호와 하나도 일치하지 않으면 0을 반환한다.", () => {
    const lotto = new Lotto([1, 2, 3, 4, 5, 6]);
    const winningNumbers = [10, 11, 12, 13, 14, 15];

    expect(lotto.countMatches(winningNumbers)).toBe(0);
  });

  test("당첨 번호와 모두 일치하면 6을 반환한다.", () => {
    const lotto = new Lotto([1, 2, 3, 4, 5, 6]);
    const winningNumbers = [1, 2, 3, 4, 5, 6];

    expect(lotto.countMatches(winningNumbers)).toBe(6);
  });

  test("보너스 번호가 로또 번호에 포함되어 있으면 true를 반환한다.", () => {
    const lotto = new Lotto([1, 2, 3, 4, 5, 6]);

    expect(lotto.hasBonus(3)).toBe(true);
  });

  test("보너스 번호가 로또 번호에 포함되어 있지 않으면 false를 반환한다.", () => {
    const lotto = new Lotto([1, 2, 3, 4, 5, 6]);

    expect(lotto.hasBonus(10)).toBe(false);
  });
});
