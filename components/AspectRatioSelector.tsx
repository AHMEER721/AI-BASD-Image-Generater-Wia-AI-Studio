
import React from 'react';
import { AspectRatio } from '../types';
import { ASPECT_RATIOS } from '../constants';

interface AspectRatioSelectorProps {
  selectedRatio: AspectRatio;
  setSelectedRatio: (ratio: AspectRatio) => void;
  disabled: boolean;
}

const AspectRatioSelector: React.FC<AspectRatioSelectorProps> = ({ selectedRatio, setSelectedRatio, disabled }) => {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {ASPECT_RATIOS.map((ratio) => (
        <button
          key={ratio}
          onClick={() => setSelectedRatio(ratio)}
          disabled={disabled}
          className={`px-4 py-2 text-sm font-medium border rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-cyan-500
            ${
              selectedRatio === ratio
                ? 'bg-cyan-500 border-cyan-500 text-white shadow-md'
                : 'bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600 hover:border-gray-500'
            }
            ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
          `}
        >
          {ratio}
        </button>
      ))}
    </div>
  );
};

export default AspectRatioSelector;
