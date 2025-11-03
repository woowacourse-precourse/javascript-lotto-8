import LottoJudge from "../src/service/LottoJudge";

describe("로또 판단하는 클래스 테스트", () => {
  test("보너스 번호가 당첨 번호에 포함되어 있으면 에러를 던진다.", () => {
    expect(() => new LottoJudge([1, 2, 3, 4, 5, 6], 6)).toThrow("[ERROR]");
  });
});
