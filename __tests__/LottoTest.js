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

  test("로또 번호가 6개 보다 적으면 예외가 발생한다.", () => {
    expect(() => new Lotto([1, 2, 3, 4, 5]).toThrow("[ERROR]"));
  });

  test("로또 번호가 1~45 범위를 벗어나면 예외가 발생한다.", () => {
    expect(() => new Lotto([0, 2, 3, 4, 5, 6])).toThrow("[ERROR]");
    expect(() => new Lotto([1, 2, 3, 4, 5, 100])).toThrow("[ERROR]");
  });

  test("유효한 로또 번호 6개라면 예외가 발생하지 않는다.", () => {
    expect(() => new Lotto([1, 2, 3, 4, 5, 6])).not.toThrow();
  });
});
