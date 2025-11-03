# javascript-lotto-precourse

## 기능 요구사항 분석

- 로또 번호: 1~45 범위의 중복되지 않는 6개 숫자
- 로또 가격: 1,000원
- 당첨 등수: 1등~5등 (일치 개수에 따라)

## 구현 완료 기능

### 1. 입력 기능 (`InputView.js`)

- [x] 구입 금액 입력받기
- [x] 당첨 번호 입력받기
- [x] 보너스 번호 입력받기

### 2. 입력 검증 기능 (`Validator.js`)

#### `Input(input)` - 구입 금액 검증

- [x] 빈 값 검증
- [x] 숫자 타입 검증
- [x] 0원 초과 검증
- [x] 1,000원 단위 검증

#### `WinningNumbers(numbers)` - 당첨 번호 검증

- [x] 6개의 숫자인지 검증
- [x] 모두 숫자인지 검증
- [x] 1~45 범위인지 검증
- [x] 중복 없는지 검증

#### `BonusNumber(bonusNumber, winningNumbers)` - 보너스 번호 검증

- [x] 숫자 타입 검증
- [x] 1~45 범위인지 검증
- [x] 당첨 번호와 중복되지 않는지 검증

### 3. 로또 도메인 (`Lotto.js`)

- [x] 로또 번호 6개 검증
- [x] 중복 번호 검증
- [x] `countMatches(winningNumbers)`: 당첨 번호와 일치하는 개수 계산
- [x] `hasBonus(bonusNumber)`: 보너스 번호 포함 여부 확인

### 4. 로또 발행 (`LottoMachine.js`)

- [x] `generateLottos(purchaseAmount)`
  - 구입 금액 / 1,000으로 발행 개수 계산
  - `Random.pickUniqueNumbersInRange(1, 45, 6)`로 번호 생성
  - 생성된 번호를 오름차순 정렬
  - Lotto 인스턴스 생성 및 저장
  - 발행된 로또 번호 즉시 출력

### 5. 당첨 확인 및 통계 (`RankCalculator.js`)

- [x] `calculateResults(lottoNumbers, winningNumbers, bonusNumber)`
  - 각 로또의 일치 개수 계산
  - 보너스 번호 일치 여부 확인
  - 등수 판정 (3개 미만은 낙첨 처리)
  - 등수별 당첨 개수 집계
- [x] `determineRank(matchCount, hasBonus)`
  - 6개 일치 → 1등
  - 5개 일치 + 보너스 → 2등
  - 5개 일치 → 3등
  - 4개 일치 → 4등
  - 3개 일치 → 5등
  - 그 외 → null (낙첨)

### 6. 결과 출력 (`OutputView.js`)

- [x] `printResults(rankCounts, purchaseAmount)`
  - 당첨 통계 헤더 및 구분선 출력
  - 5등부터 1등까지 당첨 개수 출력
  - 총 당첨 금액 계산
  - 수익률 계산 및 출력 (소수점 첫째 자리까지)

### 7. 상수 관리 (`Constants.js`)

- [x] `INPUT_PROMPTS`: 입력 프롬프트 메시지
- [x] `OUTPUT_MESSAGES`: 출력 메시지 템플릿
- [x] `LOTTO_CONFIG`: 로또 설정값 (최소/최대 번호, 개수, 가격)
- [x] `RANK`: 등수 상수
- [x] `PRIZES`: 등수별 상금

### 8. 애플리케이션 진입점 (`App.js`)

- [x] 전체 프로그램 흐름 제어
- [x] try-catch를 통한 예외 처리
- [x] 각 단계별 모듈 호출 및 데이터 전달
