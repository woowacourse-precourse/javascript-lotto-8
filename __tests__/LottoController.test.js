import { MissionUtils } from "@woowacourse/mission-utils";
import LottoController from "../src/LottoController.js";
import Lotto from "../src/Lotto.js";

jest.mock("@woowacourse/mission-utils");

describe("LottoController", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("generateLottos: 지정 개수만큼 Lotto 생성", () => {
    MissionUtils.Random.pickUniqueNumbersInRange.mockImplementation(() => [
      6, 5, 4, 3, 2, 1,
    ]);

    const arr = LottoController.generateLottos(3);
    expect(arr).toHaveLength(3);
    expect(arr[0]).toBeInstanceOf(Lotto);
    expect(arr[0].getNumbers()).toEqual([1, 2, 3, 4, 5, 6]);
  });
});
