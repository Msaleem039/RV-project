import React, { useRef, useEffect, useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

interface QuickRange {
  label: string;
  getRange: () => [Date | null, Date | null];
}

interface DateRangePickerProps {
  startDate: Date | null;
  endDate: Date | null;
  onChange: (range: [Date | null, Date | null]) => void;
  quickRanges: QuickRange[];
  buttonLabel?: string;
  buttonClassName?: string;
  calendarIcon?: React.ReactNode;
  displayFormat?: (start: Date | null, end: Date | null) => string;
  selectedQuickRange?: string | null;
  onQuickRangeSelect?: (rangeLabel: string) => void;
  minDate?: Date | string;
}

const DateRangePicker: React.FC<DateRangePickerProps> = ({
  startDate,
  endDate,
  onChange,
  quickRanges,
  buttonLabel = 'Select date range',
  buttonClassName = '',
  calendarIcon,
  displayFormat = (start, end) =>
    start && end ? `${start.toLocaleDateString()} - ${end.toLocaleDateString()}` : buttonLabel,
  selectedQuickRange = null,
  onQuickRangeSelect,
  minDate = null,
}) => {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const datePickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (datePickerRef.current && !datePickerRef.current.contains(event.target as Node)) {
        setShowDatePicker(false);
      }
    }
    if (showDatePicker) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showDatePicker]);

  return (
    <div className="flex-1 flex justify-end relative">
      <button
        type="button"
        className={`bg-primary-100 text-gray-300 rounded-lg px-6 py-3 text-sm font-normal flex items-center gap-2 ${buttonClassName}`}
        onClick={() => setShowDatePicker((prev) => !prev)}
      >
        <span role="img" aria-label="calendar">
          {calendarIcon}
        </span>
        {displayFormat(startDate, endDate)}
      </button>
      {showDatePicker && (
        <div
          ref={datePickerRef}
          className="absolute right-0 mt-2 z-50 bg-white rounded-lg shadow-lg flex p-4"
          style={{ minWidth: 400 }}
        >
          <div className="flex flex-col mr-4">
            {quickRanges.map((range) => (
              <button
                key={range.label}
                className={`text-left px-3 py-2 rounded text-gray-300 font-medium text-xs mb-1 ${
                  selectedQuickRange === range.label 
                    ? 'bg-primary-500 text-white' 
                    : 'hover:bg-primary-100'
                }`}
                onClick={() => {
                  const newRange = range.getRange();
                  console.log('Quick range clicked:', range.label, 'New range:', newRange);
                  onChange(newRange);
                  onQuickRangeSelect?.(range.label);
                  setShowDatePicker(false);
                }}
              >
                {range.label}
              </button>
            ))}
          </div>
          <DatePicker
            inline
            selectsRange
            startDate={startDate}
            endDate={endDate}
            onChange={(update: [Date | null, Date | null]) => {
              console.log('DatePicker onChange:', update);
              onChange(update);
              // Only clear selected quick range when both dates are manually selected
              if (onQuickRangeSelect && update[0] && update[1]) {
                console.log('Clearing quick range selection');
                onQuickRangeSelect('');
              }
              if (update[0] && update[1]) setShowDatePicker(false);
            }}
            calendarClassName="custom-slot-date-picker"
            dropdownMode="select"
            dayClassName={date => {
              if (
                startDate &&
                date.getFullYear() === startDate.getFullYear() &&
                date.getMonth() === startDate.getMonth() &&
                date.getDate() === startDate.getDate()
              ) {
                return 'react-datepicker__day--selected';
              }
              return '';
            }}
            minDate={minDate ? new Date(minDate) : undefined}
          />
        </div>
      )}
    </div>
  );
};

export default DateRangePicker; 