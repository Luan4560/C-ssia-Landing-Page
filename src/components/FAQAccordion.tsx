import React, { useState } from "react";
import { ChevronDownIcon } from "lucide-react";

interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="bg-[#FCFAF8] shadow-sm flex flex-col mb-4 rounded-lg overflow-hidden">
      <button
        className="flex justify-between items-center w-full p-4 cursor-pointer text-left  focus:outline-none"
        onClick={toggleAccordion}
        aria-expanded={isOpen}
      >
        <span className="font-medium text-[#29303D]">{title}</span>
        <ChevronDownIcon
          className={`w-5 h-5 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-max-height duration-500 ease-in-out ${
          isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="text-left p-4 text-sm text-[#676F7E]">{children}</div>
      </div>
    </div>
  );
};

export default AccordionItem;
