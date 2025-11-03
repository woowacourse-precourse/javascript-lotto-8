import { Console } from '@woowacourse/mission-utils';

import Cost from '../src/Cost';

const mockCost = (input) => {
  Console.readLineAsync = jest.fn();

  Console.readLineAsync.mockImplementation(() => {
    return Promise.resolve(input);
  });
};

describe('Cost 클래스 테스트', () => {
  test('입력 받은 구입 금액 확인', () => {
    const costMessage = '3000';
    mockCost(costMessage);

    const costInstance = new Cost(costMessage);
    const { cost } = costInstance;

    expect(cost).toBe(3000);
  });

  test('입력 받은 구입 금액으로부터 추첨 횟수 처리', () => {
    const costMessage = '3000';
    mockCost(costMessage);

    const costInstance = new Cost(costMessage);
    const { count } = costInstance;

    expect(count).toBe(3);
  });

  test("예외 테스트: 문자열 포함", () => {
    const costMessage = '1000j';

    mockCost(costMessage);

    expect(() => new Cost(costMessage)).toThrow();
  });

  test("예외 테스트: 추첨 횟수로 딱 나누어지지 않는 경우", () => {
    const costMessage = '1100';

    mockCost(costMessage);

    expect(() => new Cost(costMessage)).toThrow();
  });
});
