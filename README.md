# [과제3] 로또

## 📃 목차
  - [과제 소개](#과제-소개)
  - [Task](#task)
  - [테스트 케이스](#테스트-케이스)
  - [Path Tree](#path-tree)
  - [시행착오](#시행착오-및-배운점)
  - [회고](#회고)
  - [커밋 컨벤션](#커밋-컨벤션)
  - [커밋 목록 (위에서부터 최신순)](#커밋-목록-위에서부터-최신순)

## 과제 소개

### 기능 요구 사항
> 간단한 로또 발매기를 구현한다.

  - 로또 번호의 숫자 범위는 1~45까지이다.
  - 1개의 로또를 발행할 때 중복되지 않는 6개의 숫자를 뽑는다.
  - 당첨 번호 추첨 시 중복되지 않는 숫자 6개와 보너스 번호 1개를 뽑는다.
  - 당첨 번호 추첨 시 중복되지 않는 숫자 6개와 보너스 번호 1개를 뽑는다.
  - 당첨은 1등부터 5등까지 있다. 당첨 기준과 금액은 아래와 같다.
    - 1등: 6개 번호 일치 / 2,000,000,000원
    - 2등: 5개 번호 + 보너스 번호 일치 / 30,000,000원
    - 3등: 5개 번호 일치 / 1,500,000원
    - 4등: 4개 번호 일치 / 50,000원
    - 5등: 3개 번호 일치 / 5,000원
  - 로또 구입 금액을 입력하면 구입 금액에 해당하는 만큼 로또를 발행해야 한다.
  - 로또 1장의 가격은 1,000원이다.
  - 당첨 번호와 보너스 번호를 입력받는다.
  - 사용자가 구매한 로또 번호와 당첨 번호를 비교하여 당첨 내역 및 수익률을 출력하고 로또 게임을 종료한다.
  - 사용자가 잘못된 값을 입력할 경우 '[ERROR]'로 시작하는 메시지와 함께 `Error`를 발생시키고 해당 메시지를 출력한 다음 해당 지점부터 다시 입력을 받는다.

### 프로그래밍 요구 사항
  - 요구 사항 1
    - Node.js 22.19.0 버전에서 실행 가능해야 한다.
    - 프로그램 실행의 시작점은 `App.js`의 `run()`이다.
    - `package.json` 파일은 변경할 수 없으며, 제공된 라이브러리와 스타일 라이브러리 이외의 외부 라이브러리는 사용하지 않는다.
    - 프로그램 종료 시 `process.exit()`를 호출하지 않는다.
    - 프로그래밍 요구 사항에서 달리 명시하지 않는 한 파일, 패키지 등의 이름을 바꾸거나 이동하지 않는다.
    - 자바스크립트 코드 컨벤션을 지키면서 프로그래밍한다.
      - 기본적으로 [JavaScript Style Guide](https://github.com/woowacourse/woowacourse-docs/tree/main/styleguide/javascript)를 원칙으로 한다.
  - 요구 사항 2
    - indent(인덴트, 들여쓰기) depth를 3이 넘지 않도록 구현한다. 2까지만 허용한다.
      - 예를 들어 while문 안에 if문이 있으면 들여쓰기는 2이다.
      - 힌트: indent(인덴트, 들여쓰기) depth를 줄이는 좋은 방법은 함수(또는 메서드)를 분리하면 된다.
    - 3항 연산자를 쓰지 않는다.
    - 함수(또는 메서드)가 한 가지 일만 하도록 최대한 작게 만들어라.
    - Jest를 이용하여 정리한 기능 목록이 정상적으로 작동하는지 테스트 코드로 확인한다.
      - 테스트 도구 사용법이 익숙학지 않다면 아래 문서를 참고하여 학습한 후 테스트를 구현한다.
        - [Using Matchers](https://jestjs.io/docs/using-matchers)
        - [Testing Asynchronous Code](https://jestjs.io/docs/asynchronous)
        - [Jest로 파라미터화 테스트하기: test.each(), describe.each()](https://www.daleseo.com/jest-each/)
  - 요구 사항 3
    - 함수(또는 메서드)의 길이가 15라인을 넘어가지 않도록 구현한다.
      - 함수(또는 메서드)가 한 가지 일만 잘 하도록 구현한다.
    - else를 지양한다.
      - 때로는 if/else, when문을 사용하는 것이 더 깔끔해 보일 수 있다. 어느 경우에 쓰는 것이 적절할지 스스로 고민해 본다.
      - 힌트: if 조건절에서 값을 return하는 방식으로 구현하면 else를 사용하지 않아도 된다.
    - 구현한 기능에 대한 단위 테스트를 작성한다. 단, UI(System.out, System.in, Scanner) 로직은 제외한다.
      - 단위 테스트 작성이 익숙하지 않다면 `LottoTest`를 참고하여 학습한 후 테스트를 작성한다.

### 제공된 추가 정보
  - 라이브러리
    - `@woowacourse/mission-utils`에서 제공하는 `Random` 및 `Console` API를 사용하여 구현해야 한다.
      - Random 값 추출은 Random.pickUniqueNumbersInRange()를 활용한다.
      - 사용자의 값을 입력 및 출력하려면 `Console.readLineAsync()`와 `Console.print()`를 활용한다.
      - 1~45 사이의 중복되지 않은 정수 6개 반환 -> `MissionUtils.Random.pickUniqueNumbersInRange(1, 45, 6);`
  - Lotto 클래스
    - `Lotto`에 `numbers` 이외의 필드(인스턴스 변수)를 추가할 수 없다.
    - `numbers`의 접근 제어자인 `#`은 변경할 수 없다.
    - `Lotto`의 패키지를 변경할 수 있다.
    
```.javascript
    class Lotto {
    #numbers;

    constructor(numbers) {
        this.#validate(numbers);
        this.#numbers = numbers;
    }

    #validate(numbers) {
        if (numbers.length !== 6) {
        throw new Error('[ERROR] 로또 번호는 6개여야 합니다.');
        }
    }

    // TODO: 추가 기능 구현
    }
```


### 구현할 기능 목록
---
  1. README.md 파일 작성
  - 기능: 과제의 기능 요구 사항과 사용법을 설명하는 README.md 파일을 작성한다.
  - 세부 사항
    - 구현할 모든 기능 목록을 정리한다.
    - 기능 요구 사항을 분석하여 예상 가능한 결과를 정리한다.
    - 실행 방법과 예시를 포함한다.
---
  2. 수동 로또 발행
  - 기능: 로또 번호에 해당하는 숫자 6개를 지정하여 자동 로또를 생성한다.
  - 세부 사항
    - 1~45 범위에 해당하는 숫자 6개를 지정하여 로또를 생성한다.
    - 중복되지 않게 지정한다.
    - 제공된 Lotto 클래스를 이용하여 로또를 생성한다.
---
  3. 자동 로또 발행
  - 기능: 로또 번호에 해당하는 숫자 6개를 랜덤하게 뽑아서 자동 로또를 생성한다.
  - 세부 사항
    - 1~45 범위에 해당하는 숫자에서만 뽑는다.
    - 중복되지 않게 뽑는다.
    - 제공된 Lotto 클래스를 이용하여 로또를 생성한다.
    - MissionUtils에서 제공하는 Random API를 이용한다.
---
  4. 로또 구매
  - 기능: 금액에 알맞는 자동 로또를 발행한다.
  - 세부 사항
      - 1장을 1,000원으로 금액에 맞는 로또를 발행한다.
      - 알맞은 개수만큼 자동 로또를 발행한다.
---
  5. 당첨 확인
  - 기능: 로또 번호에 해당하는 숫자 7개(6개 + 보너스 번호 1개)를 뽑아 당첨 여부를 확인한다.
  - 세부 사항
    - 각 로또를 당첨 기준에 따라 등수를 구분한다.
    - 각 등수에 맞는 당첨금으로 누적값을 구한다.
---
  6. 수익률 계산
  - 기능: 로또 구매 비용 대비 당첨금으로 수익률을 계산한다.
  - 세부 사항
    - (당첨금 / 로또 구매 비용) * 100 [%]으로 계산한다.
    - 수익률은 소수점 둘째 자리에서 반올림한다. (소수점 첫째 자리까지만 보이도록 한다.)
---
  7. 유효성 검증
  - 기능: 예외가 발생할 수 있는 부분에 대해 검증한다.
  - 세부 사항
    - 요구 사항 분석에서 나오는 에러 테스트를 만들고 예외 처리를 한다.
    - 에러 메시지는 [ERROR]로 시작하게 한다.
---

### 요구 사항 분석

  - 로또 구매 비용의 입력이 특이한 경우
    - 숫자가 아닌 경우 => '[ERROR] 구입 금액은 숫자만 입력 가능합니다.'
    - 구입 금액이 정수가 아닌 경우 => '[ERROR] 정수의 금액만 입력 가능합니다.'
    - 구입 금액이 1000원 단위가 아닌 경우 => '[ERROR] 구입 금액은 1,000원 단위로 입력해야 합니다.'
  - 당첨 번호나 보너스 번호의 입력이 특이한 경우
    - 입력이 없거나 개수가 맞지 않는 경우 => '[ERROR] 입력 해야할 번호의 개수가 올바르지 않습니다.'
    - 당첨 번호가 숫자가 아닌 경우 => '[ERROR] 당첨 번호는 숫자여야 합니다.'
    - 범위 내의 번호를 입력하지 않은 경우 => '[ERROR] 로또 번호 범위 내의 번호가 제대로 입력되지 않았습니다.'
    - 당첨 번호 내부에서 중복이 있는 경우 => '[ERROR] 당첨 번호는 중복될 수 없습니다.'
    - 보너스 번호가 당첨 번호 6개 중 하나와 중복되는 경우 => '[ERROR] 보너스 번호는 당첨 번호와 중복될 수 없습니다.'
    - 입력 형식이 잘못된 경우 => '[ERROR] 공백 없이 올바른 숫자 형식을 쉼표(,)로 구분하여 입력해야 합니다.'

## Task
- [X] README.md 파일 작성
  - [X] 과제 요구 사항 정리
  - [X] 분석 내용 정리
  - [X] 테스트 케이스 작성
  - [X] Path Tree 작성
  - [X] 배운점 노션 링크 작성
  - [X] 회고 작성
  - [X] 커밋 목록 작성
---
- [X] 테스트 파일 구현
  - [X] 수동 로또 발행 테스트 구현
  - [X] 자동 로또 발행 테스트 구현
  - [X] 로또 구매 기능 테스트 구현
  - [X] 사용자 입력 테스트 구현
  - [X] 출력 테스트 구현
  - [X] 당첨 확인 테스트 구현
  - [X] 수익률 계산 테스트 구현
  - [X] controller 테스트 구현
  - [X] 유효성 검증 테스트 구현
---
- [X] 로또 발행 기능
  - [X] 수동 로또 발행 기능
  - [X] 자동 로또 발행 기능
  - [X] 로또 중복 번호 방지 기능 추가
---
- [X] 로또 구매 기능
---
- [X] 당첨 확인 기능
  - [X] 등수 분류 기능
---
- [X] 수익률 계산 기능
---
- [X] UI 기능
  - [X] 사용자 입력 기능
  - [X] 출력 기능
---
- [X] 유효성 검증 기능
  - [X] 로또 구매 비용 검증
  - [X] 당첨 번호, 보너스 번호 검증
---
- [X] controller 기능
---


## 테스트 케이스

### 실행 방법
  ```
    npm install
    npm start
    npm test
  ```

### Case 1 (성공 - 제공된 예제)
```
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

---

### Case 2 (실패 - 구입 금액)
<img width="736" height="75" alt="image" src="https://github.com/user-attachments/assets/5738e63d-d157-41e3-b40c-b909debcfc7a" />

### Case 3 (실패 - 구입 금액)
<img width="635" height="72" alt="image" src="https://github.com/user-attachments/assets/4e69a24d-2cae-496f-aecb-9da8f39a4720" />

<img width="732" height="75" alt="image" src="https://github.com/user-attachments/assets/56d30363-a595-44a0-832d-837121908bf1" />

### Case 4 (실패 - 구입 금액)
<img width="724" height="70" alt="image" src="https://github.com/user-attachments/assets/2e532042-c94f-4b38-b949-d58053d294c8" />

### Case 5 (실패 - 구입 금액)
<img width="731" height="68" alt="image" src="https://github.com/user-attachments/assets/cf849ea9-f080-4b09-981b-5f0e796e2619" />

---

### Case 6 (실패 - 당첨 번호)
<img width="780" height="331" alt="image" src="https://github.com/user-attachments/assets/c4661d91-74cd-488d-941d-2806ad8536ca" />

### Case 7 (실패 - 당첨 번호)
<img width="780" height="333" alt="image" src="https://github.com/user-attachments/assets/78231bf5-cb0f-4f2b-9145-9a99b60e8baa" />

### Case 8 (실패 - 당첨 번호)
<img width="752" height="333" alt="image" src="https://github.com/user-attachments/assets/36576656-0431-4e70-960e-3721e96912a6" />

### Case 9 (실패 - 당첨 번호)
<img width="723" height="328" alt="image" src="https://github.com/user-attachments/assets/92147a41-f9d4-4ca9-a598-5b46a2f9c7e8" />

### Case 10 (실패 - 당첨 번호)
<img width="803" height="329" alt="image" src="https://github.com/user-attachments/assets/d27496b2-4805-48bf-a8a3-28f34de77b86" />

### Case 11 (실패 - 당첨 번호)
<img width="770" height="334" alt="image" src="https://github.com/user-attachments/assets/2140986e-0a01-4797-b88c-93dbb441bdaa" />

### Case 12 (실패 - 당첨 번호)
<img width="770" height="334" alt="image" src="https://github.com/user-attachments/assets/d5c75af6-f583-4545-a6a5-d544ac6f47e3" />

---

### Case 13 (실패 - 보너스 번호)
<img width="724" height="386" alt="image" src="https://github.com/user-attachments/assets/70a7abc9-e7a3-4b48-ab6e-fff764d554df" />

### Case 14 (실패 - 보너스 번호)
<img width="766" height="391" alt="image" src="https://github.com/user-attachments/assets/7201c701-d863-4c28-b7d9-d8862e9a2ccf" />

### Case 15 (실패 - 보너스 번호)
<img width="751" height="391" alt="image" src="https://github.com/user-attachments/assets/9ccc59a7-98b9-4469-ac96-d11a69131877" />

### Case 16 (실패 - 보너스 번호)
<img width="794" height="394" alt="image" src="https://github.com/user-attachments/assets/654f421f-eed5-450b-b8b1-3c0f84410b45" />

### Case 17 (실패 - 보너스 번호)
<img width="740" height="393" alt="image" src="https://github.com/user-attachments/assets/4ae475ad-4ba8-4eb9-8fe6-2fedc24a9c64" />

---

## Path Tree

```
javascript-lotto-8
├─ node_modules
├─ .npmrc
├─ package-lock.json
├─ package.json
├─ README.md
├─ src
│  ├─ App.js
│  ├─ constants
│  │  └─ Constants.js
│  ├─ controller
│  │  └─ GameController.js
│  ├─ index.js
│  ├─ model
│  │  ├─ Game.js
│  │  └─ Lotto.js
│  ├─ utils
│  │  └─ Validator.js
│  └─ view
│     ├─ InputView.js
│     └─ OutputView.js
└─ __tests__
   ├─ ApplicationTest.js
   ├─ Game.test.js
   ├─ GameController.test.js
   ├─ InputView.test.js
   ├─ LottoIssuance.test.js
   ├─ LottoTest.js
   ├─ OutputView.test.js
   └─ Validator.test.js

```

## 시행착오 및 배운점

[[과제3]의 시행착오 및 배운점](https://wiggly-dash-83a.notion.site/3-29d4a5e03d33800592e0dcb0589869d5?pvs=74)

## 회고

> 지난 주에 이어 MVC 패턴을 적용하면서 패턴을 적용하는 개발 방법이 익숙해지고 있습니다.
> 지난 회고에서 적용해보고 싶었던 TDD 방식을 이번 개발에 적용했습니다. 버그를 미리 해결하면서 개발을 하기 때문에 더 안정적으로 과제를 수행했습니다. 그리고 리드미를 먼저 작성하고 개발을 진행하는 과정을 경험하면서 현재는 LLM 사용을 지양하는 개발을 하지만 추후에 LLM과 결합하면 높은 생산성과 안정적인 개발 방식의 장점을 모두 가져갈 수 있을 것 같다는 생각을 했습니다.

## 커밋 컨벤션
  - feat (feature) : 기능 구현
  - fix (bug fix) : 버그 수정
  - docs (documentation) : 문서 관련 사항
  - style (formatting, missing semi colons, …) : 스타일 변경 (형식, 세미콜론 누락 등)
  - refactor : 리팩토링
  - test (when adding missing tests) : 테스트
  - build : 빌드 관련 파일 수정
  - ci : CI 설정 파일 수정
  - perf : 성능 개선
  - chore (maintain) : 빌드, 패키지 관련 (업데이트 등) 혹은 그 외 자잘한 수정

## 커밋 목록 (위에서부터 최신순)

| 커밋 해시 | 타입 | 메시지 |
| :--- | :--- | :--- |
|   최신   | docs | (readme): 커밋 목록 추가 |
| 1463352 | docs | (readme): 회고 작성 |
| 28362df | docs | (readme): 배운점 노션 링크 추가 |
| bb39193 | docs | (readme): Path Tree 작성 |
| 95a0e67 | fix | (validator): 당첨 번호 중복, 보너스 번호 미입력 로직 수정 |
| 0aa6583 | docs | (readme): 테스트 케이스 작성 |
| 5775d84 | refactor | 폴더 구조 변경 |
| 5647104 | refactor | (constants): 매직 넘버와 에러 메시지 등 상수화 |
| b442133 | refactor | (validator): 유효성 검증 기능 메서드 리팩토링 |
| 14954d7 | refactor | (controller): controller 메서드 리팩토링 |
| 5108bd1 | feat | (validator): 유효성 검증 기능 생성 |
| 1542e21 | feat | (output): 에러 메시지 출력 메서드 생성 |
| a6454d1 | fix | (lotto): Set에 적합하게 size 메서드 적용 |
| 80b0ee2 | fix | (view): 출력 양식 요구 사항에 맞게 수정 |
| 3b8fed5 | feat | (app): try-catch 구문과 에러 메시지 출력 적용 |
| 0fc8428 | fix | (test): 보너스 번호가 메인 번호와 중복되지 않도록 테스트 수정 |
| 562ee20 | docs | (readme): 요구 사항 분석 수정 |
| 2fc7f43 | feat | (test): 유효성 검증 테스트 구현 |
| 7ac9be1 | feat | (lotto): 로또 중복 번호 방지 기능 추가 |
| 21fca07 | feat | (app): App.js에 controller 생성 |
| c9157fa | feat | (controller): controller 기능 구현 |
| 2adce53 | feat | (lotto): 발행 로또 오름차순 정렬 기능 추가 |
| 857a273 | fix | (game): 로또 구매 비용 형변환 및 순위 메서드 로직 수정 |
| 42eb028 | fix | (test): controller 테스트 파일 수정 |
| da353fa | feat | (test): controller 테스트 구현 |
| 5a1c4da | docs | (readme): controller Task 추가 |
| 3db2081 | fix | (test): 모킹 데이터 생성 |
| 0fb4df3 | feat | (game): 수익률 계산 기능 추가 |
| ba3d9f1 | feat | (test): 수익률 계산 테스트 구현 |
| 10bbad4 | refactor | (game): 로또 당첨 등수 기능 로직을 메서드로 분리 |
| 53d2c8a | feat | (game): 당첨 확인 기능 생성 |
| abd9271 | feat | (test): 게임 결과 테스트 구현 |
| 24d350f | feat | (output): 출력 기능 생성 |
| c0e18ea | fix | (test): result 객체 key 값 변경 |
| 377c44d | feat | (test): 출력 테스트 구현 |
| d773d77 | feat | (input): 사용자 입력 기능 생성 |
| ccbfb5d | feat | (test): 사용자 입력 테스트 구현 |
| 9892c27 | feat | (game): 금액에 맞는 로또 발행 기능 추가 |
| 0d61e21 | fix | (test): 게임에 생성된 로또 정보 저장 방식 수정 |
| b05c5fb | fix | (lotto): 잘못된 메서드 사용 수정 |
| f75ca61 | fix | (test): 모킹 함수 인자 이중 배열로 수정 |
| 5880bea | feat | (test): 로또 구매 비용에 따라 게임을 생성 |
| d32c36d | feat | (lotto): 자동 로또 발행 기능 추가 |
| e17a4e3 | refactor | (test): 테스트 기능에 따른 파일명 변경 |
| 306e275 | feat | (test): 로또 자동 발행에 대한 테스트 추가 |
| 807a28e | docs | (readme): 수동 로또 발행 기능 Task 완료 처리 |
| 8fed0fb | fix | (test): 객체의 값 비교를 위해 toEqual로 변경 |
| 5d8e5cd | feat | (lotto): Lotto 클래스에 getNumbers 메서드 추가 |
| 83d0b59 | feat | (test): 수동 로또 발행 테스트 생성 |
| 153d577 | docs | (readme): 요구 사항 분석 및 기능 목록 README 작성 |
| 9031554 | build | update dependencies and node engine version |
| 94601f6 | feat | setup project |