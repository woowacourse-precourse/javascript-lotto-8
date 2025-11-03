import DrawNumberValidator from '../../src/utils/DrawNumberValidator.js';
import { ERROR } from '../../src/constants/Constants.js';

describe('DrawNumberValidator 테스트', () => {
  test('유효한 당첨 번호', () => {
    expect(() =>
      DrawNumberValidator.validate(['1', '2', '3', '4', '5', '6'])
    ).not.toThrow();
    expect(() =>
      DrawNumberValidator.validate(['10', '20', '30', '40', '41', '45'])
    ).not.toThrow();
  });

  test('개수가 6개가 아님', () => {
    expect(() =>
      DrawNumberValidator.validate(['1', '2', '3', '4', '5'])
    ).toThrow(ERROR.INVALID_NUMBER_LENGTH);
    expect(() =>
      DrawNumberValidator.validate(['1', '2', '3', '4', '5', '6', '7'])
    ).toThrow(ERROR.INVALID_NUMBER_LENGTH);
    expect(() => DrawNumberValidator.validate([])).toThrow(
      ERROR.INVALID_NUMBER_LENGTH
    );
  });

  test('중복된 숫자', () => {
    expect(() =>
      DrawNumberValidator.validate(['1', '2', '3', '4', '5', '5'])
    ).toThrow(ERROR.NOT_UNIQUE);
    expect(() =>
      DrawNumberValidator.validate(['1', '1', '2', '3', '4', '5'])
    ).toThrow(ERROR.NOT_UNIQUE);
  });

  test('빈 문자열 또는 공백', () => {
    expect(() =>
      DrawNumberValidator.validate(['1', '2', '3', '4', '5', ''])
    ).toThrow(ERROR.NOT_A_NUMBER);
    expect(() =>
      DrawNumberValidator.validate(['1', '2', '3', '4', '5', '  '])
    ).toThrow(ERROR.NOT_A_NUMBER);
  });

  test('숫자가 아닌 입력', () => {
    expect(() =>
      DrawNumberValidator.validate(['1', '2', '3', '4', '5', 'a'])
    ).toThrow(ERROR.NOT_A_NUMBER);
    expect(() =>
      DrawNumberValidator.validate(['1', '2', '3', '4', '5', 'abc'])
    ).toThrow(ERROR.NOT_A_NUMBER);
    expect(() =>
      DrawNumberValidator.validate(['1', '2', '3', '4', '5', '6a'])
    ).toThrow(ERROR.NOT_A_NUMBER);
  });

  test('정수가 아닌 숫자 (소수)', () => {
    expect(() =>
      DrawNumberValidator.validate(['1', '2', '3', '4', '5', '6.5'])
    ).toThrow(ERROR.NOT_A_NUMBER);
    expect(() =>
      DrawNumberValidator.validate(['1.5', '2', '3', '4', '5', '6'])
    ).toThrow(ERROR.NOT_A_NUMBER);
  });

  test('범위 밖 숫자 (1 미만)', () => {
    expect(() =>
      DrawNumberValidator.validate(['0', '2', '3', '4', '5', '6'])
    ).toThrow(ERROR.INVALID_RANGE);
    expect(() =>
      DrawNumberValidator.validate(['-1', '2', '3', '4', '5', '6'])
    ).toThrow(ERROR.INVALID_RANGE);
  });

  test('범위 밖 숫자 (45 초과)', () => {
    expect(() =>
      DrawNumberValidator.validate(['1', '2', '3', '4', '5', '46'])
    ).toThrow(ERROR.INVALID_RANGE);
    expect(() =>
      DrawNumberValidator.validate(['1', '2', '3', '4', '5', '100'])
    ).toThrow(ERROR.INVALID_RANGE);
  });

  test('경계값 테스트', () => {
    expect(() =>
      DrawNumberValidator.validate(['1', '2', '3', '4', '5', '45'])
    ).not.toThrow();
    expect(() =>
      DrawNumberValidator.validate(['1', '2', '3', '4', '5', '6'])
    ).not.toThrow();
  });
});
