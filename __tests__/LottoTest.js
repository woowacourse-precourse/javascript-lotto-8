import Lotto from "../src/Lotto";

describe("로또 클래스 테스트", () => {
  test("로또 번호 6개를 받으면 로또 인스턴스를 생성한다.", () => {
    const lotto = new Lotto([1, 2, 3, 4, 5, 6]);
    expect(lotto).toBeInstanceOf(Lotto);
  });

  test("getNumbers 메서드는 로또 번호 배열을 반환한다.", () => {
    const numbers = [1, 2, 3, 4, 5, 6];
    const lotto = new Lotto(numbers);
    expect(lotto.getNumbers()).toEqual(numbers);
  });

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

  test("로또 번호가 1~45 범위를 벗어나면 예외가 발생한다.", () => {
    const cases = [
      [-1, 2, 3, 4, 5, 6],
      [46, 2, 3, 4, 5, 6],
    ];

    cases.forEach((numbers) => {
      expect(() => {
        new Lotto(numbers);
      }).toThrow("[ERROR]");
    });
  });
});
