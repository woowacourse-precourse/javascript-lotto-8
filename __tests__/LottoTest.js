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

  test("로또 번호의 개수가 6개보다 적으면 예외가 발생한다.", () => {
    expect(() => {
      new Lotto([1, 2, 3, 4, 5]);
    }).toThrow("[ERROR]");
  });

  test("정상적인 로또 번호를 생성할 수 있다.", () => {
    const lotto = new Lotto([1, 2, 3, 4, 5, 6]);
    expect(lotto.getNumbers()).toEqual([1, 2, 3, 4, 5, 6]);
  });

  test("6개 모두 일치하면 6을 반환한다.", () => {
    const lotto = new Lotto([1, 2, 3, 4, 5, 6]);
    const matchCount = lotto.getMatchCount([1, 2, 3, 4, 5, 6], 7);
    expect(matchCount).toBe(6);
  });

  test("5개가 일치하고 보너스가 일치하면 '5+bonus'를 반환한다.", () => {
    const lotto = new Lotto([1, 2, 3, 4, 5, 6]);
    const matchCount = lotto.getMatchCount([1, 2, 3, 4, 5, 7], 6);
    expect(matchCount).toBe("5+bonus");
  });

  test("5개가 일치하고 보너스가 일치하지 않으면 5를 반환한다.", () => {
    const lotto = new Lotto([1, 2, 3, 4, 5, 6]);
    const matchCount = lotto.getMatchCount([1, 2, 3, 4, 5, 7], 8);
    expect(matchCount).toBe(5);
  });

  test("3개가 일치하면 3을 반환한다.", () => {
    const lotto = new Lotto([1, 2, 3, 4, 5, 6]);
    const matchCount = lotto.getMatchCount([1, 2, 3, 7, 8, 9], 10);
    expect(matchCount).toBe(3);
  });

  test("일치하는 번호가 없으면 0을 반환한다.", () => {
    const lotto = new Lotto([1, 2, 3, 4, 5, 6]);
    const matchCount = lotto.getMatchCount([7, 8, 9, 10, 11, 12], 13);
    expect(matchCount).toBe(0);
  });
});
