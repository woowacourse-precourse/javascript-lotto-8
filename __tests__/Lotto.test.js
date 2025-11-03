import Lotto from "../src/Lotto.js";

describe("Lotto", () => {
  test("번호 6개 초과", () => {
    expect(() => new Lotto([1, 2, 3, 4, 5, 6, 7])).toThrow("[ERROR]");
    expect(() => new Lotto([1, 2, 3, 4, 5])).toThrow("[ERROR]");
  });

  test("범위 벗어남(1 ~ 45)", () => {
    expect(() => new Lotto([0, 2, 3, 4, 5, 6])).toThrow("[ERROR]");
    expect(() => new Lotto([1, 2, 3, 4, 5, 46])).toThrow("[ERROR]");
    expect(() => new Lotto([1, 2, 3, 4, 5, 5.5])).toThrow("[ERROR]");
  });

  test("중복 예외처리", () => {
    expect(() => new Lotto([1, 2, 3, 4, 5, 5])).toThrow("[ERROR]");
  });

  test("정렬 여부", () => {
    const lotto = new Lotto([6, 1, 2, 3, 4, 5]);
    expect(lotto.getNumbers()).toEqual([1, 2, 3, 4, 5, 6]);
  });
});
