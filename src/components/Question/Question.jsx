import { useState } from "react";
import { TEXT } from "../../constants/textConsts";
import { QUIZ_QUESTIONS } from "../../constants/quizData";
import "./Question.css";

export const Question = ({ currentQuestion, onAnswer, totalQuestions }) => {
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const { question, options, correctAnswer, id } =
    QUIZ_QUESTIONS[currentQuestion];

  const handleOptionClick = (optionId) => {
    if (showResult) return;

    setSelectedAnswer(optionId);
    setShowResult(true);
  };

  const handleNext = () => {
    onAnswer({
      questionId: id,
      question,
      selectedAnswer,
      correctAnswer,
      isCorrect: selectedAnswer === correctAnswer,
    });
    setSelectedAnswer(null);
    setShowResult(false);
  };

  const getOptionClass = (optionId) => {
    if (!showResult) return selectedAnswer === optionId ? "selected" : "";

    return optionId === correctAnswer
      ? "correct"
      : optionId === selectedAnswer
      ? "incorrect"
      : "";
  };

  return (
    <div className="question-container">
      <div className="question-header">
        <span className="question-progress">
          {TEXT.questionLabel} {currentQuestion + 1} {TEXT.of} {totalQuestions}
        </span>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${((currentQuestion + 1) / totalQuestions) * 100}%`,
            }}
          />
        </div>
      </div>

      <h2 className="question-text">{question}</h2>

      <div className="options-container">
        {options.map(({ id, text }) => (
          <button
            key={id}
            className={`option-button ${getOptionClass(id)}`}
            onClick={() => handleOptionClick(id)}
            disabled={showResult}
          >
            <span className="option-letter">{id.toUpperCase()}</span>
            <span className="option-text">{text}</span>
          </button>
        ))}
      </div>

      {showResult && (
        <button className="next-button" onClick={handleNext}>
          {TEXT.nextButton}
        </button>
      )}
    </div>
  );
};
