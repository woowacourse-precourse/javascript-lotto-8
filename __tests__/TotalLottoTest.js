import TotalLotto from "../src/model/TotalLotto";

describe('TotalLotto 클래스 테스트', () => {
  test('입력된 금액이 1000원으로 떨어지지 않으면 예외 발생.', () => {
    expect(() => {

    }).toThrow('[ERROR] 1000원 단위로 입력하쇼.');
  });

  test('입력된 금액이 1000원 보다 작으면 예외 발생.', () => {
    expect(() => {

    }).toThrow('[ERROR] 1000원 보다 작은 금액은 안돼.');
  });

  test('입력 받은 로또의 금액이 최대 값을 넘어가는 경우 예외 발생.', () => {
    expect(() => {

    }).toThrow('[ERROR] {MAX}원 보다 큰 금액은 안돼.');
  });

  // TODO: 추가 기능 구현에 따른 테스트 코드 작성
});
