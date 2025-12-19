import { Question } from "./components/Question/Question";
import { EmailForm } from "./components/EmailForm/EmailForm";
import { Results } from "./components/Results/Results";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { QUIZ_QUESTIONS, STORAGE_KEY } from "./constants/quizData";
import { TEXT } from "./constants/textConsts";
import "./App.css";

const INITIAL_STATE = {
  step: "quiz",
  currentQuestion: 0,
  answers: [],
  email: "",
};

const App = () => {
  const [state, setState] = useLocalStorage(STORAGE_KEY, INITIAL_STATE);
  const { step, currentQuestion, answers, email } = state;
  const totalQuestions = QUIZ_QUESTIONS.length;

  const handleAnswer = (answer) => {
    const newAnswers = [...answers, answer];
    const isLastQuestion = currentQuestion >= totalQuestions - 1;

    setState({
      ...state,
      answers: newAnswers,
      currentQuestion: isLastQuestion ? currentQuestion : currentQuestion + 1,
      step: isLastQuestion ? "email" : "quiz",
    });
  };

  const handleEmailSubmit = (submittedEmail) => {
    setState({
      ...state,
      email: submittedEmail,
      step: "results",
    });
  };

  const handleRestart = () => {
    setState(INITIAL_STATE);
  };

  const steps = {
    quiz: (
      <Question
        key={currentQuestion}
        currentQuestion={currentQuestion}
        totalQuestions={totalQuestions}
        onAnswer={handleAnswer}
      />
    ),
    email: <EmailForm onSubmit={handleEmailSubmit} />,
    results: (
      <Results email={email} answers={answers} onRestart={handleRestart} />
    ),
  };

  return (
    <div className="app">
      <div className="background-decoration">
        <div className="circle circle-1" />
        <div className="circle circle-2" />
        <div className="circle circle-3" />
      </div>

      <div className="quiz-card">
        <header className="quiz-header">
          <h1 className="quiz-title">{TEXT.quizTitle}</h1>
        </header>

        <main className="quiz-content">{steps[step]}</main>
      </div>
    </div>
  );
};

export default App;
