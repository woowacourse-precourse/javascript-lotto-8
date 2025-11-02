# 문제 풀이 중 생각나는 내용을 기록합니다.

## TODO

- Random.pickUniqueNumbersInRange(최소,최대,개수) 구현하는 중 1을 입력했더니 0.001개를 구매했습니다. 뜨는 내용 확인 -> 추후 안되도록 설정해야함

- 당첨 번호에 대해 예외처리 해줘야함 -> 구체화 필요

  - 중복되면 안됨
  - `split(",")`을 기준으로 잘 나눠져서 winningNumbers에 저장되어야함
  - 숫자만 입력 받아야함

- 보너스 번호에 대해 예외처리 필요

  - 당첨번호와 중복되어서는 안됨
  - 숫자만 입력 받아야함

- 당첨 금액 계산하는 부분에서 depth 3이 되어버림 -> 나중에 리팩토링이 필요해보임
  - constants 적극적으로 이용해서 리팩토링 필요함(현재는 돌아가도록만 코드 작성되어 있음)

## 궁금한점

- 수익률은 과연 어떤것을 기준으로 계산될까

  - 가정 : 만약 내가 내민 돈이 7500원이면 500원도 비교해줘야하나 아니면 구매 장수의 가격 7000원을 기준으로 수익률을 비교해줘야하나
  - 내 생각 : 아무래도 후자가 맞는 판단인거 같은데... : 그러면 나중에 변수를 따로 선언해주거나 아니면 만들었던 `lottoCount * 1000` 하면 좋을듯함 -> 이러기 위해서는 lottoCount가 현재 몫인데 정수로 바꿔주는 로직이 필요함(소수를 허용해서는 안됨)

    - 내림 : Math.floor
    - 정수형 : parseInt

    -> MDN 발췌

    > 일부 숫자는 6.022e23(6.022 × 10^23)처럼 문자열 표현에 e 문자를 사용하기 때문에, parseInt를 매우 크거나매우 작은 숫자의 소수점 이하 값을 자르기 위해 사용하면 예기치 못한 결과가 발생할 수 있습니다. parseInt를 Math.floor()의 대체품으로 사용해서는 안됩니다.

- 결론 : 입력 받을때 1000원 단위로 입력 받도록 설정

## 임시

- Validator.js로 따로 뺐었는데 클래스간의 결합이라는 내용으로 일단은 돌아가도록 설계하고 리팩토링때 다시 점검해보는 편이 좋을거 같음 처음부터 큰 상황을 판단하면 오히려 헷갈리므로 일단 추후 고려하도록 함(하단은 현재는 삭제된 코드 -> 추후 논의 필요)

- App.js

  ```js
  Validator.validateNotEmpty(purchaseInput);
  Validator.validateNumber(purchaseInput);
  ```

- Validator.js

  ```js
  export default class Validator {
    static validateNotEmpty(purchaseInput) {
      if (!purchaseInput.trim())
        throw new Error("[ERROR] : 입력값이 비어 있습니다.");
    }

    static validateNumber(purchaseInput) {
      if (isNaN(purchaseInput))
        throw new Error("[ERROR] : 숫자를 입력해주세요./");
    }
  }
  ```

- 구현중 랜덤 번호를 생성하는 부분은 따로 분리 시켰는데 이는 LottoController.js에 맞다고 판단하여 RandomNumberGenerator를 삭제하기로 결정

  ```js
  import { MissionUtils } from "@woowacourse/mission-utils";
  import { LOTTO_RANGE_NUMBER } from "./constants.js";

  export const GenerateRandomNumbers = () => {
    return MissionUtils.Random.pickUniqueNumbersInRange(
      LOTTO_RANGE_NUMBER.MIN,
      LOTTO_RANGE_NUMBER.MAX,
      LOTTO_RANGE_NUMBER.LOTTO_NUMBER_COUNT
    ).sort((a, b) => a - b);
  };
  ```
