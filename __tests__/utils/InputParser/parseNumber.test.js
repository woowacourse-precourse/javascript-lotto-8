import InputParser from '../../../src/utils/InputParser';

describe('InputParser클래스 parseNumber', () => {
  test('입력값을 숫자로 변환해야 한다.', () => {
    // given
    const input = '  5  ';

    // when
    const result = InputParser.parseNumber(input);

    // then
    expect(result).toEqual(5);
  });

  test('입력값이 숫자가 아니어도 예외가 발생하지 않는다.', () => {
    // given
    const input = '  A ';

    // when & then
    expect(() => InputParser.parseNumber(input)).not.toThrow();
  });

  test('입력값이 숫자가 아니면 NaN을 반환한다.', () => {
    // given
    const input = 'A';

    // when
    const result = InputParser.parseNumber(input);

    // then
    expect(result).toBeNaN();
  });

  test('입력값이 공백이면 NaN을 반환한다.', () => {
    // given
    const input = '   ';

    // when
    const result = InputParser.parseNumber(input);

    // then
    expect(result).toBeNaN();
  });

  test('음수 입력값도 변환된다.', () => {
    // given
    const input = '-1000';

    // when
    const result = InputParser.parseNumber(input);

    // then
    expect(result).toEqual(-1000);
  });
});
