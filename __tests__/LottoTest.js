import Lotto from "../src/Lotto";

describe("로또 클래스 테스트", () => {
  test("로또 번호의 개수가 6개가 넘어가면 예외가 발생한다.", () => {
    expect(() => {
      new Lotto([1, 2, 3, 4, 5, 6, 7]);
    }).toThrow("[ERROR] 로또 번호는 6개여야 합니다.");
  });

  // TODO: 테스트가 통과하도록 프로덕션 코드 구현
  test("로또 번호가 제대로 입력되었다.", () => {
    expect(() => {
      new Lotto([1, 2, 3, 4, 5, 6]);
    }).not.toThrow();
  });

  test("로또 번호에 중복된 숫자가 있으면 예외가 발생한다.", () => {
    expect(() => {
      new Lotto([1, 2, 3, 4, 5, 5]);
    }).toThrow("[ERROR] 로또 번호에 중복된 숫자가 있으면 안 됩니다.");
  });

  // TODO: 추가 기능 구현에 따른 테스트 코드 작성
  test("get() 메서드가 로또 번호 배열을 올바르게 반환한다.", () => {
    const numbers = [8, 21, 23, 41, 42, 43];
    const lotto = new Lotto(numbers);
    expect(lotto.get()).toEqual(numbers);
  });

  test("print() 메서드가 '[...]' 형식의 문자열을 올바르게 반환한다.", () => {
    const numbers = [1, 2, 3, 4, 5, 6];
    const lotto = new Lotto(numbers);
    expect(lotto.print()).toBe("[1, 2, 3, 4, 5, 6]");
  });
});
