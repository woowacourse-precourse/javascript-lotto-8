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
 * 로또 정렬 성능 테스트를 위한 입력 데이터
 */
const testInputs = {
  ascending: [1, 2, 3, 4, 5, 6],
  descending: [45, 44, 43, 42, 41, 40],
  random: [8, 21, 23, 41, 42, 43],
  scattered: [20, 15, 10, 5, 1, 30],
};

/**
 * 기본 sort() 메서드를 사용한 정렬
 * @param {number[]} numbers - 정렬할 번호 배열
 * @returns {number[]} 정렬된 배열
 */
function sortWithBuiltIn(numbers) {
  return [...numbers].sort((a, b) => a - b);
}

/**
 * 삽입 정렬을 사용한 정렬
 * @param {number[]} numbers - 정렬할 번호 배열
 * @returns {number[]} 정렬된 배열
 */
function sortWithInsertion(numbers) {
  const sorted = [...numbers];
  for (let i = 1; i < sorted.length; i++) {
    const current = sorted[i];
    let j = i - 1;

    while (j >= 0 && sorted[j] > current) {
      sorted[j + 1] = sorted[j];
      j--;
    }
    sorted[j + 1] = current;
  }
  return sorted;
}

/**
 * 카운팅 정렬을 사용한 정렬
 * 1~45 범위의 숫자에 최적화되어 있습니다.
 * @param {number[]} numbers - 정렬할 번호 배열
 * @returns {number[]} 정렬된 배열
 */
function sortWithCounting(numbers) {
  const counts = new Array(46).fill(0);
  const result = [];

  numbers.forEach((num) => {
    counts[num]++;
  });

  for (let i = 1; i <= 45; i++) {
    for (let j = 0; j < counts[i]; j++) {
      result.push(i);
    }
  }

  return result;
}

/**
 * 로또 정렬 성능을 비교합니다.
 * BuiltIn, Insertion, Counting 세 가지 방식을 100,000회 반복 실행
 * @param {string} testName - 테스트 케이스 이름
 * @param {number[]} input - 정렬할 번호 배열
 * @returns {string} 포맷팅된 성능 비교 결과
 */
function testSortPerformance(testName, input) {
  const testCases = [
    {
      name: 'BuiltIn (sort)',
      fn: sortWithBuiltIn,
      args: [input],
    },
    {
      name: 'Insertion Sort',
      fn: sortWithInsertion,
      args: [input],
    },
    {
      name: 'Counting Sort',
      fn: sortWithCounting,
      args: [input],
    },
  ];

  const results = compareFunctions(testCases, 100000);
  return formatResults(results, `Lotto Sort - ${testName}`);
}

/**
 * 전체 성능 테스트를 실행하고 결과를 파일로 저장합니다.
 * - 각 테스트 케이스별 정렬 성능 비교 (4가지)
 * - 결과를 타임스탬프 파일로 저장
 */
function runAllTests() {
  MissionUtils.Console.print(
    '\nLotto 정렬 알고리즘의 퍼포먼스 테스트가 진행 중입니다...\n'
  );

  let fullReport = generateReportHeader();
  fullReport += runSortTests();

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
  fullReport += `Lotto Sort Performance Test Report\n`;
  fullReport += `Generated at: ${new Date().toLocaleString()}\n`;
  fullReport += '='.repeat(60) + '\n';
  return fullReport;
}

/**
 * 정렬 성능 테스트를 모든 케이스에 대해 실행하고 결과를 반환합니다.
 * @returns {string} 모든 정렬 테스트 결과
 */
function runSortTests() {
  let results = '';

  const testCases = [
    { name: 'Ascending', data: testInputs.ascending },
    { name: 'Descending', data: testInputs.descending },
    { name: 'Random', data: testInputs.random },
    { name: 'Scattered', data: testInputs.scattered },
  ];

  testCases.forEach(({ name, data }) => {
    const result = testSortPerformance(name, data);
    printResults(result);
    results += result;
  });

  return results;
}

runAllTests();
