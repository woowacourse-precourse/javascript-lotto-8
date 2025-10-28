import LottoMatcher from '../service/LottoMatcher.js';
import Lotto from '../domain/Lotto.js';
import WinningNumbers from '../domain/WinningNumbers.js';
import {
  compareFunctions,
  formatResults,
  printResults,
  saveResultsToFile,
} from '../../../packages/performance-utils/index.js';
import path from 'path';
import { fileURLToPath } from 'url';
import { MissionUtils } from '@woowacourse/mission-utils';

/**
 * 절대 경로 변수
 */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const resultsDir = path.join(__dirname, 'results');

/**
 * 로또 매칭 성능 테스트를 위한 입력 데이터
 */
const testCases = [
  {
    lotto: [1, 2, 3, 4, 5, 6],
    winning: [1, 2, 3, 4, 5, 6],
    bonus: 7,
    description: 'Perfect Match (6개 일치)',
  },
  {
    lotto: [1, 2, 3, 4, 5, 10],
    winning: [1, 2, 3, 4, 5, 6],
    bonus: 10,
    description: '5개 일치 + 보너스',
  },
  {
    lotto: [1, 2, 3, 4, 5, 10],
    winning: [1, 2, 3, 4, 5, 6],
    bonus: 7,
    description: '5개 일치',
  },
  {
    lotto: [1, 2, 3, 4, 10, 11],
    winning: [1, 2, 3, 4, 5, 6],
    bonus: 7,
    description: '4개 일치',
  },
  {
    lotto: [1, 2, 3, 10, 11, 12],
    winning: [1, 2, 3, 4, 5, 6],
    bonus: 7,
    description: '3개 일치',
  },
  {
    lotto: [10, 11, 12, 13, 14, 15],
    winning: [1, 2, 3, 4, 5, 6],
    bonus: 7,
    description: 'No Match (0개 일치)',
  },
];

/**
 * 투포인터 방식으로 일치 개수를 계산합니다.
 * @param {Lotto} lotto - 비교할 로또
 * @param {WinningNumbers} winningNumbers - 당첨 번호
 * @returns {number} 일치하는 번호 개수
 */
function countMatchesWithTwoPointer(lotto, winningNumbers) {
  const lottoNums = lotto.numbers;
  const winningNums = winningNumbers.winningNumbers;

  let count = 0;
  let i = 0;
  let j = 0;

  while (i < lottoNums.length && j < winningNums.length) {
    if (lottoNums[i] === winningNums[j]) {
      count++;
      i++;
      j++;
    } else if (lottoNums[i] < winningNums[j]) {
      i++;
    } else {
      j++;
    }
  }

  return count;
}

/**
 * Set 방식으로 일치 개수를 계산합니다.
 * @param {Lotto} lotto - 비교할 로또
 * @param {WinningNumbers} winningNumbers - 당첨 번호
 * @returns {number} 일치하는 번호 개수
 */
function countMatchesWithSet(lotto, winningNumbers) {
  const lottoSet = new Set(lotto.numbers);
  const winningNums = winningNumbers.winningNumbers;

  return winningNums.filter((num) => lottoSet.has(num)).length;
}

/**
 * 로또 매칭 성능을 비교합니다.
 * TwoPointer, Set 두 가지 방식을 비교합니다.
 * @param {Object} testCase - 테스트 케이스
 * @param {number[]} testCase.lotto - 로또 번호
 * @param {number[]} testCase.winning - 당첨 번호
 * @param {number} testCase.bonus - 보너스 번호
 * @param {string} testCase.description - 테스트 설명
 * @returns {string} 포맷팅된 성능 비교 결과
 */
function testMatchingPerformance({ lotto, winning, bonus, description }) {
  const lottoObj = new Lotto(lotto);
  const winningObj = new WinningNumbers(winning, bonus);

  const testCases = [
    {
      name: 'Two Pointer',
      fn: countMatchesWithTwoPointer,
      args: [lottoObj, winningObj],
    },
    {
      name: 'Set',
      fn: countMatchesWithSet,
      args: [lottoObj, winningObj],
    },
  ];

  const results = compareFunctions(testCases, 100000);
  return formatResults(results, `Lotto Matching - ${description}`);
}

/**
 * 전체 성능 테스트를 실행하고 결과를 파일로 저장합니다.
 * - 각 테스트 케이스별 매칭 성능 비교 (6가지)
 * - 결과를 타임스탬프 파일로 저장
 */
function runAllTests() {
  MissionUtils.Console.print(
    '\nLotto 매칭 알고리즘의 퍼포먼스 테스트가 진행 중입니다...\n'
  );

  let fullReport = generateReportHeader();
  fullReport += runMatchingTests();

  const savedPath = saveResultsToFile(fullReport, resultsDir);
  MissionUtils.Console.print(`모든 테스트가 완료되었습니다.\n`);
  MissionUtils.Console.print(`결과: ${savedPath}\n`);
}

/**
 * 성능 테스트 리포트의 헤더를 생성합니다.
 * @returns {string} 리포트 헤더 문자열
 */
function generateReportHeader() {
  let fullReport = '';
  fullReport += `Lotto Matching Performance Test Report\n`;
  fullReport += `Generated at: ${new Date().toLocaleString()}\n`;
  fullReport += '='.repeat(60) + '\n';
  return fullReport;
}

/**
 * 매칭 성능 테스트를 모든 케이스에 대해 실행하고 결과를 반환합니다.
 * @returns {string} 모든 매칭 테스트 결과
 */
function runMatchingTests() {
  let results = '';

  testCases.forEach((testCase) => {
    const result = testMatchingPerformance(testCase);
    printResults(result);
    results += result;
  });

  return results;
}

runAllTests();
