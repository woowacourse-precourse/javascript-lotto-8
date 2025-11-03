import { MAX_MONEY, MONEY_UNIT } from "../src/constant/constantValue";
import Lotto from "../src/model/Lotto";
import TotalLotto from "../src/model/TotalLotto";

describe('TotalLotto 클래스 테스트', () => {

  ////////////// 기능 구현 테스트 //////////////

	test(
    '생성자 - 정상 작동 확인 ' +
    '(입력한 금액만큼, 총 로또 수 설정.)', () => {
		// when
    const mockTotalLotto = new TotalLotto(5000);

    // then
    expect(mockTotalLotto.getTotalNumber()).toBe(5);
  });

  test(
    'updateResult() - 정상 작동 확인 ' +
    '(등수를 입력했을 때, 제대로 업데이트 되는지 확인.)', () => {
		// given
		const mockTotalLotto = new TotalLotto(2000);
		
    // when
    mockTotalLotto.updateResult(2);

    // then
    expect(mockTotalLotto.getResult()).toEqual({1:0, 2:1, 3:0, 4:0, 5:0});
  });

  test(
    'setLottos() - 정상 작동 확인. ' +
    '(여러 로또들이, totalLotto 안에 설정 되었는지 확인.)', () => {
    // given
    const mockTotalLotto = new TotalLotto(5000);

    // when
    mockTotalLotto.setLottos([
      new Lotto([1,2,3,4,5,6]), 
      new Lotto([1,2,3,4,5,6]), 
      new Lotto([1,2,3,4,5,6]), 
      new Lotto([1,2,3,4,5,6]), 
      new Lotto([1,2,3,4,5,6])
    ]);

    // then
    mockTotalLotto.getLottos().forEach(lotto => {
      expect(lotto).toBeInstanceOf(Lotto);
      expect(lotto.getNums()).toEqual([1,2,3,4,5,6]);
    })
  })

  ////////////// 예외 처리 테스트 //////////////

  test(
    '생성자 예외 처리 - ' +
    '입력된 금액이 설정 금액 단위로 떨어지지 않는 경우.', () => {
    expect(() => {
			new TotalLotto(1500);
    }).toThrow('[ERROR] 1000원 단위로 입력해주세요.');
  });

  test(
    '생성자 예외 처리 - ' +
    '입력된 금액이 설정 금액 단위보다 작은 경우.', () => {
    expect(() => {
			new TotalLotto(999)
    }).toThrow('[ERROR] 1000원 보다 큰 금액을 입력해주세요.');
  });

  test(
    '생성자 예외 처리 - ' +
    '입력 받은 로또의 금액이 최대 값을 넘어가는 경우.', () => {
    expect(() => {
      new TotalLotto(6_666_666_666_000)
    }).toThrow(`[ERROR] ${MAX_MONEY}원 보다 작은 금액을 입력하세요.`);
  });

  test(
    '생성자 예외 처리 - ' +
    '입력 받은 로또의 금액이 숫자가 NaN인 경우.', () => {
    expect(() => {
      new TotalLotto(Number.parseInt(''))
    }).toThrow(`[ERROR] ${MONEY_UNIT} ~ ${MAX_MONEY} 범위의 숫자를 입력해주세요.`);
  });

});
