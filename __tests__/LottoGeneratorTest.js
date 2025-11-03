import LottoGenerator from "../src/LottoGenerator.js";

describe("로또 번호 생성기 테스트", () => {
  let gen;

  beforeEach(() => {
    gen = new LottoGenerator();
  });

  test("count만큼 로또를 생성한다.", () => {
    const result = gen.generateLotto(3);
    expect(result).toHaveLength(3);
    result.forEach((lotto) => {
      expect(lotto.numbers).toHaveLength(6);
    });
  });
});
