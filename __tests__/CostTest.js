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
});
