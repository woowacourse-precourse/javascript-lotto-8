import LottoGenerator from "../src/LottoGenerator.js";
import { Random } from "@woowacourse/mission-utils";

describe("LottoGenerator 단위 테스트", () => {
  beforeEach(() => {
    jest.restoreAllMocks();
  });

  describe("generateLotto", () => {
    test("로또 번호 6개를 생성한다.", () => {
      Random.pickUniqueNumbersInRange = jest.fn(() => [1, 2, 3, 4, 5, 6]);

      const lotto = LottoGenerator.generateLotto();

      expect(Random.pickUniqueNumbersInRange).toHaveBeenCalledWith(1, 45, 6);
      expect(lotto.getNumbers()).toEqual([1, 2, 3, 4, 5, 6]);
    });

    test("생성된 로또 번호는 정렬되어 있다.", () => {
      Random.pickUniqueNumbersInRange = jest.fn(() => [6, 3, 1, 5, 2, 4]);

      const lotto = LottoGenerator.generateLotto();

      expect(lotto.getNumbers()).toEqual([1, 2, 3, 4, 5, 6]);
    });
  });

  describe("generateLottos", () => {
    test("구입 금액에 따라 로또 개수를 생성한다.", () => {
      Random.pickUniqueNumbersInRange = jest.fn(() => [1, 2, 3, 4, 5, 6]);

      const lottos = LottoGenerator.generateLottos(3000);

      expect(lottos).toHaveLength(3);
      expect(Random.pickUniqueNumbersInRange).toHaveBeenCalledTimes(3);
    });
  });
});

