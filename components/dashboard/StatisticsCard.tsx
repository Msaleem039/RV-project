import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, CartesianGrid, Tooltip, Cell } from 'recharts';

interface Option {
  label: string;
  value: string;
}

interface StatisticsCardProps {
  title?: string;
  monthlyData: { name: string; value: number }[];
  yearlyData: { name: string; value: number }[];
  dropdownOptions: Option[];
}

const StatisticsCard: React.FC<StatisticsCardProps> = ({
  title = 'Statistics',
  monthlyData,
  yearlyData,
  dropdownOptions,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(dropdownOptions[0]);

  const statisticsData = selectedOption.value === 'monthly' ? monthlyData : yearlyData;

  return (
    <div className="bg-white rounded-3xl px-6 py-8 flex flex-col border border-gray-100 w-full max-w-full mb-2 shadow shadow-primary-150">
      <div className="flex items-center justify-between  mb-4">
        <span className="text-gray-300 text-xl font-medium">{title}</span>
        <div className="relative">
          <button
            className="flex items-center gap-2 text-primary-500 font-normal text-sm focus:outline-none select-none"
            onClick={() => setDropdownOpen((open) => !open)}
            type="button"
          >
            {selectedOption.label}
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 7L9 10L12 7" stroke="#F0A837" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-100 rounded-lg shadow-lg z-20">
              {dropdownOptions.map((option) => (
                <button
                  key={option.value}
                  className={`w-full text-left text-sm px-4 py-2 text-gray-700 hover:bg-[#FFF7E3] ${selectedOption.value === option.value ? 'font-semibold text-primary-500' : ''}`}
                  onClick={() => {
                    setSelectedOption(option);
                    setDropdownOpen(false);
                  }}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={statisticsData}
          barCategoryGap={selectedOption.value === 'monthly' ? 40 : 30}
          barGap={selectedOption.value === 'monthly' ? 2 : 8}
          margin={{ top: 10, right: 10, left: 15, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="6 6" stroke="#E5E7EB" vertical={false} />
          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#6F757E', fontSize: 12, fontWeight: 400 }}
            padding={{ left: 10, right: 10 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#6F757E', fontSize: 12, fontWeight: 400 }}
            tickCount={5}
            width={32}
            // ticks={[0, 2000, 4000, 6000, 8000]}
            // domain={[0, (dataMax: number) => Math.ceil(dataMax / 1000) * 1000]}
            allowDecimals={false}
            tickFormatter={(value) => {
              if (value >= 1000) return `${value / 1000}K`;
              return value;
            }}
          />
          <Tooltip />
          <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={6}>
            {statisticsData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={index === 4 ? '#F0A837' : '#FFBB7F'}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

     
    </div>
  );
};

export default StatisticsCard; 