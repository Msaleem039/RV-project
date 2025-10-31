"use client";

import { useState, useRef, useEffect } from "react";
import { MoreHorizontalIcon } from "lucide-react";
import ReactDOM from "react-dom";

export interface ActionItem {
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
}

interface ActionPopupProps {
  actions: ActionItem[];
}

const POPUP_HEIGHT = 96; // px, adjust if your popup is taller
const POPUP_WIDTH = 50; // px, w-32

const ActionPopup: React.FC<ActionPopupProps> = ({ actions }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [popupStyle, setPopupStyle] = useState<React.CSSProperties>({});
  const popupRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const togglePopup = () => setIsOpen((prev) => !prev);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        popupRef.current &&
        !popupRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (isOpen && buttonRef.current && popupRef.current) {
      const buttonRect = buttonRef.current.getBoundingClientRect();
      const popupHeight = popupRef.current.offsetHeight;
      const popupWidth = popupRef.current.offsetWidth;
      const spaceBelow = window.innerHeight - buttonRect.bottom;
      const spaceAbove = buttonRect.top;
      const spaceLeft = buttonRect.left;
      const spaceRight = window.innerWidth - buttonRect.right;
      const EXTRA_MARGIN = 50; // Increase this if you want more buffer
      let style: React.CSSProperties = {
        position: "absolute",
        zIndex: 9,
        minWidth: POPUP_WIDTH,
        maxHeight: 180,
        overflowY: 'auto',
      };
      // Horizontal positioning
      if (spaceLeft >= popupWidth + 8) {
        style.left = `-${popupWidth + 8}px`;
      } else if (spaceRight >= popupWidth + 8) {
        style.left = `100%`;
      } else {
        style.left = `${Math.max(-buttonRect.left, window.innerWidth - buttonRect.right - popupWidth)}px`;
      }
      // Vertical positioning: open upwards if not enough space below
      if (spaceBelow < popupHeight + EXTRA_MARGIN && spaceAbove >= popupHeight + EXTRA_MARGIN) {
        style.bottom = '100%';
        delete style.top;
      } else {
        style.top = `calc(50% - ${popupHeight / 2}px)`;
        delete style.bottom;
      }
      setPopupStyle(style);
    }
  }, [isOpen]);

  return (
    <div className="relative">
      <button ref={buttonRef} onClick={togglePopup} className="hover:bg-primary-500 cursor-pointer p-1.5 rounded-lg">
        <MoreHorizontalIcon size={16} />
      </button>
      {isOpen && (
        <div
          ref={popupRef}
          style={popupStyle}
          className=" w-32 origin-top-right rounded-md bg-white py-2 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"
        >
          <ul className="space-y-1 overflow-y-auto max-h-44"> {/* Ensure scroll for long lists */}
            {actions.map((action, index) => (
              <li
                key={index}
                onClick={() => {
                  action.onClick();
                  setIsOpen(false);
                }}
                className="flex items-center gap-2 text-xs text-gray-200 hover:shadow-md hover:shadow-primary-150 cursor-pointer font-medium p-2"
              >
                {action.icon}
                <span>{action.label}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ActionPopup;