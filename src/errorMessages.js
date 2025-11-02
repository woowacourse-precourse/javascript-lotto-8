export const PRICE_ERRORS = {
  DIVIDE: "구입 금액은 1,000원 단위로 입력해야 합니다.",
  POSITIVE: "구입 금액은 양의 정수여야 합니다.",
  NUMBER: "구입 금액은 숫자로 입력해야 합니다.",
};

export const LOTTO_ERRORS = {
  RANGE: "로또 번호 숫자 범위는 1~45여야 합니다.",
  DUPLICATE: "로또 번호는 중복될 수 없습니다.",
  LENGTH: "로또 번호는 6개여야 합니다.",
};

export const WIN_NUMS_ERRORS = {
  SPLIT: "당첨 번호는 쉼표로 구분해주세요.",
  EMPTY: "당첨 번호에 빈 값이 있습니다.",
  NUMBER: "당첨 번호는 숫자로 입력해야 합니다.",
  RANGE: "당첨 번호는 1~45 범위여야 합니다.",
  DUPLICATE: "당첨 번호에 중복된 번호가 있습니다.",
};

export const BONUS_ERRORS = {
  NUMBER: "보너스 번호는 숫자로 입력해야 합니다.",
  RANGE: "보너스 번호는 1~45 범위여야 합니다.",
  DUPLICATE: "보너스는 당첨 번호와 중복되면 안됩니다.",
};
