
import React, { useState } from 'react';
import type { Question } from '../types';
import { QuestionType } from '../types';
import { CodeBlock, CheckCircleIcon, XCircleIcon } from './Shared';

interface QuestionCardProps {
  questionData: Question;
  index: number;
}

const renderAnswer = (correctAnswer: string | string[]) => {
    if (Array.isArray(correctAnswer)) {
        return correctAnswer.join(', ');
    }
    return correctAnswer;
};

const renderTrueFalseAnswer = (answer: string) => {
    const parts = answer.split('・');
    return (
        <div className="flex flex-col space-y-1">
        {parts.map((part, index) => {
            const isCorrect = part.includes('正');
            return (
                <div key={index} className="flex items-center">
                    {isCorrect ? <CheckCircleIcon /> : <XCircleIcon />}
                    <span className="ml-2">{part}</span>
                </div>
            );
        })}
        </div>
    );
}

export const QuestionCard: React.FC<QuestionCardProps> = ({ questionData, index }) => {
  const [isAnswerVisible, setIsAnswerVisible] = useState(false);
  const { id, type, question, options, code, correctAnswer, explanation } = questionData;

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mb-4 transition-shadow duration-300 hover:shadow-md">
      <div className="flex items-start justify-between">
        <h4 className="text-md font-bold text-slate-800 mb-2">
            <span className="text-indigo-600 mr-2">Q{index + 1}.</span>
            【{type}】{question}
        </h4>
      </div>
      
      {code && <CodeBlock code={code} language="python" />}

      {options && (
        <div className="my-3 space-y-2">
          {options.map((option, i) => (
            <div key={i} className="text-sm text-slate-700 ml-4">{option}</div>
          ))}
        </div>
      )}

      <button
        onClick={() => setIsAnswerVisible(!isAnswerVisible)}
        className="text-sm bg-indigo-500 text-white py-1 px-3 rounded-md hover:bg-indigo-600 transition-colors duration-200"
      >
        {isAnswerVisible ? '解答を隠す' : '解答を表示'}
      </button>

      {isAnswerVisible && (
        <div className="mt-4 p-3 bg-indigo-50 border-l-4 border-indigo-300 rounded-r-lg">
          <div className="font-semibold text-green-700">
            <p>正解：{type === QuestionType.TrueFalse ? renderTrueFalseAnswer(renderAnswer(correctAnswer)) : renderAnswer(correctAnswer)}</p>
          </div>
          <div className="mt-2 text-sm text-slate-600">
            <p><span className="font-semibold">解説：</span>{explanation}</p>
          </div>
        </div>
      )}
    </div>
  );
};
