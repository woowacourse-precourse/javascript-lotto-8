import Lotto from './Lotto.js';
import { ERROR_MESSAGES } from './Constants.js';

describe('Lotto 클래스 유효성 검사', () => {
  // 1. 성공 케이스
  test('유효한 6개의 숫자로 Lotto 객체를 생성한다.', () => {
    const numbers = [1, 2, 3, 4, 5, 6];
    expect(() => new Lotto(numbers)).not.toThrow();
  });

  // 정렬된 배열을 반환하는 지 확인
  test('Lotto 생성 시 번호가 오름차순으로 정렬된다.', () => {
    const numbers = [6, 5, 4, 3, 2, 1];
    const lotto = new Lotto(numbers);
    expect(lotto.getNumbers()).toEqual([1, 2, 3, 4, 5, 6]);
  });

  // 2. 예외: 번호 개수가 6개가 아닌 경우
  test('로또 번호가 6개가 아니면 에러를 발생시킨다.', () => {
    const numbers = [1, 2, 3, 4, 5];
    expect(() => new Lotto(numbers)).toThrow(ERROR_MESSAGES.invalidLottoLength);
  });

  // 3. 예외: 번호가 중복된 경우
  test('로또 번호에 중복된 숫자가 있으면 에러를 발생시킨다.', () => {
    const numbers = [1, 2, 3, 4, 5, 5];
    expect(() => new Lotto(numbers)).toThrow(ERROR_MESSAGES.duplicateLottoNumbers);
  });

  // 4. 예외: 번호가 1~45 범위를 벗어난 경우
  test('로또 번호가 1~45 범위를 벗어나면 에러를 발생시킨다.', () => {
    const numbersWithZero = [0, 1, 2, 3, 4, 5];
    const numbersOverMax = [1, 2, 3, 4, 5, 46];

    expect(() => new Lotto(numbersWithZero)).toThrow(ERROR_MESSAGES.invalidLottoRange);
    expect(() => new Lotto(numbersOverMax)).toThrow(ERROR_MESSAGES.invalidLottoRange);
  });
});
