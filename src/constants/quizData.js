export const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "Яка столиця України?",
    options: [
      { id: "a", text: "Львів" },
      { id: "b", text: "Київ" },
      { id: "c", text: "Одеса" },
      { id: "d", text: "Харків" },
    ],
    correctAnswer: "b",
  },
  {
    id: 2,
    question: "Який найбільший океан на Землі?",
    options: [
      { id: "a", text: "Атлантичний" },
      { id: "b", text: "Індійський" },
      { id: "c", text: "Тихий" },
      { id: "d", text: "Північний Льодовитий" },
    ],
    correctAnswer: "c",
  },
];

export const STORAGE_KEY = "quiz-state";
