import { MissionUtils } from "@woowacourse/mission-utils";
import { checkLottos, cmpTotalLottoWithWinningNumbers, getGainRate, getTotalWin, inputMoney, setLottos } from "../src/controller/totalLottoController.js";
import TotalLotto from "../src/model/TotalLotto.js";
import WinningNumbers from "../src/model/WinningNumbers.js";
import { MAX_MONEY, MONEY_UNIT } from "../src/constant/constantValue.js";

const getMockWinningNumbers = () => {
  const mockWinningNumbers = new WinningNumbers([1,2,3,4,5,6]);
  mockWinningNumbers.setBonusNumber(7);
  return mockWinningNumbers;
};

const getMockTotalLotto = () => {
  const mockTotalLotto = new TotalLotto(5000);
  const mockNumbers = [
    [1,2,3,4,5,6],
    [1,2,3,4,5,7],
    [1,2,3,4,5,8],
    [1,2,3,4,8,9],
    [1,2,3,8,9,10],
  ];
  const mockFunction = jest.fn();
  mockNumbers.forEach(target => {
    mockFunction.mockReturnValueOnce(target);
  })

  MissionUtils.Random.pickUniqueNumbersInRange = mockFunction;
  setLottos(mockTotalLotto, 5);

  return mockTotalLotto;
};

describe('totalLottoController 테스트', () => {

  ////////////// 기능 구현 테스트 //////////////

  test(
    'setLottos() - 정상 작동 확인 ' + 
    '(입력받은 로또들로, totalLotto 초기화)', () => {
    // given
    const mockTotalLotto = new TotalLotto(5000);
    const mockNumbers = Array.from({ length : 5 },
                                   () =>  [6,5,4,3,2,1]);

    const mockFunction = jest.fn();
    mockNumbers.forEach(target => {
      mockFunction.mockReturnValueOnce(target);
    })

    MissionUtils.Random.pickUniqueNumbersInRange = mockFunction;

    // when
    setLottos(mockTotalLotto, 5);
        
    // then
    expect(mockTotalLotto
            .getLottos()
            .map(l => l.getNums()))
      .toEqual(Array(5).fill([1,2,3,4,5,6]));
  });

  test(
    'checkLottos() - 정상 작동 확인 ' +
    '(totalLotto가 갖고 있는 로또들을 모두 출력.)', () => {
    // given
    const spyLog = jest
                    .spyOn(MissionUtils.Console, 'print')
                    .mockImplementation(() => {});
    const mockTotalLotto = new TotalLotto(2000);
    const mockNumbers = [
      [6,5,4,3,2,1],
      [16,15,14,13,12,11]
    ];
    const mockFunction = jest.fn();
    mockNumbers.forEach(target => {
      mockFunction.mockReturnValueOnce(target);
    })

    MissionUtils.Random.pickUniqueNumbersInRange = mockFunction;
    setLottos(mockTotalLotto, 2);

    // when
    checkLottos(mockTotalLotto);

    // then
    expect(spyLog).toHaveBeenCalledWith('\n2개를 구매했습니다.');
    expect(spyLog).toHaveBeenCalledWith('[1, 2, 3, 4, 5, 6]');
    expect(spyLog).toHaveBeenCalledWith('[11, 12, 13, 14, 15, 16]');
  });

  test(
    'cmpTotalLottoWithWinningNumbers() - 정상 작동 확인 ' +
    '(로또와 정답 번호를 비교하고, 결과를 반환.)', () => {
    // given
    const mockTotalLotto = getMockTotalLotto();
    const mockWinningNumbers = getMockWinningNumbers();

    // when
    const result = cmpTotalLottoWithWinningNumbers(mockTotalLotto, mockWinningNumbers);

    // then
    expect(result).toEqual({1:1,2:1,3:1,4:1,5:1});
  });

  test(
    'getTotalWin() - 정상 작동 확인 ' +
    '(게임 결과를 통해 당첨된 총 등수 배열을 반환.)', () => {
    // given
    const mockTotalLotto = getMockTotalLotto();
    const mockWinningNumbers = getMockWinningNumbers();
    const gameResult = cmpTotalLottoWithWinningNumbers(mockTotalLotto, mockWinningNumbers);
    
    // when
    const totalWin = getTotalWin(gameResult);

    // then
    expect(totalWin).toEqual([1,1,1,1,1]);
  });

  test(
    'getGainRate() - 정상 작동 확인 ' +
    '(로또 결과에 따른 수익률 반환)', () => {
    // given
    const mockTotalLotto = getMockTotalLotto();
    const mockWinningNumbers = getMockWinningNumbers();
    const gameResult = cmpTotalLottoWithWinningNumbers(mockTotalLotto, mockWinningNumbers);
    const totalWin = getTotalWin(gameResult);
    
    // when
    const result = getGainRate(totalWin, mockTotalLotto);

    // then
    expect(result).toBe(2031555000/50);
  });

  test(
    'inputMoney() - 정상 작동 확인 ' +
    '(정상적인 금액이 입력되는 경우)', async () => {
    // given
    MissionUtils.Console.readLineAsync = jest.fn().mockReturnValueOnce('3000');

    // when
    const totalLotto = await inputMoney('testLine');

    // then
    expect(totalLotto.getTotalNumber()).toBe(3);
  });

  ////////////// 예외 처리 테스트 //////////////
  
  test(
    'inputMoney() 예외 처리 - ' +
    '(숫자가 아닌 금액이 입력되는 경우)', async () => {
    // given
    const spyLog = jest.spyOn(MissionUtils.Console, 'print');
    MissionUtils.Console.readLineAsync = jest.fn().mockReturnValueOnce('').mockReturnValueOnce('3000');

    // when
    const totalLotto = await inputMoney('testLine');

    // then
    expect(spyLog).toHaveBeenCalledWith(expect.stringContaining(`[ERROR] ${MONEY_UNIT} ~ ${MAX_MONEY} 범위의 숫자를 입력해주세요.`));
  });


});
