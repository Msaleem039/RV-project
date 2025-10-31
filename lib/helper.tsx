import DropdownIcon from "@/assets/custom-icons/DropdownIcon";
import { endOfMonth, startOfMonth, subDays } from "date-fns";

export const selectSetting = {
    IndicatorSeparator: () => null,
    DropdownIndicator: () => <DropdownIcon  />
  }

  
  export const quickRanges = [
    {
      label: 'Today',
      getRange: () => {
        const today = new Date();
        return [today, today] as [Date | null, Date | null];
      }
    },
    {
      label: 'Yesterday',
      getRange: () => {
        const yesterday = subDays(new Date(), 1);
        return [yesterday, yesterday] as [Date | null, Date | null];
      }
    },
    {
      label: 'Last 7 Days',
      getRange: () => {
        const today = new Date();
        return [subDays(today, 6), today] as [Date | null, Date | null];
      }
    },
    {
      label: 'Last 30 Days',
      getRange: () => {
        const today = new Date();
        return [subDays(today, 29), today] as [Date | null, Date | null];
      }
    },
    {
      label: 'This Month',
      getRange: () => {
        const today = new Date();
        return [startOfMonth(today), endOfMonth(today)] as [Date | null, Date | null];
      }
    },
    {
      label: 'Last Month',
      getRange: () => {
        const today = new Date();
        const lastMonth = subDays(startOfMonth(today), 1);
        return [startOfMonth(lastMonth), endOfMonth(lastMonth)] as [Date | null, Date | null];
      }
    }
  ];