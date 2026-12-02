const test = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const calculateResult = require('../utils/calculateResult');

test('calculateResult returns a review snapshot for correct, incorrect, and unanswered questions', () => {
  const questions = [
    {
      _id: new mongoose.Types.ObjectId(),
      question: 'Which number is even?',
      options: ['1', '2', '3', '5'],
      correctAnswer: '2',
      explanation: 'Two is divisible by two.',
      marks: 2,
    },
    {
      _id: new mongoose.Types.ObjectId(),
      question: 'Which number is odd?',
      options: ['2', '4', '5', '6'],
      correctAnswer: '5',
      explanation: '',
      marks: 1,
    },
    {
      _id: new mongoose.Types.ObjectId(),
      question: 'Select the answer',
      options: ['A', 'B', 'C', 'D'],
      correctAnswer: 'A',
      marks: 1,
    },
  ];
  const answers = {
    [questions[0]._id.toString()]: '2',
    [questions[1]._id.toString()]: '4',
  };

  const result = calculateResult(questions, answers, 30);

  assert.equal(result.correctAnswers, 1);
  assert.equal(result.wrongAnswers, 1);
  assert.equal(result.unanswered, 1);
  assert.deepEqual(
    result.questionReview.map(({ submittedAnswer, correctAnswer }) => ({
      submittedAnswer,
      correctAnswer,
    })),
    [
      { submittedAnswer: '2', correctAnswer: '2' },
      { submittedAnswer: '4', correctAnswer: '5' },
      { submittedAnswer: null, correctAnswer: 'A' },
    ],
  );
  assert.equal(result.questionReview[0].explanation, 'Two is divisible by two.');
  assert.deepEqual(result.questionReview[0].options, questions[0].options);
});
