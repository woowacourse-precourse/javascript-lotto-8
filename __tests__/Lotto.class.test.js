import Lotto from "../src/Lotto.js";

describe("Lotto 클래스", () => {
  test("번호가 6개가 아니면 [ERROR]", () => {
    expect(() => new Lotto([1,2,3,4,5,6,7])).toThrow("[ERROR]");
  });

  test("중복 번호가 있으면 [ERROR]", () => {
    expect(() => new Lotto([1,2,3,4,5,5])).toThrow("[ERROR]");
  });

  test("정상 번호면 오름차순 정렬로 보관", () => {
    const l = new Lotto([6,5,4,3,2,1]);
    expect(l.getNumbers()).toEqual([1,2,3,4,5,6]);
  });
});