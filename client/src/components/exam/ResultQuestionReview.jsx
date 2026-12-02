import React from "react";

const ResultQuestionReview = ({ questions = [] }) => {
  if (questions.length === 0) {
    return (
      <section className="mt-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900">Answer Review</h2>
        <p className="mt-2 text-sm text-gray-600">
          Question-by-question review is unavailable for this result.
        </p>
      </section>
    );
  }

  return (
    <section className="mt-6">
      <h2 className="mb-4 text-lg font-semibold text-gray-900">
        Answer Review
      </h2>
      <div className="space-y-4">
        {questions.map((item, index) => {
          const isCorrect = item.submittedAnswer === item.correctAnswer;

          return (
            <article
              key={item.questionId || index}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h3 className="font-semibold leading-6 text-gray-900">
                  {index + 1}. {item.question}
                </h3>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    isCorrect
                      ? "bg-green-100 text-green-800"
                      : item.submittedAnswer
                        ? "bg-red-100 text-red-800"
                        : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {isCorrect
                    ? "Correct"
                    : item.submittedAnswer
                      ? "Incorrect"
                      : "Unanswered"}
                </span>
              </div>

              <ul className="mt-4 space-y-2">
                {item.options.map((option, optionIndex) => {
                  const isSelected = item.submittedAnswer === option;
                  const isAnswer = item.correctAnswer === option;

                  return (
                    <li
                      key={`${item.questionId || index}-${optionIndex}`}
                      className={`rounded-lg border px-4 py-3 text-sm ${
                        isAnswer
                          ? "border-green-300 bg-green-50 text-green-900"
                          : isSelected
                            ? "border-red-300 bg-red-50 text-red-900"
                            : "border-gray-200 text-gray-700"
                      }`}
                    >
                      <span>{option}</span>
                      {isAnswer && (
                        <span className="ml-2 font-semibold">
                          Correct answer
                        </span>
                      )}
                      {isSelected && (
                        <span className="ml-2 font-semibold">
                          Your answer
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>

              {!item.submittedAnswer && (
                <p className="mt-3 text-sm text-amber-800">
                  You did not answer this question.
                </p>
              )}
              {item.explanation && (
                <p className="mt-4 border-t border-gray-100 pt-4 text-sm leading-6 text-gray-600">
                  <span className="font-semibold text-gray-800">
                    Explanation:{" "}
                  </span>
                  {item.explanation}
                </p>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default ResultQuestionReview;
