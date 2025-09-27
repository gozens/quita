// src/components/QuizQuestion.tsx

import * as React from "react";
import type { Question } from "../api/QuizData";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface QuizQuestionProps {
  question: Question;
  onAnswerSelected: (answerId: string) => void;
  selectedAnswerId: string | null;
  showFeedback: boolean;
}

const QuizQuestion: React.FC<QuizQuestionProps> = ({
  question,
  onAnswerSelected,
  selectedAnswerId,
  showFeedback,
}) => {
  return (
    <Card className="bg-white/90 shadow-tour-card rounded-2xl mb-8 border border-quita-sand/40 animate-fade-in">
      {question.image_url && (
        <div className="w-full flex justify-center mb-4">
          <img
            src={question.image_url}
            alt="Illustration question"
            className="max-h-56 rounded-xl object-cover shadow-md border border-quita-sand/30"
            style={{ background: "#f8f8f8", minWidth: 180, maxWidth: 320 }}
            loading="lazy"
          />
        </div>
      )}
      <CardHeader className="pb-0">
        <CardTitle>
          <h3 className="text-xl md:text-2xl font-serif text-quita-brown font-bold mb-2 text-center drop-shadow">
            {question.questionText}
          </h3>
        </CardTitle>
      </CardHeader>
      <div className="px-6 pb-6 flex flex-col gap-4">
        {question.answers.map((answer) => {
          const isSelected = selectedAnswerId === answer.id;
          const isCorrect = answer.isCorrect;
          let answerClass =
            "w-full py-3 px-4 rounded-full text-left transition-all duration-300 text-base font-medium shadow-tour-card border focus:outline-none focus:ring-2 focus:ring-quita-ochre";
          if (showFeedback && isSelected) {
            answerClass += isCorrect
              ? " bg-green-100 text-green-800 border-green-400 ring-2 ring-green-300 animate-slide-up"
              : " bg-red-100 text-red-800 border-red-400 ring-2 ring-red-300 animate-slide-up";
          } else if (showFeedback && isCorrect) {
            answerClass +=
              " bg-green-50 text-green-700 border-green-300 animate-fade-in";
          } else if (isSelected) {
            answerClass +=
              " bg-quita-sand/60 border-quita-sand text-quita-brown animate-fade-in";
          } else {
            answerClass +=
              " bg-gray-50 hover:bg-quita-sand/40 border-gray-200 animate-fade-in";
          }

          return (
            <Button
              key={answer.id}
              variant="outline"
              size="lg"
              className={answerClass}
              onClick={() => onAnswerSelected(answer.id)}
              disabled={showFeedback}
              aria-pressed={isSelected}
              aria-label={`Réponse : ${answer.text}`}
            >
              {answer.text}
              {showFeedback && isSelected && (
                <Badge
                  variant={isCorrect ? "secondary" : "destructive"}
                  className="ml-2"
                >
                  {isCorrect ? "Bonne réponse" : "Mauvaise réponse"}
                </Badge>
              )}
            </Button>
          );
        })}
      </div>
    </Card>
  );
};

export default QuizQuestion;
