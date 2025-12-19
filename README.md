# 🎯 Міні-квіз (Mini Quiz)

An interactive quiz application built with React and Vite. The quiz features questions in Ukrainian with real-time answer validation, progress tracking, and persistent state management.

![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=flat&logo=react)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?style=flat&logo=vite)
![License](https://img.shields.io/badge/License-MIT-green.svg)

## ✨ Features

- **Interactive Quiz Flow** — Multi-step quiz with smooth transitions between questions
- **Real-time Validation** — Instant feedback showing correct/incorrect answers after selection
- **Progress Tracking** — Visual progress bar indicating quiz completion status
- **Email Collection** — Form with validation for collecting user emails before showing results
- **Detailed Results** — Comprehensive results page with score, percentage, and answer breakdown
- **Persistent State** — Quiz progress saved to localStorage, allowing users to continue where they left off
- **Responsive Design** — Modern UI with animated background decorations

## 🛠️ Tech Stack

- **React 19** — UI library with hooks
- **Vite 7** — Fast build tool and dev server
- **CSS** — Custom styling with modern CSS features
- **ESLint** — Code quality and consistency

## 📁 Project Structure

```
quiz/
├── src/
│   ├── components/
│   │   ├── EmailForm/      # Email collection form with validation
│   │   ├── Question/       # Quiz question display with options
│   │   └── Results/        # Results page with score breakdown
│   ├── constants/
│   │   ├── quizData.js     # Quiz questions and answers
│   │   └── textConsts.js   # Ukrainian UI text constants
│   ├── hooks/
│   │   └── useLocalStorage.js  # Custom hook for persistent state
│   ├── App.jsx             # Main application component
│   ├── App.css             # Application styles
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles
├── index.html
├── package.json
├── vite.config.js
└── eslint.config.js
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd quiz
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## 📜 Available Scripts

| Command           | Description                        |
| ----------------- | ---------------------------------- |
| `npm run dev`     | Start development server with HMR  |
| `npm run build`   | Build for production               |
| `npm run preview` | Preview production build locally   |
| `npm run lint`    | Run ESLint for code quality checks |

## 🎮 How It Works

1. **Quiz Phase** — Users answer multiple-choice questions one at a time
2. **Answer Feedback** — After selecting an answer, the correct answer is highlighted
3. **Email Phase** — After completing all questions, users enter their email
4. **Results Phase** — Final score displayed with a breakdown of all answers

### State Management

The application uses a custom `useLocalStorage` hook to persist quiz state across sessions:

```javascript
const [state, setState] = useLocalStorage("quiz-state", {
  step: "quiz",
  currentQuestion: 0,
  answers: [],
  email: "",
});
```

## 🌐 Localization

All UI text is stored in `src/constants/textConsts.js` for easy translation and maintenance. Currently, the application is in **Ukrainian** (Українська).

## 📝 Adding Questions

To add new questions, edit `src/constants/quizData.js`:

```javascript
{
  id: 3,
  question: "Your question here?",
  options: [
    { id: "a", text: "Option A" },
    { id: "b", text: "Option B" },
    { id: "c", text: "Option C" },
    { id: "d", text: "Option D" },
  ],
  correctAnswer: "b",
}
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
