import LottoEngine from '../../../src/models/LottoEngine';
import LottoGenerator from '../../../src/models/LottoGenerator';

describe('LottoEngine 클래스 - generateLottos', () => {
  let generateSpy;

  // 테스트 전에 정적 메서드 'generate'를 스파이(Spy)로 대체합니다.
  beforeEach(() => {
    // LottoGenerator 클래스의 정적 메서드 'generate'에 스파이를 붙입니다.
    // 이렇게 하면 실제 메서드를 실행하지 않고 Mock 함수가 대신 호출되게 합니다.
    generateSpy = jest.spyOn(LottoGenerator, 'generate');
  });

  // 테스트 후 스파이를 복원합니다.
  afterEach(() => {
    jest.clearAllMocks();
    jest.restoreAllMocks();
  });

  test('구입 금액만큼 로또 번호를 생성해야 한다.', () => {
    // 3000원 구매 -> 3장
    const purchaseAmount = 3000;
    const count = 3;

    // given: generate 함수가 호출 횟수만큼 다른 배열을 반환하도록 설정
    // 참고: 실제 Lotto.js 인스턴스를 반환해야 하지만, 테스트를 위해 간단한 객체로 Mocking합니다.
    const mockLottos = [
      { numbers: [1, 2, 3, 4, 5, 6] },
      { numbers: [7, 8, 9, 10, 11, 12] },
      { numbers: [13, 14, 15, 16, 17, 18] },
    ];

    generateSpy
      .mockReturnValueOnce(mockLottos[0])
      .mockReturnValueOnce(mockLottos[1])
      .mockReturnValueOnce(mockLottos[2]);

    // when: 로또 생성
    const lottos = LottoEngine.generateLottos(purchaseAmount);

    // then:
    // 1. generate 함수가 정확히 3번 호출되었는지 확인
    expect(generateSpy).toHaveBeenCalledTimes(count);

    // 2. 반환된 로또 배열의 길이가 3인지 확인
    expect(lottos).toHaveLength(count);

    // 3. 반환된 내용이 Mocking된 값과 일치하는지 확인
    expect(lottos).toEqual(mockLottos);
  });
});
