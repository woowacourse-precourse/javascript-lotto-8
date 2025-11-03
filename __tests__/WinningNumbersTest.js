import WinningNumbers from "../src/model/WinningNumbers.js";

describe('WinningNumbers 클래스 테스트', () => {

  ////////////// 기능 구현 테스트 //////////////

  test(
    '생성자 - 정상 작동 확인 ' +
    '(입력한 정답 번호를 제대로 받는지 확인)', () => {
    // when
    const mockWinningNumbers = new WinningNumbers([1,2,3,4,5,6]);
    
    // then
    expect(mockWinningNumbers.getNums()).toEqual([1,2,3,4,5,6]);
  });

  test(
    'setBonusNumber() - 정상 작동 확인 ' +
    '입력한 보너스 번호 제대로 설정되는지 확인', () => {
    // given
    const mockWinningNumbers = new WinningNumbers([1,2,3,4,5,6]);

    // when
    mockWinningNumbers.setBonusNumber(10);

    // then
    expect(mockWinningNumbers.getBonusNumber()).toEqual(10);
  });

  ////////////// 예외 처리 테스트 //////////////
  
  test(
    '생성자 예외 처리 - ' +
    '입력 받은 문자열에 숫자와 쉼표(,)를 제외한 다른 문자가 존재하는 경우, 예외 발생.', () => {
    // when
    expect(() => {
      new WinningNumbers([1,2,3,4,5,'j'])
    }).toThrow('[ERROR] 숫자와 쉼표(,)만으로 이루어진 문자열을 입력해주세요.');
  });

  test(
    'setBonusNumber() 예외 처리 - ' +
    '입력된 보너스 숫자가 1~45 범위를 벗어나면 예외 발생.', () => {
    // given
    const mockWinningNumbers = new WinningNumbers([1,2,3,4,5,6]);
    
    // when
    expect(() => {
      mockWinningNumbers.setBonusNumber(46);
    }).toThrow('[ERROR] 보너스 숫자도 1~45 범위를 맞춰주쇼.');
  });

  test(
    'setBonusNumber() 예외 처리 - ' +
    '입력된 보너스 숫자가 숫자가 아니면 예외 발생.', () => {
    // given
    const mockWinningNumbers = new WinningNumbers([1,2,3,4,5,6]);
    
    // when
    expect(() => {
      mockWinningNumbers.setBonusNumber(Number.parseInt('j'));
    }).toThrow('[ERROR] 보너스 숫자도 숫자를 입력해주세요.');
  });

  test(
    'setBonusNumber() 예외 처리 - ' +
    '입력된 보너스 숫자가 정답 숫자와 겹치면 예외 발생.', () => {
    // given
    const mockWinningNumbers = new WinningNumbers([1,2,3,4,5,6]);
    
    // when
    expect(() => {
      mockWinningNumbers.setBonusNumber(5);
    }).toThrow('[ERROR] 보너스 숫자랑 정답 숫자랑 겹침.');
  });

  test(
    'setBonusNumber() 예외 처리 - ' +
    '입력된 보너스 숫자가 없으면 예외 발생.', () => {
    // given
    const mockWinningNumbers = new WinningNumbers([1,2,3,4,5,6]);
    
    // when
    expect(() => {
      mockWinningNumbers.setBonusNumber(Number.parseInt(''));
    }).toThrow('[ERROR] 보너스 숫자도 숫자를 입력해주세요.');
  });
});
