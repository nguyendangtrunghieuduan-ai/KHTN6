import React, { useState } from 'react';
import { Question } from '../types';
import { Button } from './Button';
import { CheckCircle, XCircle, Eye, HelpCircle } from 'lucide-react';

interface QuestionCardProps {
  question: Question;
  index: number;
  userAnswer: string | number | undefined;
  onAnswerChange: (answer: string | number) => void;
  isReviewMode: boolean; // True if test is submitted or "Check Answer" clicked
  allowImmediateCheck?: boolean; // True for Practice mode
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  index,
  userAnswer,
  onAnswerChange,
  isReviewMode,
  allowImmediateCheck = false,
}) => {
  const [showExplanation, setShowExplanation] = useState(false);
  const [localChecked, setLocalChecked] = useState(false); // For "Check Answer" in Practice
  const [essayText, setEssayText] = useState(userAnswer as string || '');

  // Consolidate review state: either global review (after submit) or local check
  const isChecked = isReviewMode || localChecked;

  const handleMCQSelect = (optIndex: number) => {
    if (isChecked) return; // Prevent changing after check
    onAnswerChange(optIndex);
  };

  const handleCheckNow = () => {
    setLocalChecked(true);
  };

  const handleEssayChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setEssayText(e.target.value);
    onAnswerChange(e.target.value);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-6">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-bold text-gray-800">
          Câu {index + 1}: <span className="font-normal text-gray-600">{question.text}</span>
        </h3>
      </div>

      {/* Multiple Choice Render */}
      {question.type === 'MCQ' && question.options && (
        <div className="space-y-3">
          {question.options.map((option, optIdx) => {
            const isSelected = userAnswer === optIdx;
            const isCorrect = optIdx === question.correctOptionIndex;
            
            let borderClass = "border-gray-200 hover:border-blue-300";
            let bgClass = "bg-white";
            let icon = null;

            if (isChecked) {
              if (isCorrect) {
                borderClass = "border-green-500 ring-1 ring-green-500";
                bgClass = "bg-green-50";
                icon = <CheckCircle className="w-5 h-5 text-green-600" />;
              } else if (isSelected && !isCorrect) {
                borderClass = "border-red-500 ring-1 ring-red-500";
                bgClass = "bg-red-50";
                icon = <XCircle className="w-5 h-5 text-red-600" />;
              } else {
                borderClass = "border-gray-200 opacity-60";
              }
            } else if (isSelected) {
              borderClass = "border-blue-500 ring-1 ring-blue-500";
              bgClass = "bg-blue-50";
            }

            return (
              <div 
                key={optIdx}
                onClick={() => handleMCQSelect(optIdx)}
                className={`p-4 border-2 rounded-xl cursor-pointer transition-all flex items-center justify-between ${borderClass} ${bgClass}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 flex items-center justify-center rounded-full font-bold text-sm ${isSelected || (isChecked && isCorrect) ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-500'}`}>
                    {String.fromCharCode(65 + optIdx)}
                  </div>
                  <span className="text-gray-700">{option}</span>
                </div>
                {icon}
              </div>
            );
          })}
        </div>
      )}

      {/* Essay Render */}
      {question.type === 'ESSAY' && (
        <div className="space-y-4">
          <textarea
            className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-0 resize-y min-h-[120px]"
            placeholder="Nhập câu trả lời của em tại đây..."
            value={essayText}
            onChange={handleEssayChange}
            disabled={isChecked && !allowImmediateCheck} // Disable if submitted in test mode
          />
          {isChecked && (
            <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-200">
              <h4 className="font-bold text-yellow-800 flex items-center gap-2 mb-2">
                <CheckCircle className="w-5 h-5" /> Đáp án tham khảo
              </h4>
              <p className="text-gray-700 text-sm">{question.suggestedAnswer}</p>
            </div>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="mt-6 flex flex-wrap gap-3 border-t pt-4 border-gray-100">
        {allowImmediateCheck && !localChecked && (
          <Button onClick={handleCheckNow} size="sm" variant="success">
            Kiểm tra đáp án
          </Button>
        )}

        {isChecked && (
          <Button 
            onClick={() => setShowExplanation(!showExplanation)} 
            size="sm" 
            variant="secondary"
          >
            <HelpCircle className="w-4 h-4" />
            {showExplanation ? 'Ẩn giải thích' : 'Xem giải thích chi tiết'}
          </Button>
        )}
      </div>

      {/* Explanation Panel */}
      {showExplanation && (
        <div className="mt-4 p-4 bg-blue-50 rounded-xl text-blue-900 text-sm leading-relaxed animate-fadeIn">
          <span className="font-bold">Giải thích: </span>{question.explanation}
        </div>
      )}
    </div>
  );
};