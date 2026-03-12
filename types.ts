
export enum QuestionType {
  SingleChoice = '四択',
  MultipleChoice = '複数選択',
  Descriptive = '記述問題',
  TrueFalse = '判定問題',
  Implementation = '実装問題',
}

export interface Question {
  id: string;
  type: QuestionType;
  question: string;
  options?: string[];
  code?: string;
  correctAnswer: string | string[];
  explanation: string;
}

export interface CoursePhaseData {
  id: string;
  title: string;
  period: string;
  lectureContent: React.ReactNode;
  testQuestions: Question[];
}
