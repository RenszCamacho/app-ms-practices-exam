import { CheckCircle, XCircle } from "lucide-react";
import type { Question } from "../types";

type Props = {
  option: string;
  index: number;
  selectedAnswer: number | null;
  showFeedback: boolean;
  question: Question;
  onSelect: (i: number) => void;
};

export default function OptionButton({
  option,
  index,
  selectedAnswer,
  showFeedback,
  question,
  onSelect,
}: Props) {
  const isSelected = selectedAnswer === index;
  const showCorrect = showFeedback && index === question.correct;
  const showIncorrect =
    showFeedback && isSelected && selectedAnswer !== question.correct;

  return (
    <button
      type="button"
      onClick={() => onSelect(index)}
      disabled={showFeedback}
      className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
        showCorrect
          ? "border-green-500 bg-green-50"
          : showIncorrect
          ? "border-red-500 bg-red-50"
          : isSelected
          ? "border-indigo-600 bg-indigo-50"
          : "border-gray-200 hover:border-indigo-300 hover:bg-gray-50"
      } ${showFeedback ? "cursor-not-allowed" : "cursor-pointer"}`}
    >
      <div className="flex items-center justify-between">
        <span className="text-gray-800">{option}</span>
        {showCorrect && <CheckCircle className="w-5 h-5 text-green-500" />}
        {showIncorrect && <XCircle className="w-5 h-5 text-red-500" />}
      </div>
    </button>
  );
}
