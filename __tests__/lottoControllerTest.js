import { MissionUtils } from "@woowacourse/mission-utils";
import { getRank, isSecond, makeLotto, makeLottoByInput } from "../src/controller/lottoController.js";
import Lotto from "../src/model/Lotto.js";
import WinningNumbers from "../src/model/WinningNumbers.js";

describe("lottoController 테스트", () => {

  ////////////// 기능 구현 테스트 //////////////

  test(
    'makeLotto() - 정상 작동 확인 ' +
    '(pickUniqueNumbersInRange를 이용해 랜덤 수 6개로 이루어진 로또 반환 확인.)', () => {
    // given
    const mockNumbers = [6,5,4,3,2,1]
    MissionUtils.Random.pickUniqueNumbersInRange = jest.fn(() => mockNumbers);
    
    // when
    const mockLotto = makeLotto();

    // then
    expect(mockLotto).toBeInstanceOf(Lotto);
    expect(mockLotto.getNums()).toEqual([1,2,3,4,5,6]);
  });

  test(
    'makeLottoByInput() - 정상 작동 확인 ' +
    '(입력한 번호로 로또 발행 확인.)', () => {
    const mockInput = ['1', '2', '3', '4', '5', '6'];

    const result = makeLottoByInput(mockInput);
    
    expect(result).toBeInstanceOf(Lotto);
    expect(result.getNums()).toEqual([1,2,3,4,5,6]);
  });

  test(
    'getRank() - 정상 작동 확인 '+
    '(로또, 정답 번호 입력으로 등수 반환)', () => {
    // given
    const mockLott = new Lotto([1,2,3,4,5,6]);
    const mockWinningNumbers = new WinningNumbers([1,2,3,4,5,20]);
    mockWinningNumbers.setBonusNumber(6);

    // when (정답 숫자 : 1,2,3,4,5 + 6)
    const resultRank = getRank(mockLott, mockWinningNumbers);
    
    // then
    expect(resultRank).toBe(2);
  });

  test(
    'isSecond() - 정상 작동 확인' +
    '(입력 배열에, bonusNum 이 존재하는 경우)', () => {
    // given
    const mockNums = [1,2,3,4,5,6];
    const mockBonusNum = 5;

    // when
    const result = isSecond(mockNums, mockBonusNum);

    // then
    expect(result).toBe(true);
  });

  test(
    'isSecond() - 정상 기능 작동 테스트 ' +
    '(입력 배열에, bonusNum 이 없는 경우)', () => {
    const mockNums = [1,2,3,4,5,6];
    const mockBonusNum = 7;

    const result = isSecond(mockNums, mockBonusNum);

    expect(result).toBe(false);
  });

  ////////////// 예외 처리 테스트 //////////////

  test(
    'makeLottoByInput() 예외 처리 - ' +
    '(NaN 이 포함된 배열이 들어오는 경우)', () => {
    // given  
    const mockInput = ['1', '2', '3', 'j', '5', '6'];
    
    // then
    expect(() => {
      makeLottoByInput(mockInput);
    }).toThrow('[ERROR] 숫자와 쉼표(,)만으로 이루어진 문자열을 입력해주세요.');
  });

});
