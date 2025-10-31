import React from 'react';
import { PieChart, Pie, Cell } from 'recharts';

interface PieData {
  name: string;
  value: number;
  color: string;
}

interface ProcessStatusCardProps {
  title?: string;
  data: PieData[];
  centerText?: string;
}

const ProcessStatusCard: React.FC<ProcessStatusCardProps> = ({
  title = 'Total Leads',
  data,
  centerText = '18K',
}) => {
  return (
    <div className="bg-white rounded-3xl p-6 flex flex-col border border-gray-100 w-full shadow shadow-primary-150">
      <span className="text-gray-300 text-xl font-medium mb-2 text-left w-full block">{title}</span>
      <div className="relative flex items-center justify-center mb-2" style={{ minHeight: 180 }}>
        <PieChart width={180} height={180}>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={65}
            outerRadius={80}
            paddingAngle={3}
            stroke="none"
            cornerRadius={30}
          >
            {data.map((entry, idx) => (
              <Cell key={`cell-${idx}`} fill={entry.color} />
            ))}
          </Pie>
        </PieChart>
        <span className="absolute font-bold text-gray-300 text-xl left-1/2 top-1/2" style={{ transform: 'translate(-50%, -50%)' }}>{centerText}</span>
      </div>
      <ul className="flex flex-col gap-5 mt-2">
        {data.map((item) => (
          <li key={item.name} className="flex items-center justify-between text-gray-200 w-full">
            <div className="flex items-center gap-2 min-w-[7.5rem]">
              <span className="inline-block w-3 h-3 rounded-full" style={{ background: item.color }}></span>
              <span className="truncate text-gray-200 font-normal text-[0.75rem]">{item.name}</span>
            </div>
            <span className="text-gray-300 font-normal text-[0.75rem]">{item.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProcessStatusCard; 