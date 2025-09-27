// src/pages/QuizPage.tsx

import React, { useState } from "react";
import DefaultLayout from "../layouts/Default";
import QuizQuestion from "../components/QuizQuestion";
import { useQuiz } from "../services/useQuizzes";
import { Link } from "@inertiajs/react";

interface QuizPageProps {
  quizId: string; // L'ID du quiz sera passé via les props par Inertia.js
}

const QuizPage: React.FC<QuizPageProps> = ({ quizId = "1" }) => {
  const { data: quiz, loading, error } = useQuiz(quizId);
  // Gérer l'état du quiz
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedAnswerId, setSelectedAnswerId] = useState<string | null>(null);

  if (loading) {
    return (
      <DefaultLayout>
        <div className="container mx-auto p-8 text-center text-gray-600">
          <h1 className="text-2xl font-bold font-serif text-quita-brown mb-4">
            Chargement du quiz...
          </h1>
        </div>
      </DefaultLayout>
    );
  }
  if (error || !quiz) {
    return (
      <DefaultLayout>
        <div className="container mx-auto p-8 text-center text-gray-600">
          <h1 className="text-4xl font-bold font-serif text-quita-brown mb-4">
            Quiz non trouvé
          </h1>
          <p>Le quiz que vous cherchez n'existe pas ou a été supprimé.</p>
        </div>
      </DefaultLayout>
    );
  }

  const handleAnswerClick = (answerId: string, isCorrect: boolean) => {
    setSelectedAnswerId(answerId);
    if (isCorrect) {
      setScore(score + 1);
    }

    // Passer à la question suivante après un court délai
    setTimeout(() => {
      const nextQuestionIndex = currentQuestionIndex + 1;
      if (nextQuestionIndex < quiz.questions.length) {
        setCurrentQuestionIndex(nextQuestionIndex);
        setSelectedAnswerId(null);
      } else {
        setShowScore(true);
      }
    }, 1000); // Délai de 1 seconde pour voir la réponse
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowScore(false);
    setSelectedAnswerId(null);
  };

  return (
    <DefaultLayout>
      <div className="container mx-auto p-4 md:p-8 max-w-2xl">
        {/* Bouton retour */}
        <div className="mb-6">
          <Link
            href="/quizzes"
            className="inline-block py-2 px-6 bg-quita-ochre text-white font-bold rounded-full text-sm hover:bg-quita-brown transition duration-300 shadow"
          >
            ← Retour aux quiz
          </Link>
        </div>

        <h1 className="text-4xl font-serif text-center text-quita-brown mb-8">
          {quiz.title}
        </h1>

        {showScore ? (
          <div className="bg-white/90 p-10 rounded-3xl shadow-xl text-center animate-fade-in">
            <h2 className="text-3xl font-serif text-quita-brown mb-4">
              Votre score
            </h2>
            <p className="text-6xl font-bold text-quita-ochre mb-4">
              {score} / {quiz.questions.length}
            </p>
            <blockquote className="text-lg text-quita-ochre italic mb-6">
              {score === quiz.questions.length
                ? "Bravo, vous êtes incollable !"
                : score > quiz.questions.length / 2
                ? "Très bon score, continuez ainsi !"
                : "Courage, retentez votre chance pour progresser !"}
            </blockquote>
            <button
              onClick={restartQuiz}
              className="py-3 px-6 bg-quita-ochre text-white font-bold rounded-full shadow-md hover:bg-opacity-90 transition duration-300 mb-4"
            >
              Recommencer le quiz
            </button>
            <div>
              <Link
                href="/quizzes"
                className="inline-block py-2 px-6 bg-quita-brown text-white font-bold rounded-full text-sm hover:bg-quita-ochre transition duration-300 mt-2"
              >
                Retour à la liste des quiz
              </Link>
            </div>
          </div>
        ) : (
          <QuizQuestion
            question={quiz.questions[currentQuestionIndex]}
            onAnswerSelected={(answerId) =>
              handleAnswerClick(
                answerId,
                quiz.questions[currentQuestionIndex].answers.find(
                  (a) => a.id === answerId
                )?.isCorrect || false
              )
            }
            selectedAnswerId={selectedAnswerId}
            showFeedback={selectedAnswerId !== null}
          />
        )}
      </div>
    </DefaultLayout>
  );
};

export default QuizPage;
