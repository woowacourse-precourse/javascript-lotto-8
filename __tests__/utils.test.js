import { Console } from '@woowacourse/mission-utils';

import { retryOnFailure } from '../src/utils'; 
import { ERROR_MESSAGE } from '../src/Constant';

const mockPrint = jest.spyOn(Console, 'print');

describe('retryOnFailure (입력 재시도 HOF)', () => {
  beforeEach(() => {
    mockPrint.mockClear();
  });

  test('성공 케이스: 함수가 한 번에 성공하면, 값을 반환하고 에러를 출력하지 않는다.', async () => {
    // given
    const successfulValue = '성공';
    const mockAsyncFn = jest.fn().mockResolvedValue(successfulValue);

    // when
    const result = await retryOnFailure(mockAsyncFn);

    // then
    expect(result).toBe(successfulValue);
    expect(mockAsyncFn).toHaveBeenCalledTimes(1);
    expect(mockPrint).not.toHaveBeenCalled();
  });

  test('실패/재시도 케이스: 함수가 한 번 실패 후 성공하면, 에러를 1회 출력하고 성공 값을 반환한다.', async () => {
    // given
    const errorMessage = ERROR_MESSAGE.NOT_A_NUMBER;
    const successfulValue = '재시도 후 성공';

    const mockAsyncFn = jest.fn()
      .mockRejectedValueOnce(new Error(errorMessage))
      .mockResolvedValueOnce(successfulValue);

    // when
    const result = await retryOnFailure(mockAsyncFn);

    // then
    expect(result).toBe(successfulValue);
    expect(mockAsyncFn).toHaveBeenCalledTimes(2);
    expect(mockPrint).toHaveBeenCalledTimes(1);
    expect(mockPrint).toHaveBeenCalledWith(errorMessage);
  });
});