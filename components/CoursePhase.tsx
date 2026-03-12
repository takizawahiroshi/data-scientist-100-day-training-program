
import React from 'react';
import type { CoursePhaseData } from '../types';
import { QuestionCard } from './QuestionCard';
import { Section } from './Shared';

interface CoursePhaseProps {
  data: CoursePhaseData;
}

const BookIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
);

const TestIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
);

export const CoursePhase: React.FC<CoursePhaseProps> = ({ data }) => {
  const { id, title, lectureContent, testQuestions } = data;

  return (
    <div id={id} className="mb-16">
      <Section title={title} icon={<BookIcon />} titleClassName="text-3xl md:text-4xl">
        <div className="prose prose-slate max-w-none lg:prose-lg">
          {lectureContent}
        </div>
      </Section>

      <Section title={`✅ テストパート：${title.split('：')[1]}（${testQuestions.length}問）`} icon={<TestIcon />}>
        <div>
          {testQuestions.map((q, index) => (
            <QuestionCard key={q.id} questionData={q} index={index} />
          ))}
        </div>
      </Section>
    </div>
  );
};
