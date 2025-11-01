import { MissionUtils } from "@woowacourse/mission-utils";
import { makeLotto, makeLottoByInput } from "../src/controller/lottoController.js";
import Lotto from "../src/Lotto.js";

describe("lottoController 테스트", () => {

  test("makeLotto 함수 테스트.", () => {
    // given
    const mockNumbers = [6,5,4,3,2,1]
    MissionUtils.Random.pickUniqueNumbersInRange = jest.fn(() => mockNumbers);
    
    // when
    const mockLotto = makeLotto();

    // then
    expect(mockLotto).toBeInstanceOf(Lotto);
    expect(mockLotto.getNums()).toEqual([1,2,3,4,5,6]);
  });

  test("makeLottoByInput() 테스트. 입력받은 문자 배열로, 로또를 제대로 만들고 있는지 확인.", () => {
    const mockInput = ['1', '2', '3', '4', '5', '6'];

    const result = makeLottoByInput(mockInput);
    
    expect(result).toBeInstanceOf(Lotto);
    expect(result.getNums()).toEqual([1,2,3,4,5,6]);
  });

  // TODO
  test("lottoView 정상적으로 연결되어 출력하는지 확인", () => {
    expect(() => {

    });
  });
});
