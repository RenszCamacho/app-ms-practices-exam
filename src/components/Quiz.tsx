import {
  default as questions,
  default as questionsData,
} from "../data/04-data.json";
import useQuiz from "../hooks/useQuiz";
import type { Question } from "../types";
import OptionButton from "./OptionButton";
import Result from "./Result";

type Props = {
  theme: "light" | "dark";
  onToggle: () => void;
};

export default function Quiz({ theme, onToggle }: Props) {
  const isDark = theme === "dark";

  const {
    currentQuestion,
    selectedAnswer,
    showFeedback,
    answers,
    examComplete,
    handleAnswerSelect,
    handleSubmit,
    handleNext,
    resetExam,
  } = useQuiz({ questions: questionsData as Question[] });

  if (examComplete)
    return (
      <Result questions={questions} answers={answers} onReset={resetExam} theme={theme} />
    );

  const question = questions[currentQuestion];
  const isCorrect = selectedAnswer === question.correct;

  return (
    <div
      className={`min-h-screen p-30 ${isDark ? "bg-gray-900 text-gray-100" : "bg-gradient-to-br from-blue-50 to-indigo-100"}`}
    >
      <div className="max-w-4xl mx-auto">
        <div
          className={`rounded-lg shadow-xl p-8 mb-6 ${isDark ? "bg-gray-800" : "bg-white"}`}
        >
          <div className="flex items-center justify-between mb-6">
            <h1 className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-800"}`}>
              Examen de Práctica AI-900
            </h1>

            <div className="flex items-center gap-4">
              <div className={`text-sm font-semibold ${isDark ? "text-gray-300" : "text-gray-600"}`}>
                Pregunta {currentQuestion + 1} de {questions.length}
              </div>

              <button
                type="button"
                onClick={onToggle}
                aria-label="Cambiar tema"
                className={`inline-flex cursor-pointer items-center gap-2 px-3 py-1 rounded-full text-sm transition ${isDark ? "bg-gray-700 text-gray-100 hover:bg-gray-600" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
              >
                {isDark ? "🌙 Oscuro" : "☀️ Claro"}
              </button>
            </div>
          </div>

          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className={`text-xs font-semibold uppercase tracking-wide ${isDark ? "text-indigo-300" : "text-indigo-600"}`}>
                {question.domain}
              </span>
              <span className={`text-xs ${isDark ? "text-gray-300" : "text-gray-500"}`}>
                {Math.round(((currentQuestion + 1) / questions.length) * 100)}%
                Completado
              </span>
            </div>
            <div className={`${isDark ? "w-full bg-gray-700 rounded-full h-2" : "w-full bg-gray-200 rounded-full h-2"}`}>
              <div
                className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                style={{
                  width: `${((currentQuestion + 1) / questions.length) * 100}%`,
                }}
              />
            </div>
          </div>

          <div className="mb-8">
            <p className={`text-lg leading-relaxed ${isDark ? "text-gray-100" : "text-gray-800"}`}>
              {question.question}
            </p>
          </div>

          <div className="space-y-3 mb-8">
            {question.options.map((option, index) => (
              <OptionButton
                key={crypto.randomUUID()}
                option={option}
                index={index}
                selectedAnswer={selectedAnswer}
                showFeedback={showFeedback}
                question={question}
                onSelect={handleAnswerSelect}
                isDark={isDark}
              />
            ))}
          </div>

          {showFeedback && (
            <div
              className={`p-4 rounded-lg mb-6 ${isCorrect
                ? isDark
                  ? "bg-green-900/40 border border-green-700"
                  : "bg-green-50 border border-green-200"
                : isDark
                  ? "bg-red-900/40 border border-red-700"
                  : "bg-red-50 border border-red-200"
                }`}
            >
              <div className="flex items-start gap-3">
                <div>
                  <p
                    className={`font-semibold mb-2 ${isCorrect ? (isDark ? "text-green-300" : "text-green-800") : (isDark ? "text-red-300" : "text-red-800")}`}
                  >
                    {isCorrect ? "¡Correcto!" : "Incorrecto"}
                  </p>
                  <p className={`${isDark ? "text-gray-200" : "text-gray-700"} text-sm`}>
                    {question.explanation}
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="flex gap-4">
            {!showFeedback ? (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={selectedAnswer === null}
                className={`flex-1 px-6 py-3 rounded-lg font-semibold  transition ${selectedAnswer === null
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-indigo-600 text-white hover:bg-indigo-700 cursor-pointer"
                  }`}
              >
                Enviar Respuesta
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNext}
                className="flex-1 bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold cursor-pointer hover:bg-indigo-700 transition"
              >
                {currentQuestion < questions.length - 1
                  ? "Siguiente Pregunta"
                  : "Ver Resultados"}
              </button>
            )}
          </div>
        </div>

        <div className={`rounded-lg shadow-md p-4 ${isDark ? "bg-gray-800" : "bg-white"}`}>
          <p className={`text-sm text-center ${isDark ? "text-gray-300" : "text-gray-600"}`}>
            <strong>Nota:</strong> Este es un examen de práctica no oficial. El
            examen real AI-900 contiene 40-60 preguntas. Puntuación mínima para
            aprobar: 700/1000.
          </p>
        </div>
      </div>
    </div>
  );
}
