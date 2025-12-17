import { Award } from "lucide-react";
import type { Answer, Question } from "../types";

type Props = {
  questions: Question[];
  answers: Answer[];
  onReset: () => void;
  theme: "light" | "dark";
};

export default function Result({ questions, answers, onReset, theme }: Props) {
  const isDark = theme === "dark";

  const correctAnswers = answers.filter(
    (a) => a && a.selected === a.correct
  ).length;
  const percentage = (correctAnswers / questions.length) * 100;
  const scaledScore = Math.round((percentage / 100) * 1000);
  const passed = scaledScore >= 700;

  return (
    <div className={`min-h-screen p-6 ${isDark ? "bg-gray-900 text-gray-100" : "bg-gradient-to-br from-blue-50 to-indigo-100"}`}>
      <div className="max-w-4xl mx-auto">
        <div className={`${isDark ? "bg-gray-800" : "bg-white"} rounded-lg shadow-xl p-8`}>
          <div className="text-center mb-8">
            <Award
              className={`w-24 h-24 mx-auto mb-4 ${passed ? "text-green-500" : "text-red-500"}`}
            />
            <h2 className={`text-3xl font-bold mb-2 ${isDark ? "text-white" : "text-gray-800"}`}>
              {passed ? "¡Felicitaciones!" : "Resultado del Examen"}
            </h2>
            <p className={`${isDark ? "text-gray-300" : "text-gray-600"}`}>
              {passed
                ? "Has aprobado el examen de práctica AI-900"
                : "Necesitas más preparación para aprobar el examen"}
            </p>
          </div>

          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg p-6 mb-6">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-4xl font-bold">{scaledScore}</div>
                <div className="text-sm opacity-90">Puntuación</div>
                <div className="text-xs opacity-75">(de 1000)</div>
              </div>
              <div>
                <div className="text-4xl font-bold">
                  {correctAnswers}/{questions.length}
                </div>
                <div className="text-sm opacity-90">Correctas</div>
                <div className="text-xs opacity-75">({percentage.toFixed(1)}%)</div>
              </div>
              <div>
                <div className="text-4xl font-bold">700</div>
                <div className="text-sm opacity-90">Para Aprobar</div>
                <div className="text-xs opacity-75">(Mínimo)</div>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h3 className={`text-xl font-semibold mb-4 ${isDark ? "text-white" : "text-gray-800"}`}>
              Resumen por Dominio
            </h3>
            <div className="space-y-3">
              {Array.from(new Set(questions.map((q) => q.domain))).map(
                (domain) => {
                  const domainQuestions = questions.filter((q) => q.domain === domain);
                  const domainCorrect = domainQuestions.filter((q) => {
                    const answer = answers[questions.indexOf(q)];
                    return answer && answer.selected === answer.correct;
                  }).length;

                  return (
                    <div
                      key={domain}
                      className={`flex items-center justify-between p-3 rounded ${isDark ? "bg-gray-700" : "bg-gray-50"}`}
                    >
                      <span className={`text-sm flex-1 ${isDark ? "text-gray-200" : "text-gray-700"}`}>
                        {domain}
                      </span>
                      <span className={`text-sm font-semibold ${isDark ? "text-gray-100" : "text-gray-800"}`}>
                        {domainCorrect}/{domainQuestions.length}
                      </span>
                    </div>
                  );
                }
              )}
            </div>
          </div>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={onReset}
              className="flex-1 bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
            >
              Reintentar Examen
            </button>
            <a
              href="https://learn.microsoft.com/es-es/credentials/certifications/azure-ai-fundamentals/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-700 transition text-center"
            >
              Más Información
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
