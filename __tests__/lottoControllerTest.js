import { MissionUtils } from "@woowacourse/mission-utils";
import { getRank, isSecond, makeLotto, makeLottoByInput } from "../src/controller/lottoController.js";
import Lotto from "../src/model/Lotto.js";
import WinningNumbers from "../src/model/WinningNumbers.js";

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

  test("getRank() 테스트. 입력받은 로또의 정답 카운트 제대로 반환하는지 확인.", () => {
    const mockLott = new Lotto([1,2,3,4,5,6]);
    const mockWinningNumbers = new WinningNumbers([1,2,3,4,5,20]);
    mockWinningNumbers.setBonusNumber(10);

    const resultRank = getRank(mockLott, mockWinningNumbers);
    
    expect(resultRank).toBe(3);
  });


  // isSecond
  test("isSecond() 테스트. 숫자 배열 중, bonusNum 이 존재하면 true, 없으면, false", () => {
    const mockNums = [1,2,3,4,5,6];
    const mockBonusNum = 5;

    const result = isSecond(mockNums, mockBonusNum);

    expect(result).toBe(true);
  });
  
  // TODO
  test("lottoView 정상적으로 연결되어 출력하는지 확인", () => {
    expect(() => {

    });
  });
});
