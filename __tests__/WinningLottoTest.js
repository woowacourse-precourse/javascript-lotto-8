import WinningLotto from "../src/model/WinningLotto";

describe("WinningLotto 클래스 테스트", () => {
  test("당첨 번호가 정확히 6개일 때만 당첨 번호를 입력할 수 있다.", () => {
    expect(() => {
      new WinningLotto([1, 2, 3, 4, 5], 7);
    }).toThrow("[ERROR]");
    expect(() => {
      new WinningLotto([1, 2, 3, 4, 5, 6, 7], 8);
    }).toThrow("[ERROR]");
  });

  test("당첨 번호는 1부터 45 사이의 정수만 가능하다.", () => {
    expect(() => {
      new WinningLotto([0, 2, 3, 4, 5, 6], 7);
    }).toThrow("[ERROR]");
    expect(() => {
      new WinningLotto([1, 2, 3, 4, 5, 46], 7);
    }).toThrow("[ERROR]");
    expect(() => {
      new WinningLotto([1, 2, 3, 4, 5, 22.5], 7);
    }).toThrow("[ERROR]");
  });

  test("보너스 번호는 당첨 번호와 중복될 수 없다.", () => {
    expect(() => {
      new WinningLotto([1, 2, 3, 4, 5, 6], 6);
    }).toThrow("[ERROR]");
  });
});