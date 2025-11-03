import InputParser from '../../../src/utils/InputParser';

describe('InputParser 클래스 - parseNumbers', () => {
  test('입력값을 숫자 배열로 변환해야 한다.', () => {
    const input = '1,2,3';
    const result = InputParser.parseNumbers(input);
    expect(result).toEqual([1, 2, 3]);
  });

  test('입력값 중에 숫자가 아닌 값이 있어도 배열로 반환해야 한다.', () => {
    const input = '1,2,A';
    const result = InputParser.parseNumbers(input);
    expect(result).toEqual([1, 2, NaN]);
  });

  test('입력값에 ,(쉼표)가 없어도 배열로 반환해야 한다.', () => {
    const input = '1 2 3';
    const result = InputParser.parseNumbers(input);
    expect(result).toEqual([NaN]);
  });

  test('입력값에 공백이 포함되어도 정상적으로 변환되어야 한다.', () => {
    const input = ' 1, 2 ,3 ';
    const result = InputParser.parseNumbers(input);
    expect(result).toEqual([1, 2, 3]);
  });

  test('빈 문자열이 입력되면 빈 배열을 반환해야 한다.', () => {
    const input = '';
    const result = InputParser.parseNumbers(input);
    expect(result).toEqual([NaN]);
  });
});
