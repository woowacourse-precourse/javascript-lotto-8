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

  test("오름차순 보관", () => {
    const l = new Lotto([6, 1, 5, 2, 4, 3]);
    expect(l.getNumbers()).toEqual([1, 2, 3, 4, 5, 6]);
  });

  test("범위 밖/정수 아님 에러", () => {
    expect(() => new Lotto([0, 2, 3, 4, 5, 6])).toThrow("[ERROR]");
    expect(() => new Lotto([1, 2, 3, 4, 5, 46])).toThrow("[ERROR]");
    expect(() => new Lotto([1, 2, 3, 4, 5, 1.5])).toThrow("[ERROR]");
  });
});
