import {
  default as questions,
  default as questionsData,
} from "../data/02-data.json";
import useQuiz from "../hooks/useQuiz";
import type { Question } from "../types";
import OptionButton from "./OptionButton";
import Result from "./Result";

export default function Quiz() {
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
      <Result questions={questions} answers={answers} onReset={resetExam} />
    );

  const question = questions[currentQuestion];
  const isCorrect = selectedAnswer === question.correct;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-30">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-8 mb-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-gray-800">
              Examen de Práctica AI-900
            </h1>
            <div className="text-sm text-gray-600 font-semibold">
              Pregunta {currentQuestion + 1} de {questions.length}
            </div>
          </div>

          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wide">
                {question.domain}
              </span>
              <span className="text-xs text-gray-500">
                {Math.round(((currentQuestion + 1) / questions.length) * 100)}%
                Completado
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                style={{
                  width: `${((currentQuestion + 1) / questions.length) * 100}%`,
                }}
              />
            </div>
          </div>

          <div className="mb-8">
            <p className="text-lg text-gray-800 leading-relaxed">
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
              />
            ))}
          </div>

          {showFeedback && (
            <div
              className={`p-4 rounded-lg mb-6 ${
                isCorrect
                  ? "bg-green-50 border border-green-200"
                  : "bg-red-50 border border-red-200"
              }`}
            >
              <div className="flex items-start gap-3">
                <div>
                  <p
                    className={`font-semibold mb-2 ${
                      isCorrect ? "text-green-800" : "text-red-800"
                    }`}
                  >
                    {isCorrect ? "¡Correcto!" : "Incorrecto"}
                  </p>
                  <p className="text-gray-700 text-sm">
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
                className={`flex-1 px-6 py-3 rounded-lg font-semibold  transition ${
                  selectedAnswer === null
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

        <div className="bg-white rounded-lg shadow-md p-4">
          <p className="text-sm text-gray-600 text-center">
            <strong>Nota:</strong> Este es un examen de práctica no oficial. El
            examen real AI-900 contiene 40-60 preguntas. Puntuación mínima para
            aprobar: 700/1000.
          </p>
        </div>
      </div>
    </div>
  );
}
