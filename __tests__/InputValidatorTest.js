import InputValidator from "../src/InputValidator.js";

describe("입력 클래스 테스트", () => {
  test("구입 금액이 1000원 단위가 아니면 에러 발생", () => {
    expect(() => {
      new InputValidator("1999");
    }).toThrow("[ERROR] 구입금액은 1000원 단위로 입력해야 합니다.");
  });

  test("구입 금액이 숫자가 아니면 에러 발생", () => {
    expect(() => {
      new InputValidator("aaa");
    }).toThrow("[ERROR] 구입금액은 숫자(자연수)로 입력해야 합니다.");
  });

  test("구입 금액이 1000 미만이면 에러 발생", () => {
    expect(() => {
      new InputValidator("999");
    }).toThrow("[ERROR] 구입금액은 1000원 이상이어야 합니다.");
  });

  test("정상적인 금액이면 개수를 정확히 반환", () => {
    const purchase = new InputValidator("8000");
    expect(purchase.getCount()).toBe(8);
  });
});
