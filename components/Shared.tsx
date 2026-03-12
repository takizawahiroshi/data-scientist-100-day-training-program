
import React from 'react';

interface SectionProps {
  title: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
  titleClassName?: string;
}

export const Section: React.FC<SectionProps> = ({ title, children, icon, titleClassName }) => (
  <section className="mb-12">
    <h2 className={`text-2xl md:text-3xl font-bold text-slate-800 border-l-4 border-indigo-500 pl-4 mb-6 flex items-center ${titleClassName}`}>
      {icon && <span className="mr-3">{icon}</span>}
      {title}
    </h2>
    <div className="bg-white p-4 sm:p-6 lg:p-8 rounded-2xl shadow-lg">
      {children}
    </div>
  </section>
);

interface CodeBlockProps {
  code: string;
  language: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({ code, language }) => (
  <div className="bg-gray-900 text-white font-mono text-sm rounded-lg my-4 shadow-md">
    <div className="bg-gray-800 px-4 py-2 rounded-t-lg text-gray-400 text-xs">
      {language}
    </div>
    <pre className="p-4 overflow-x-auto"><code className={`language-${language}`}>{code.trim()}</code></pre>
  </div>
);

interface AsciiTableProps {
  content: string;
  title?: string;
}

export const AsciiTable: React.FC<AsciiTableProps> = ({ content, title }) => (
  <div className="bg-slate-800 text-slate-200 font-mono text-xs md:text-sm rounded-lg my-4 shadow-lg">
    {title && <div className="bg-slate-700 px-4 py-2 rounded-t-lg text-slate-300 font-semibold">{title}</div>}
    <pre className="p-4 overflow-x-auto"><code>{content.trim()}</code></pre>
  </div>
);

export const CheckCircleIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
);

export const XCircleIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
    </svg>
);
