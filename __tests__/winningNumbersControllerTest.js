import { MissionUtils } from "@woowacourse/mission-utils";
import { inputBonusNum, inputWinningNums } from "../src/controller/winningNumbersController.js";
import WinningNumbers from "../src/model/WinningNumbers.js";

const mockQuestions = (inputs) => {
  MissionUtils.Console.readLineAsync = jest.fn();

  MissionUtils.Console.readLineAsync.mockImplementation(() => {
    const input = inputs.shift();

    return Promise.resolve(input);
  });
};

describe('winningNumbersController 테스트', () => {

  ////////////// 기능 구현 테스트 //////////////

  test(
    'inputWinningNums() - 정상 작동 확인 ' +
    '(올바른 정답 번호를 받았을 때, 초기화 된 winningNumbers 반환).', async () => {
    // given
    mockQuestions(['1,2,3,4,5,6']);
    
    // when
    const result = await inputWinningNums('testLine');

    // then
    expect(result).toBeInstanceOf(WinningNumbers);
    expect(result.getNums()).toEqual([1,2,3,4,5,6]);
  });

  test(
    'inputBonusNum() - 정상 작동 확인 ' +
    '(올바른 로또 구성 번호 형식인지 확인.)', async () => {
    // given
    mockQuestions(['20']);
    const mockWinningNumbers = new WinningNumbers([1,2,3,4,5,6]);

    // when
    await inputBonusNum(mockWinningNumbers, 'testInputBonusNum');
    
    // then
    expect(mockWinningNumbers.getBonusNumber()).toBe(20);
  });

  ////////////// 예외 처리 테스트 //////////////

  test(
    'inputWinningNums() 예외 처리 - ' +
    '입력 받은 문자열이 숫자와 쉼표(,) 이외 다른 형식이 존재하는 경우.', async () => {
    // given
    const spyLog = jest.spyOn(MissionUtils.Console, 'print');
    spyLog.mockClear();
    mockQuestions(['1,2,3,4,j,6', '1,2,3,4,5,6']);

    // when
    const mockWinningNumbers = await inputWinningNums('testLine');
    
    // then
    expect(spyLog).toHaveBeenCalledWith(expect.stringContaining('[ERROR] 숫자와 쉼표(,)만으로 이루어진 문자열을 입력해주세요.'));
    expect(mockWinningNumbers.getNums()).toEqual([1,2,3,4,5,6]);
  });

  test(
    'inputBonusNum() 예외 처리 - ' +
    '입력 받은 문자열이 숫자가 아닌 경우.', async () => {
    // given
    const mockWinningNumbers = new WinningNumbers([1,2,3,4,5,6]);
    const spyLog = jest.spyOn(MissionUtils.Console, 'print');
    spyLog.mockClear();
    mockQuestions(['j', '13']);
    
    // when
    await inputBonusNum(mockWinningNumbers, 'testLine');
    
    // then
    expect(spyLog).toHaveBeenCalledWith(expect.stringContaining('[ERROR] 보너스 숫자도 숫자를 입력해주세요.'));
  });

  test(
    'inputBonusNum() 예외 처리 - ' +
    '입력 받은 숫자가 1~45 범위가 아닌 경우.', async () => {
    // given
    const mockWinningNumbers = new WinningNumbers([1,2,3,4,5,6]);
    const spyLog = jest.spyOn(MissionUtils.Console, 'print');
    spyLog.mockClear();
    mockQuestions(['555', '13']);
    
    // when
    await inputBonusNum(mockWinningNumbers, 'testLine');
    
    // then
    expect(spyLog).toHaveBeenCalledWith(expect.stringContaining('[ERROR] 보너스 숫자도 1~45 범위를 맞춰주쇼.'));
  });

  test(
    'inputBonusNum() 예외 처리 - ' +
    '입력 받은 숫자가 이미 정답 번호에 존재하는 경우.', async () => {
    // given
    const mockWinningNumbers = new WinningNumbers([1,2,3,4,5,6]);
    const spyLog = jest.spyOn(MissionUtils.Console, 'print');
    spyLog.mockClear();
    mockQuestions(['1', '13']);
    
    // when
    await inputBonusNum(mockWinningNumbers, 'testLine');
    
    // then
    expect(spyLog).toHaveBeenCalledWith(expect.stringContaining('[ERROR] 보너스 숫자랑 정답 숫자랑 겹침.'));
  });
});
