import { useState } from "react";
import type { Answer, Question } from "../types";

const useQuiz = ({ questions = [] }: { questions: Question[] }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [examComplete, setExamComplete] = useState(false);

  const handleAnswerSelect = (index: number) => {
    if (!showFeedback) setSelectedAnswer(index);
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) return;
    setShowFeedback(true);
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = {
      selected: selectedAnswer,
      correct: questions[currentQuestion].correct,
    };
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      setExamComplete(true);
    }
  };

  const resetExam = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setAnswers([]);
    setExamComplete(false);
  };
  return {
    currentQuestion,
    selectedAnswer,
    showFeedback,
    answers,
    examComplete,
    handleAnswerSelect,
    handleSubmit,
    handleNext,
    resetExam,
  };
};

export default useQuiz;
