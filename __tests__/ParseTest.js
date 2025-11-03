import InputView from "../src/view/InputView.js";

describe("parseCommaNumbers", () => {
  test("6개 정수 파싱", () => {
    expect(InputView.parseCommaNumbers("1,2,3,4,5,6")).toEqual([
      1, 2, 3, 4, 5, 6,
    ]);
    expect(InputView.parseCommaNumbers("1, 2, 3, 4, 5, 6")).toEqual([
      1, 2, 3, 4, 5, 6,
    ]);
  });
  test("잘못된 입력 null", () => {
    expect(InputView.parseCommaNumbers("1,2,3,4,5")).toBeNull();
    expect(InputView.parseCommaNumbers("1,2,3,4,5,a")).toBeNull();
  });
});
