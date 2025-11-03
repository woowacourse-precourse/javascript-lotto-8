import { parseAmount, parseWinning, parseBonus } from "../src/service/validator/index.js";

describe("validator: parseAmount / parseWinning / parseBonus", () => {
  test("parseAmount: 7000 → 7000", () => {
    expect(parseAmount("7000")).toBe(7000);
  });

  test("parseAmount: 6 → [ERROR]", () => {
    expect(() => parseAmount("6")).toThrow("구입 금액은 1,000원 단위여야 합니다.");
  });

  test("parseWinning: '1,2,3,4,5,6' → [1,2,3,4,5,6]", () => {
    expect(parseWinning("1,2,3,4,5,6")).toEqual([1,2,3,4,5,6]);
  });

  test("parseWinning: 7개 입력 → [ERROR]", () => {
    expect(() => parseWinning("1,2,3,4,5,6,7")).toThrow("당첨 번호는 쉼표 기준 6개여야 합니다.");
  });

  test("parseBonus: 당첨 번호와 중복이면 [ERROR]", () => {
    const winning = [1,2,3,4,5,6];
    expect(() => parseBonus("6", [1,2,3,4,5,6])).toThrow("보너스 번호는 당첨 번호와 중복될 수 없습니다.");
  });

  test("parseBonus: 정상 입력이면 숫자 반환", () => {
    const winning = [1,2,3,4,5,6];
    expect(parseBonus("7", winning)).toBe(7);
  });
});