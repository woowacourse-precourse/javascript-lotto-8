import Lotto from '../src/domain/Lotto.js';

describe('Lotto class', () => {
  test('numbers are sorted on creation', () => {
    const lotto = new Lotto([6,3,1,5,2,4]);
    expect(lotto.getNumbers()).toEqual([1,2,3,4,5,6]);
  });

  test('numbers property returns a copy', () => {
    const numbers = [6,3,1,5,2,4];
    const lotto = new Lotto(numbers);
    const lottoNumbers = lotto.getNumbers();
    lottoNumbers.push(7);
    expect(lotto.getNumbers()).toEqual([1,2,3,4,5,6]); 
  });
});
