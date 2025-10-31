import React from 'react'

// interface MainHeaderProps {
//   title: string;
//   buttonText?: string;
//   icon?: React.ReactNode;
//   onButtonClick?: () => void;
// }
interface MainHeaderProps {
  title: string;
  buttonText?: string;
  icon?: React.ReactNode;
  onButtonClick?: () => void;
  secondaryIcon?: React.ReactNode;
  onSecondaryClick?: () => void;
}


const MainHeader = ({ title, buttonText, icon, onButtonClick, secondaryIcon,
  onSecondaryClick, }: MainHeaderProps) => {
  return (
    <div className="flex justify-between items-center">
  <h1 className="text-[1.25rem] font-medium">{title}</h1>

  <div className="flex items-center gap-3">
    {secondaryIcon && (
      <button
        onClick={onSecondaryClick}
        className="px-3 py-3.5 bg-white border border-primary-500 rounded-md hover:bg-gray-100"
      >
        {secondaryIcon}
      </button>
    )}

    {buttonText && (
      <button
        className="text-xs bg-primary-500 text-white px-4 py-3.5 rounded-md font-semibold"
        onClick={onButtonClick}
      >
        <span className="flex items-center gap-2">
          {icon && <span className="text-xs">{icon}</span>}
          {buttonText}
        </span>
      </button>
    )}
  </div>
</div>

    // <div className="flex justify-between items-center">
    //   <h1 className="text-[1.25rem] font-medium">{title}</h1>

    //   {buttonText && (
    //     <button
    //       className="text-xs bg-primary-500 text-white px-4 py-3.5 rounded-md font-semibold"
    //       onClick={onButtonClick}
    //     >
    //       <span className="flex items-center gap-2">
    //         {icon && <span className="text-xs">{icon}</span>}
    //         {buttonText}
    //       </span>
    //     </button>
    //   )}
    // </div>
  )
}

export default MainHeader
