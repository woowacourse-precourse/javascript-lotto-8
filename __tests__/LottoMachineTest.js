import LottoMachine from '../src/LottoMachine.js';

describe('LottoMachine 클래스 테스트', () => {
  describe('generateLottoNumbers() 테스트', () => {
    test('6개의 번호를 생성해야 한다.', () => {
      const numbers = LottoMachine.generateLottoNumbers();
      expect(numbers).toHaveLength(6);
    });

    test('생성된 번호는 1 ~ 45 사이여야 한다.', () => {
      const numbers = LottoMachine.generateLottoNumbers();
      numbers.forEach((num) => {
        expect(num).toBeGreaterThanOrEqual(1);
        expect(num).toBeLessThanOrEqual(45);
      });
    });

    test('번호는 오름차순으로 정렬되어야 한다.', () => {
      const numbers = LottoMachine.generateLottoNumbers();
      const sorted = [...numbers].sort((a, b) => a - b);
      expect(numbers).toEqual(sorted);
    });
  });
});
