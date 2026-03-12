
import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const RoadmapNode: React.FC<{ text: string; color: string; className?: string }> = ({ text, color, className }) => (
  <div className={`p-3 md:p-4 rounded-lg shadow-md text-center font-semibold text-slate-800 text-sm md:text-base ${color} ${className}`}>
    {text}
  </div>
);

const ArrowDown: React.FC = () => (
    <div className="my-2 text-slate-400">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
    </div>
);

export const RoadmapDiagram: React.FC = () => {
    const phases = [
        { text: '第1期: データサイエンス基礎', color: 'bg-ds-phase-1' },
        { text: '第2期: Python・統計学基礎', color: 'bg-ds-phase-2' },
        { text: '第3期: データ収集・処理', color: 'bg-ds-phase-3' },
        { text: '第4期: 機械学習入門', color: 'bg-ds-phase-4' },
        { text: '第5期: 機械学習実践', color: 'bg-ds-phase-5' },
        { text: '第6期: 深層学習・生成AI', color: 'bg-ds-phase-6' },
        { text: '第7期: データ可視化・BI', color: 'bg-ds-phase-7' },
        { text: '第8期: ビジネス応用', color: 'bg-ds-phase-8' },
        { text: '第9期: 実践プロジェクト', color: 'bg-ds-phase-9' },
        { text: '第10期: 総合評価・認定', color: 'bg-ds-phase-10' },
    ];

    return (
        <div className="flex flex-col items-center p-4">
            {phases.map((phase, index) => (
                <React.Fragment key={phase.text}>
                    <RoadmapNode text={phase.text} color={phase.color} className="w-full max-w-md" />
                    {index < phases.length - 1 && <ArrowDown />}
                </React.Fragment>
            ))}
        </div>
    );
};


const PIE_CHART_DATA = [
  { name: "データサイエンス力", value: 40 },
  { name: "データエンジニアリング力", value: 35 },
  { name: "ビジネス力", value: 25 },
];

const PIE_CHART_COLORS = ['#3498db', '#2ecc71', '#f1c40f'];

export const SkillPieChart: React.FC = () => {
  return (
    <div style={{ width: '100%', height: 300 }}>
        <h3 className="text-center font-bold text-lg mb-4">データサイエンティストスキル構成比</h3>
        <ResponsiveContainer>
            <PieChart>
            <Pie
                data={PIE_CHART_DATA}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
            >
                {PIE_CHART_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_CHART_COLORS[index % PIE_CHART_COLORS.length]} />
                ))}
            </Pie>
            <Tooltip />
            <Legend />
            </PieChart>
        </ResponsiveContainer>
    </div>
  );
};
