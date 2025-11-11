import React from 'react';
import { FiX } from 'react-icons/fi';

interface FilterTagProps {
  label: string;
  onRemove: () => void;
}

const FilterTag: React.FC<FilterTagProps> = ({ label, onRemove }) => {
  return (
    <span className='inline-flex items-center gap-1.5 bg-gray-200 text-gray-700 cursor-pointer text-xs sm:text-sm font-medium px-3 py-1 rounded-full'>
      {label}
      <button
        onClick={onRemove}
        className='ml-1 text-gray-500 hover:text-gray-800 focus:outline-none'
        aria-label={`Remove ${label} filter`}
      >
        <FiX size={14} />
      </button>
    </span>
  );
};

export default FilterTag;
