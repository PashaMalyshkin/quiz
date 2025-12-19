import { useState } from "react";
import { TEXT } from "../../constants/textConsts";
import "./EmailForm.css";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateEmail = (value) => {
  return emailRegex.test(value);
};

export const EmailForm = ({ onSubmit }) => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isTouched, setIsTouched] = useState(false);

  const handleChange = (e) => {
    const { value } = e.target;
    setEmail(value);

    isTouched && setError(validateEmail(value) ? "" : TEXT.emailError);
  };

  const handleBlur = () => {
    setIsTouched(true);
    setError(validateEmail(email) ? "" : TEXT.emailError);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      setError(TEXT.emailError);
      setIsTouched(true);
      return;
    }

    onSubmit(email);
  };

  return (
    <div className="email-container">
      <div className="email-icon">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      </div>

      <h2 className="email-title">{TEXT.emailFormTitle}</h2>

      <form className="email-form" onSubmit={handleSubmit}>
        <div className="input-wrapper">
          <input
            type="email"
            value={email}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder={TEXT.emailPlaceholder}
            className={`email-input ${error && isTouched ? "has-error" : ""}`}
            autoComplete="email"
          />
          {error && isTouched && <span className="error-message">{error}</span>}
        </div>

        <button type="submit" className="submit-button">
          {TEXT.submitButton}
        </button>
      </form>
    </div>
  );
};
