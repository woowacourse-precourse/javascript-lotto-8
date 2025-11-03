# javascript-lotto-precourse

- [javascript-lotto-precourse](#javascript-lotto-precourse)
  - [학습 목표](#학습-목표)
  - [기능 요구사항](#기능-요구사항)
  - [입출력 요구사항](#입출력-요구사항)
    - [입력](#입력)
    - [출력](#출력)
    - [실행 결과 예시](#실행-결과-예시)
  - [프로그래밍 요구사항](#프로그래밍-요구사항)
    - [프로그래밍 요구사항 1](#프로그래밍-요구사항-1)
    - [프로그래밍 요구사항 2](#프로그래밍-요구사항-2)
    - [프로그래밍 요구사항 3](#프로그래밍-요구사항-3)
  - [구현해야 할 기능](#구현해야-할-기능)
  - [구현 진행과정](#구현-진행과정)
    - [구현](#구현)
    - [분리](#분리)
  - [테스트 사항](#테스트-사항)
  - [확인 해야할 체크리스트](#확인-해야할-체크리스트)

## 학습 목표

- 관련 함수를 묶어 클래스를 만들고 객체들이 협력하여 하나의 큰 기능을 수행하도록 한다.
- 클래스와 함수에 대한 단위 테스트를 통해 의도한 대로 정확하게 작동하는 영역을 확보한다.
- 2주차 공통 피드백을 최대한 반영한다.

## 기능 요구사항

- 로또 발매기를 구현한다.
- 각 1~45의 범위를 가지는 로또의 당첨여부를 파악한다.

## 입출력 요구사항

### 입력

- 로또 구입 금액을 입력 받는다. 구입 금액은 1,000원 단위로 입력 받으며 1,000원으로 나누어 떨어지지 않는 경우 예외 처리한다.

  ```bash
  14000
  ```

- 당첨 번호를 입력 받는다. 번호는 쉼표(,)를 기준으로 구분한다.

  ```bash
  1,2,3,4,5,6
  ```

- 보너스 번호를 입력 받는다.

  ```bash
  7
  ```

### 출력

- 발행한 로또 수량 및 번호를 출력한다. 로또 번호는 오름차순으로 정렬하여 보여준다.

  ```bash
  8개를 구매했습니다.
  [8, 21, 23, 41, 42, 43]
  [3, 5, 11, 16, 32, 38]
  [7, 11, 16, 35, 36, 44]
  [1, 8, 11, 31, 41, 42]
  [13, 14, 16, 38, 42, 45]
  [7, 11, 30, 40, 42, 43]
  [2, 13, 22, 32, 38, 45]
  [1, 3, 5, 14, 22, 45]
  ```

- 당첨 내역을 출력한다.

  ```bash
  3개 일치 (5,000원) - 1개
  4개 일치 (50,000원) - 0개
  5개 일치 (1,500,000원) - 0개
  5개 일치, 보너스 볼 일치 (30,000,000원) - 0개
  6개 일치 (2,000,000,000원) - 0개
  ```

- 수익률은 소수점 둘째 자리에서 반올림한다. (ex. 100.0%, 51.5%, 1,000,000.0%)

  ```bash
  - 총 수익률은 62.5%입니다.
  ```

- 예외 상황 시 에러 문구를 출력해야 한다. 단, 에러 문구는 "[ERROR]"로 시작해야 한다.

  ```
  [ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.
  ```

### 실행 결과 예시

```bash
구입금액을 입력해 주세요.
8000

8개를 구매했습니다.
[8, 21, 23, 41, 42, 43]
[3, 5, 11, 16, 32, 38]
[7, 11, 16, 35, 36, 44]
[1, 8, 11, 31, 41, 42]
[13, 14, 16, 38, 42, 45]
[7, 11, 30, 40, 42, 43]
[2, 13, 22, 32, 38, 45]
[1, 3, 5, 14, 22, 45]

당첨 번호를 입력해 주세요.
1,2,3,4,5,6

보너스 번호를 입력해 주세요.
7

당첨 통계
---
3개 일치 (5,000원) - 1개
4개 일치 (50,000원) - 0개
5개 일치 (1,500,000원) - 0개
5개 일치, 보너스 볼 일치 (30,000,000원) - 0개
6개 일치 (2,000,000,000원) - 0개
총 수익률은 62.5%입니다.
```

## 프로그래밍 요구사항

### 프로그래밍 요구사항 1

- [x] nodejs의 버전은 22.19.0버전에서 실행가능해야한다.
- [x] 프로그램 시작점은 App.js의 run()이다.
- [x] 외부 라이브러리 사용불가(package.json파일 변경 금지)
- [x] 프로그램 종료 시 process.exit() 호출 금지
- [x] 파일,패키지 등의 이름을 바꾸거나 이동하지 않는다.
- [x] Code Convention을 지킨다. : JavaScript Style Guide 원칙

### 프로그래밍 요구사항 2

- [x] indent(인덴트,들여쓰기) depth를 3이 넘지 않도록 구현(2까지만 허용)
  - 예시) white문 안에 if문이 존재하면 들여쓰기는 2
  - 줄이는 tip : 함수,메서드 분리
- [x] 3항 연산자 사용 지양
- [x] 함수가 한가지 일만 하도록 최대한 작게 만들기(단일 책임 원칙)
- [x] Jest를 이용해 정리한 기능 목록이 정상적으로 작동하는지 테스트 코드로 확인

### 프로그래밍 요구사항 3

- [x] 함수 또는 메서드의 길이가 15라인을 넘어가지 않도록 구현한다
  - 함수(메서드)가 한 가지 일만 잘 하도록 구현한다.
- [x] else를 지양한다.
  - if 조건절에서 값을 return하는 방식으로 구현하면 else를 사용하지 않아도 된다.
- [x] 구현한 기능에 대해 단위 테스트를 작성한다. 단 UI 로직은 제외한다.

  - LottoTest를 참고하여 학습 후 테스트 작성

- [x] `@woowacourse/mission-utils`에서 제공하는 `Random` 및 `Console API`를 사용하여 구현

  - `Random 값 추출`은 `Random.pickNumberInRange()`를 활용
  - `사용자의 값을 입력 및 출력`하려면 `Console.readLineAsync()`와 `Console.print()`를 활용
  - 사용 예시) 1에서 45 사이의 중복되지 않은 정수 6개 반환
    ```js
    MissionUtils.Random.pickUniqueNumbersInRange(1, 45, 6);
    ```

- Lotto 클래스
  - 제공된 Lotto 클래스를 사용하여 구현해야 한다.
  - Lotto에 numbers 이외의 필드(인스턴스 변수)를 추가할 수 없다.
  - numbers의 접근 제어자인 #은 변경할 수 없다.
  - Lotto의 패키지를 변경할 수 있다.

## 구현해야 할 기능

- [x] 로또 구매 금액 입력 받기
  - [x] 입력된 금액이 숫자인지 판별
- [x] 로또 금액 만큼 로또 발행(1개의 로또 금액 = 1000원)
- [x] 로또 발행
  - [x] 1 ~ 45의 숫자
  - [x] 로또 번호는 중복 불가
- [x] 당첨 번호 입력 받기
  - [x] 중복 되지 않는 6개의 숫자 + 보너스 번호
  - [x] 중복 여부 판단 각 7개의 숫자들이 중복 불가
- [x] 당첨 여부 판별
  - [x] 6개의 번호 일치 -> 1등
  - [x] 5개 번호 일치 + 1개의 1보너스 번호 -> 2등
  - [x] 5개의 번호 일치(보너스 번호 제외) -> 3등
  - [x] 4개의 번호 일치(보너스 번호 제외) -> 4등
  - [x] 3개의 번호 일치(보너스 번호 제외) -> 5등
- [x] 구매한 로또 번호와 당첨 번호를 비교하여 당첨 내역 및 수익률을 출력하고 로또 게임을 종료한다.

## 구현 진행과정

### 구현

- [미션 기본 설정] try/catch error 처리 설정하기
- [사용자 입력 : 로또 구매 가격] 로또 구매 가격 입력 받기 (purchaseInput:사용자가 입력한 로또 구매 금액)
- [사용자 입력 : 로또 구매 가격] 로또 구매 가격 숫자 여부 판별하기
- [로또 개수] 로또 구매 가격만큼 로또 구매 장수 계산하기 (lottoCount:사용자가 구매한 로또 개수(사용자 입력값 / 1000))
- [로또 랜덤 번호 생성기] 로또 랜덤 번호 생성기를 위한 상수 선언하기 (LOTTO_RANGE)
- [로또 랜덤 번호 생성기] 로또 랜덤 번호 생성(Random.pickUniqueNumbersInRange(최소,최대,개수))
- [로또 랜덤 번호 생성기] 생성된 랜덤 번호 오름차순 정렬(`sort((a,b)=>a-b)`)
- [사용자 입력 : 당첨 번호 입력] 당첨 번호 입력받기(winningNumbersInput : 사용자가 입력한 당첨 번호 입력)
- [사용자 입력 : 보너스 번호 입력] 보너스 번호 입력받기(bonusNumberInput : 사용자가 입력한 보너스 당첨 번호 입력)
- [로또 당첨 금액] 로또 당첨 금액 상수 선언
- [로또 당첨 금액] 로또 당첨 금액 계산하기(winningAmout : 로또 별 당첨 금액 누산)
- [로또 당첨 금액] 로또 당첨 금액에 대한 수익률 계산하기(returnRate : 수익률 계산)
- [로또 당첨에 대한 여부 로직 분리] 상수 부분 재설계
- [로또 당첨 금액] 상수 사용하여 로직 분리

### 분리

- InputView class

  - purchaseInput(사용자 로또 구매금액) : `InputView.readPurchaseInput()`;
  - winningNumbersInput(로또 당첨 번호) : `InputView.readWinningNumbersInput()`;
  - bonusNumberInput(로또 보너스 당첨 번호) : `InputView.readBonusNumberInput()`;

- Validator class

  - purchaseInput(사용자 로또 구매 금액)
    - 값 비어있는지 여부 판별 : `Validator.validateNotEmpty()`
    - 숫자 여부 판별 : `Validator.validateIsNumber()`
    - 정수 여부 판별 : `Validator.validateIsInteger()`
    - 양수 여부 판별 : `Validator.validatePositive()`
    - 1000원 단위 여부 판별 : `Validator.validateThousandUnit()`
    - 최소 한장 살수 있는지 여부 : `Validator.validateMinimum()`
  - winningNumbersInput(당첨 번호 부분)
    - 입력된 부분에 비어 있는 부분이 있는지 여부 판별 : `Validator.validateWinningNumberNotEmpty()`
    - 당첨 번호 정수 여부 판별 : `Validator.validateWinningNumberIsNumber()`
    - 당첨 번호 개수 여부 판별 : `Validator.validateWinningNumbersCount()`
    - 당첨 번호 범위 판별 : `Validator.validateWinningNumbersRange()`
    - 당첨 번호 중복 판별 : `Validator.validateWinningNumbersNoDuplicate()`
  - bonusNumbersInput(보너스 번호 부분)
    - 입력된 보너스 번호에 비어있는지 여부 판별 : `Validator.validateBonusNotEmpty()`
    - ,로 여러개 입력하려고 하는지 여부 판별 : `Validator.validateBonusSingleValue()`
    - 보너스 번호 숫자 여부 판별 : `Validator.validateBonusIsNumber()`
    - 보너스 번호 정수 여부 판별 : `Validator.validateBonusIsInteger()`
    - 보너스 번호 범위 판별 : `Validator.validateBonusRange()`
    - 보너스 번호 당첨번호 중복 여부 판별 : `Validator.validateBonusNotDuplicate()`

- LottoController class

  - calculateLottoCount(사용자 구매 로또 장수) : `LottoController.calculateLottoCount(purchaseInput)` : 입력 금액 토대로 몇 장 구매했는지 반환
  - generateLottoRandomNumbers(로또 한장에 랜덤한 번호값) : `LottoController.generateLottoRandomNumbers()` : 한장에 랜덤한 번호를 반환
  - sortLottoRandomNumbers(generateLottoRandomNumbers로 반환된 랜덤 값을 정렬시킴) : `LottoController.sortLottoRandomNumbers(rawRandomNumbers)`
  - generateLottos : 숫자에 맞춰 로또를 생성해서 반환함

- OutputView class

  - printLottoCount : `OutputView.printLottoCount(lottoCount);` : 몇장 구매했는지 출력
  - printLottoInfo : `OutputView.printLottoInfo(lottoArray)` : 한장의 정보를 출력
  - printStates : `OutputView.printStates(counts, returnRate)` : 당첨 통계 전체 표시

- Rank
  - winnigResult : 로또 당첨 여부 판별 분리

## 테스트 사항

- Lotto
  - 번호 6개 여부 판별
  - 번호 범위 (1 ~ 45)
  - 번호 중복 판별
  - 번호 정렬되어 반환 여부 판별
- Validator.purchaseInput : 구매 금액
  - 공백 제외
  - 숫자 외의 다른값(문자)
  - 정수 외의 다른값(소수)
  - 양수 외의 다른값(0,음수)
  - 1000원 단위 외의 다른값(로또 한장 가격 1000원 단위 입력)
  - 최소금액(로또 한장 최소 금액 1000원 : 이외의 구매 불가)
  - 반환이 정수로 반환되는가
- Validator.validWinningNumbersInput : 당첨 번호
  - 빈항목 제외
  - 개수 6개 여부 판별
  - 정수 외의 다른 값 / 번호 범위 벗어남
  - 중복 제외 예외
  - 정상 입력 배열 반환
- Validator.validBonusNumberInput : 보너스 번호
  - 빈항목 제외
  - 쉼표 포함 제외
  - 숫자/정수/범위 제외
  - 당첨번호 중복 예외
  - 정상 입력 번호 반환
- Rank : 당첨
  - countMatches : 몇개 맞았는지
  - determineRank : 몇 등인지
  - winningResult : 당첨 결과 갱신
  - getReturnRate : 수익률 계산
- LottoController
  - 지정 개수만큼 Lotto가 생성되는지

## 확인 해야할 체크리스트

- [x] 큰 함수를 단일 역할을 수행하는 작은 함수로 분리(단일 책임 원칙)
- [x] 테스트 도구 사용하는 방법 습득
- [x] 공통 피드백 반영
- [x] 요구사항 준수
- [x] Git 명령어 숙지 (+ gitignore / package-lock.json 역할 이해)
- [x] PR 후 닫지 말고 추가 커밋 진행
- [x] 오류 찾을때 출력함수 대신 디버거 이용
- [x] 변수명,함수명에 의도 명확히 하기
- [x] 의미 없는 주석 제거
- [x] code formatting
