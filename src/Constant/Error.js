const BASE_ERROR = "[ERROR]";

const ERROR  = {
    EMPTY_INPUT: `${BASE_ERROR} 당첨 번호를 입력해주세요.`,
    NOT_INPUT_PARSING: `${BASE_ERROR} 당첨 번호는 쉼표(,)로 구분해야 합니다.`,
    LOTTO_NUMBER_IS_SIX: `${BASE_ERROR} 로또 번호는 6개여야 합니다.`,
    NOT_BUY_LOTTO: `${BASE_ERROR} 1000단위 금액으로만 로또를 교환할 수 있습니다.`,
    NOT_DUPLICATED_NUMBER: `${BASE_ERROR} 로또 번호는 중복될 수 없습니다.`,
};

export default ERROR;