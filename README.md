# javascript-lotto

### 기능 목록

- [x] 구입 금액 입력 받기 (InputView.js)
- [x] 구입한 로또 갯수 계산(PurchaseCalculator.js)
- [x] 발행한 로또 갯수 출력 (OutputView.js)

- [x] 1~45의 랜덤 숫자 6개 저장 (LottoGenerator.js에서 번호 생성 Lotto.js에서 유효성 검사,저장)
- [x] 오름차순 출력 (OutputView.js)
- [x] 발행한 로또 번호 출력 (OutputView.js)

- [x] 당첨 번호 입력 받기 (InputView.js)
  - [x] 당첨 번호 쉼표 기준으로 구분 (InputView.js)
- [x] 보너스 번호 입력 받기(InputView.js)

- [x] 사용자가 구매한 로또 번호와 당첨 번호 비교 (Result.js)
- [x] 각 로또마다 일치 갯수 계산 (Result.js)
- [x] 보너스 번호 일치 확인(Result.js)
- [x] 당첨 등수 계산(Rank.js)
- [x] 당첨 금액 계산 (Prize.js)
- [x] 당첨 내역 출력 (OutputView.js)

- [x] 총 상금 계산(PrizeCalculate.js )
- [x] 수익률 계산( 로또 수익 / 구입 금액) \*100 (ProfitCalculator.js)
  - [x] 소수점 둘째 자리에서 반올림
- [x] 수익률 출력 (OutputView.js)

- [x] 에러처리

### 고려사항

- indent(인덴트, 들여쓰기) depth를 3이 넘지 않도록 구현
- 3항 연산자 쓰지 않기
- 함수가 한 가지 일만 하도록 하기
- else 지양
- 구현한 기능에 대한 단위 테스트 작성
- 함수 길이가 15라인을 넘어가지 않도록 구현
- Lotto에 numbers이외의 필드는 추가할 수 없음

### 에러사항

- [x] 구입 금액이 1000의 배수가 아닌 경우
  - [ERROR] 구입 금액은 1,000원 단위로 입력해야 합니다.
- [x] 구입 금액이 0 또는 음수일 경우
  - [ERROR] 구입 금액은 1,000원 이상이어야 합니다.
- [x] 구입 금액이 숫자가 아닐 경우
  - [ERROR] 구입 금액은 숫자여야 합니다.
- [x] 구입 금액이 공백일 경우

  - [ERROR] 값을 입력해 주세요.

- [x] 로또 번호의 범위가 맞지 않는 경우
  - [ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.
- [x] 로또 번호의 입력 갯수가 6개가 아닌 경우
  - [ERROR] 로또 번호는 6개여야 합니다.
- [x] 중복된 숫자가 있을 경우
  - [ERROR] 로또 번호는 중복이 될 수 없습니다.
- [x] 정수가 아닌 경우
  - [ERROR] 로또 번호는 정수여야 합니다.
- [x] 배열이 아닌 경우
  - [ERROR] 로또 번호는 배열이어야 합니다.
- [x] 로또 번호가 공백일 경우

  - [ERROR] 값을 입력해 주세요.

- [x] 당첨 번호의 범위가 맞지 않는 경우
  - [ERROR] 당첨 번호는 1부터 45 사이의 숫자여야 합니다.
- [x] 당첨 번호의 입력 갯수가 6개가 아닌 경우
  - [ERROR] 당첨 번호는 6개여야 합니다.
- [x] 중복된 숫자가 있을 경우
  - [ERROR] 당첨 번호는 중복이 될 수 없습니다.
- [x] 정수가 아닌 경우
  - [ERROR] 당첨 번호는 정수여야 합니다.
- [x] 배열이 아닌 경우
  - [ERROR] 당첨 번호는 배열이어야 합니다.
- [x] 당첨 번호가 공백일 경우

  - [ERROR] 값을 입력해 주세요.

- [x] 보너스 번호의 범위가 맞지 않는 경우
  - [ERROR] 보너스 번호는 1부터 45 사이의 숫자여야 합니다.
- [x] 보너스 번호의 입력 갯수가 6개가 아닌 경우
  - [ERROR] 보너스 번호는 6개여야 합니다.
- [x] 중복된 숫자가 있을 경우
  - [ERROR] 보너스 번호는 중복이 될 수 없습니다.
- [x] 정수가 아닌 경우
  - [ERROR] 보너스 번호는 정수여야 합니다.
- [x] 배열이 아닌 경우
  - [ERROR] 보너스 번호는 배열이어야 합니다.
- [x] 보너스 번호가 공백일 경우
  - [ERROR] 값을 입력해 주세요.

### 폴더 구조

src
┣ controller
┃ ┗ LottoController.js => 파일 호출 순서 결정
┣ Model
┃ ┣ Lotto.js => 로또 유효성 관리
┃ ┗ Winning.js => 당첨 번호와 보너스 번호 유효성 관리
┣ service
┃ ┣ LottoGenerator.js => 랜덤으로 로또 발행
┃ ┣ LottoResult.js => 당첨 번호, 보너스 번호와 로또 번호 비교
┃ ┣ Prize.js => 당첨 금액 선언
┃ ┣ PrizeCalculator.js => 당첨 총금액 계산
┃ ┣ ProfitCalculator.js => 수익률 계산
┃ ┣ PurchaseCalculator.js => 로또 구매 장수 계산
┃ ┗ Rank.js => 당첨 등수 계산
┣ Validate
┃ ┣ LottoError.js => 로또 에러 관리
┃ ┗ Validator.js => 유효성 목록
┣ View
┃ ┣ InputView.js => 입력 관리
┃ ┗ OutputView.js => 출력 관리
┣ App.js
┗ index.js
