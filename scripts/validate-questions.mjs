import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const bankPath = resolve(__dirname, '../src/data/mockExams.ts');
const content = readFileSync(bankPath, 'utf8');

const marker = 'export const MOCK_EXAMS: MockExamDefinition[] = ';
const startIdx = content.indexOf(marker);
if (startIdx === -1) {
  console.error('Could not locate MOCK_EXAMS declaration in mockExams.ts');
  process.exit(1);
}

let jsonPart = content.slice(startIdx + marker.length).trim();
if (jsonPart.endsWith(';')) {
  jsonPart = jsonPart.slice(0, -1).trim();
}

const mocks = JSON.parse(jsonPart);

if (!Array.isArray(mocks) || mocks.length < 10) {
  console.error(`Expected >= 10 mock exams, found ${mocks.length}`);
  process.exit(1);
}

const seenIds = new Set();
const seenSources = new Set();
const seenQuestions = new Set();
let totalQuestions = 0;

for (const mock of mocks) {
  if (!mock.id || !mock.title || !Array.isArray(mock.questions)) {
    console.error(`Malformed mock object: ${JSON.stringify(mock)}`);
    process.exit(1);
  }
  if (mock.questions.length !== mock.questionCount) {
    console.error(`${mock.id}: questionCount mismatch (${mock.questionCount} vs ${mock.questions.length})`);
    process.exit(1);
  }
  for (const q of mock.questions) {
    totalQuestions += 1;
    if (seenIds.has(q.id)) {
      console.error(`Duplicate question ID: ${q.id}`);
      process.exit(1);
    }
    seenIds.add(q.id);

    if (seenSources.has(q.sourceQuestionNumber)) {
      console.error(`Duplicate sourceQuestionNumber: ${q.sourceQuestionNumber}`);
      process.exit(1);
    }
    seenSources.add(q.sourceQuestionNumber);

    if (!q.question || q.question.length < 15) {
      console.error(`Empty or short question in ${q.id}`);
      process.exit(1);
    }
    seenQuestions.add(q.question);

    const expectedOptLen = q.type === 'multiple' ? 5 : 4;
    if (!Array.isArray(q.options) || q.options.length !== expectedOptLen) {
      console.error(`${q.id}: expected ${expectedOptLen} options, got ${q.options?.length}`);
      process.exit(1);
    }
    const lowerOpts = new Set(q.options.map((o) => o.trim().toLowerCase()));
    if (lowerOpts.size !== q.options.length) {
      console.error(`${q.id}: duplicate option text detected`);
      process.exit(1);
    }

    const expectedCorrectLen = q.selectCount;
    if (!Array.isArray(q.correctIndices) || q.correctIndices.length !== expectedCorrectLen) {
      console.error(`${q.id}: expected ${expectedCorrectLen} correct indices, got ${q.correctIndices?.length}`);
      process.exit(1);
    }
    for (const idx of q.correctIndices) {
      if (idx < 0 || idx >= q.options.length) {
        console.error(`${q.id}: out of bounds correctIndex ${idx}`);
        process.exit(1);
      }
    }
    if (!q.explanation || q.explanation.length < 5) {
      console.error(`${q.id}: missing explanation`);
      process.exit(1);
    }
  }
}

console.log(
  `Validation PASSED: ${mocks.length} mock tests (${mocks
    .slice(0, 10)
    .map((m) => m.questionCount)
    .join('+')} + ${mocks[10]?.questionCount ?? 0} = ${totalQuestions} unique questions, 0 duplicates).`
);
