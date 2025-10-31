import { MissionUtils } from "@woowacourse/mission-utils";
import { setLottos } from "../src/controller/totalLottoController.js";
import TotalLotto from "../src/model/TotalLotto.js";
import Lotto from "../src/Lotto.js";

describe("totalLottoController 테스트", () => {

  test("setLottos 테스트", () => {
    // given
    const mockTotalLotto = new TotalLotto(2000);
    const mockNumbers = [
      [6,5,4,3,2,1],
      [16,15,14,13,12,11]
    ]
    
    MissionUtils.Random.pickUniqueNumbersInRange =
                                            jest.fn()
                                                .mockReturnValueOnce(mockNumbers[0])
                                                .mockReturnValueOnce(mockNumbers[1]);

    // when
    setLottos(mockTotalLotto, 2);
        
    // then
    const mockLottos = [
      new Lotto([1,2,3,4,5,6]),
      new Lotto([11,12,13,14,15,16])
    ];

    expect(mockTotalLotto.getLottos()).toEqual(mockLottos);
  });

  // TODO
  test("totalLottoView 에 정상적으로 연결되어 결과 출력하는지 확인.", () => {
    expect(() => {

    });
  });

  // TODO: 추가 기능 구현에 따른 테스트 코드 작성
});
