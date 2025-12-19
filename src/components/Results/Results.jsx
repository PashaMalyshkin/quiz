import { TEXT } from "../../constants/textConsts";
import { QUIZ_QUESTIONS } from "../../constants/quizData";
import "./Results.css";

export const Results = ({ email, answers, onRestart }) => {
  const correctCount = answers.filter(({ isCorrect }) => isCorrect).length;
  const totalQuestions = QUIZ_QUESTIONS.length;
  const percentage = Math.round((correctCount / totalQuestions) * 100);

  const getAnswerText = (questionId, answerId) => {
    const question = QUIZ_QUESTIONS.find(({ id }) => id === questionId);
    return question?.options.find(({ id }) => id === answerId)?.text || "";
  };

  return (
    <div className="results-container">
      <div className="results-header">
        <div className="trophy-icon">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
            <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
            <path d="M4 22h16" />
            <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
            <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
            <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
          </svg>
        </div>

        <h2 className="results-title">{TEXT.resultsTitle}</h2>

        <div className="score-circle">
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" className="score-bg" />
            <circle
              cx="50"
              cy="50"
              r="45"
              className="score-fill"
              style={{
                strokeDasharray: `${percentage * 2.83} 283`,
                strokeDashoffset: 0,
              }}
            />
          </svg>
          <div className="score-text">
            <span className="score-number">
              {correctCount}/{totalQuestions}
            </span>
            <span className="score-label">{TEXT.correct.toLowerCase()}</span>
          </div>
        </div>
      </div>

      <div className="results-info">
        <div className="info-card email-card">
          <span className="info-label">{TEXT.yourEmail}</span>
          <span className="info-value">{email}</span>
        </div>

        <div className="answers-section">
          <h3 className="answers-title">{TEXT.yourAnswers}</h3>

          {answers.map(
            ({
              questionId,
              question,
              selectedAnswer,
              correctAnswer,
              isCorrect,
            }) => (
              <div
                key={questionId}
                className={`answer-card ${isCorrect ? "correct" : "incorrect"}`}
              >
                <div className="answer-status">
                  {isCorrect ? (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                    >
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  )}
                </div>
                <div className="answer-content">
                  <span className="answer-question">{question}</span>
                  <span className="answer-value">
                    {getAnswerText(questionId, selectedAnswer)}
                    {!isCorrect && (
                      <span className="correct-answer">
                        ({TEXT.correct}:{" "}
                        {getAnswerText(questionId, correctAnswer)})
                      </span>
                    )}
                  </span>
                </div>
              </div>
            )
          )}
        </div>
      </div>

      <button className="restart-button" onClick={onRestart}>
        {TEXT.restartButton}
      </button>
    </div>
  );
};
