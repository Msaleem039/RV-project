import React from 'react';
import { MoreHorizontalIcon } from 'lucide-react';

interface QuickAction {
  icon: React.ReactNode;
  label: string;
  sub: string;
  count: number;
}

interface QuickActionsCardProps {
  actions: QuickAction[];
  title?: string;
}

const QuickActionsCard: React.FC<QuickActionsCardProps> = ({ actions, title = 'Quick Actions' }) => {
  return (
    <div className="bg-white rounded-3xl p-7 flex flex-col gap-7 shadow shadow-primary-150 border border-[#F3F3F3] relative" >
      <div className="flex items-center justify-between mb-2">
        <span className="text-gray-300 font-medium block text-xl">{title}</span>
        <MoreHorizontalIcon size={24} className="text-gray-300" />
      </div>
      <ul className="flex flex-col gap-8 mt-2">
        {actions.map((action) => (
          <li key={action.label} className="flex items-center justify-between w-full">
            <div className="flex items-center gap-4">
              <span className="w-10 h-10 flex items-center justify-center bg-gray-500 rounded-full">
                {action.icon}
              </span>
              <div className="flex flex-col">
                <span className="text-gray-300 text-[0.875rem]">{action.label}</span>
                <span className="text-gray-200 text-[0.75rem] mt-1">{action.sub}</span>
              </div>
            </div>
            <span className="w-10 h-10  flex items-center text-[0.75rem] justify-center bg-gray-500 text-gray-300 rounded-full">{action.count}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default QuickActionsCard; 