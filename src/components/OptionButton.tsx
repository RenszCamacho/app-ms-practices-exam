import { CheckCircle, XCircle } from "lucide-react";
import type { Question } from "../types";

type Props = {
  option: string;
  index: number;
  selectedAnswer: number | null;
  showFeedback: boolean;
  question: Question;
  onSelect: (i: number) => void;
  isDark?: boolean;
};

export default function OptionButton({
  option,
  index,
  selectedAnswer,
  showFeedback,
  question,
  onSelect,
  isDark = false,
}: Props) {
  const isSelected = selectedAnswer === index;
  const showCorrect = showFeedback && index === question.correct;
  const showIncorrect =
    showFeedback && isSelected && selectedAnswer !== question.correct;

  const base = isDark
    ? "w-full p-4 text-left rounded-lg border-2 transition-all"
    : "w-full p-4 text-left rounded-lg border-2 transition-all";

  const defaultClasses = isDark
    ? "border-gray-600 hover:border-indigo-400 hover:bg-gray-700 text-gray-100"
    : "border-gray-200 hover:border-indigo-300 hover:bg-gray-50 text-gray-800";

  const selectedClasses = isDark
    ? "border-indigo-500 bg-indigo-800/30 text-gray-100"
    : "border-indigo-600 bg-indigo-50";

  const correctClasses = isDark
    ? "border-green-500 bg-green-900/30 text-green-300"
    : "border-green-500 bg-green-50";

  const incorrectClasses = isDark
    ? "border-red-500 bg-red-900/30 text-red-300"
    : "border-red-500 bg-red-50";

  return (
    <button
      type="button"
      onClick={() => onSelect(index)}
      disabled={showFeedback}
      className={`${base} ${showCorrect
          ? correctClasses
          : showIncorrect
            ? incorrectClasses
            : isSelected
              ? selectedClasses
              : defaultClasses
        } ${showFeedback ? "cursor-not-allowed" : "cursor-pointer"}`}
    >
      <div className="flex items-center justify-between">
        <span>{option}</span>
        {showCorrect && <CheckCircle className="w-5 h-5 text-green-500" />}
        {showIncorrect && <XCircle className="w-5 h-5 text-red-500" />}
      </div>
    </button>
  );
}
