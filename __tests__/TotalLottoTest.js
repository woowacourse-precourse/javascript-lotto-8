import TotalLotto from "../src/model/TotalLotto";

describe('TotalLotto 클래스 테스트', () => {
	test('2000원 입력시 정상적으로 getTotalNumber === 2 를 반환.', () => {
		const mockTotalLotto = new TotalLotto(2000);
		const result = mockTotalLotto.getTotalNumber();
    expect(result).toBe(2);
  });

  test('입력된 금액이 1000원으로 떨어지지 않으면 예외 발생.', () => {
    expect(() => {
			new TotalLotto(1500);
    }).toThrow('[ERROR] 1000원 단위로 입력하쇼.');
  });

  test('입력된 금액이 1000원 보다 작으면 예외 발생.', () => {
    expect(() => {
			new TotalLotto(999)
    }).toThrow('[ERROR] 1000원 보다 작은 금액은 안돼.');
  });

	// TODO: 최대 금액 설정.
  // test('입력 받은 로또의 금액이 최대 값을 넘어가는 경우 예외 발생.', () => {
  //   expect(() => {

  //   }).toThrow('[ERROR] {MAX}원 보다 큰 금액은 안돼.');
  // });

	test('updateResult() 테스트. 등수를 입력했을 때, 제대로 업데이트 되는지 확인', () => {
		// given
		const mockTotalLotto = new TotalLotto(2000);
		mockTotalLotto.updateResult(2);
		const result = mockTotalLotto.getResult();
    expect(result).toEqual({1:0, 2:1, 3:0, 4:0, 5:0});
  });

  // TODO: 추가 기능 구현에 따른 테스트 코드 작성
});
