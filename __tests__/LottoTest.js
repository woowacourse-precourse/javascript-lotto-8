import App from "../src/App";
import Lotto from "../src/Lotto";
import { MissionUtils } from "@woowacourse/mission-utils";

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

  // TODO: 추가 기능 구현에 따른 테스트 코드 작성

  test("로또 번호 생성 개수 확인", () => {
    const issuedLottos = Lotto.createLottoNumber(3);
    expect(issuedLottos.length).toBe(3);
    issuedLottos.forEach((lotto) => expect(lotto.length).toBe(6));
  });

  test("당첨 번호 중복 또는 개수 오류 시 예외 발생", () => {
    expect(() => new Lotto([1, 2, 3, 4, 5])).toThrow("[ERROR]");
    expect(() => new Lotto([1, 2, 3, 4, 5, 5])).toThrow("[ERROR]");
  });

  test("올바른 등수 반환 확인", () => {
    const lotto = new Lotto([1, 2, 3, 4, 5, 6]);
    const issued = [
      [1, 2, 3, 7, 8, 9], 
      [1, 2, 3, 4, 5, 7], 
      [1, 2, 3, 4, 5, 6], 
    ];
    const result = lotto.checkLottoResult(issued, 7);
    expect(result).toEqual([3, "bonus", 6]);
  });

});
