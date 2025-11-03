import Lotto from "../src/model/Lotto.js";
import WinningNumbers from "../src/model/WinningNumbers.js";

describe('WinningNumbers 클래스 테스트', () => {

  test('입력한 정답 번호를 제대로 받는지 확인', () => {
    // given
    const nums = [1,2,3,4,5,6];

    // when
    const mockWinningNumbers = new WinningNumbers(nums);

    // then
    expect(mockWinningNumbers.getNums()).toEqual([1,2,3,4,5,6]);
  });

  test('setBonusNumber(), getBonusNumber() 입력한 보너스 번호 제대로 설정되는지 확인', () => {
    // given
    const nums = [1,2,3,4,5,6];
    const mockWinningNumbers = new WinningNumbers(nums);

    // when
    mockWinningNumbers.setBonusNumber(10);

    // then
    expect(mockWinningNumbers.getBonusNumber()).toEqual(10);
  });
  // test('입력 받은 문자열에 숫자와 쉼표(,)를 제외한 다른 문자가 존재하는 경우, 예외 발생.', () => {
  //   expect(() => {
      
  //   }).toThrow('[ERROR] 숫자와 쉼표(,)만을 이용하여 입력해주세요.');
  // });

  test('입력된 보너스 숫자가 1~45 범위를 벗어나면 예외 발생.', () => {
    // given
    const mockWinningNumbers = new WinningNumbers([1,2,3,4,5,6]);
    
    // when, then
    expect(() => {
      mockWinningNumbers.setBonusNumber(46);
    }).toThrow('[ERROR] 보너스 숫자도 1~45 범위를 맞춰주쇼.');
  });

  test('입력된 보너스 숫자가 정답 숫자와 겹치면 예외 발생.', () => {
    // given
    const mockWinningNumbers = new WinningNumbers([1,2,3,4,5,6]);
    
    expect(() => {
      mockWinningNumbers.setBonusNumber(5);
    }).toThrow('[ERROR] 보너스 숫자랑 정답 숫자랑 겹침.');
  });
  // TODO: 추가 기능 구현에 따른 테스트 코드 작성
});
