import LottoCreator from "../src/LottoCreator.js";

describe("LottoCreator 테스트", () => {
  let lottoCreator;

  beforeEach(() => {
    lottoCreator = new LottoCreator();
    jest.clearAllMocks();
  });

  test("LottoCreator가 중복되지 않는 1 ~ 45 사이의 6개의 수로 구성된 배열을 반환", async () => {
    const lotto = lottoCreator.createLotto();
    const lottoNumbers = lotto.getLottoNumbers();

    // 1. 배열 길이 확인
    expect(Array.isArray(lottoNumbers)).toBe(true);
    expect(lottoNumbers).toHaveLength(6);

    // 2. 모든 숫자가 1~45 사이인지
    lottoNumbers.forEach((num) => {
      expect(num).toBeGreaterThanOrEqual(1);
      expect(num).toBeLessThanOrEqual(45);
      expect(typeof num).toBe("number");
    });

    // 3. 중복 여부 확인 (Set 이용)
    const uniqueNumbers = new Set(lottoNumbers);
    expect(uniqueNumbers.size).toBe(6);
  });
});
