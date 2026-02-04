import React, { useState, useRef, useEffect } from 'react';

export default function MultiSelect({ options, selected, onChange, maxItems, placeholder }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleOption = (option) => {
    if (selected.includes(option)) {
      onChange(selected.filter((s) => s !== option));
    } else if (selected.length < maxItems) {
      onChange([...selected, option]);
    }
  };

  return (
    <div className="relative" ref={dropdownRef} style={{ zIndex: isOpen ? 100 : 1 }}>
      <div
        onClick={() => setIsOpen(!isOpen)}
        className={`min-h-[48px] p-3 border-2 rounded-xl cursor-pointer bg-white transition-all ${
          isOpen ? 'border-blue-500 ring-4 ring-blue-100' : 'border-slate-200 hover:border-blue-400'
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex-1">
            {selected.length === 0 ? (
              <span className="text-slate-400">{placeholder}</span>
            ) : (
              <div className="flex flex-wrap gap-2">
                {selected.map((s) => (
                  <span
                    key={s}
                    className="px-2 py-1 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium inline-flex items-center"
                  >
                    {s}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleOption(s);
                      }}
                      className="ml-2 text-blue-500 hover:text-blue-700 font-bold"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
          <svg
            className={`w-5 h-5 text-slate-400 transition-transform ml-2 shrink-0 ${isOpen ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      {isOpen && (
        <div
          className="absolute left-0 right-0 mt-2 bg-white border-2 border-blue-200 rounded-xl shadow-2xl overflow-hidden"
          style={{ zIndex: 9999, maxHeight: '240px' }}
        >
          <div className="overflow-y-auto max-h-[240px] overscroll-contain dropdown-scroll">
            {(options || []).map((option) => (
              <div
                key={option}
                onClick={() => toggleOption(option)}
                className={`p-3 cursor-pointer transition-colors border-b border-slate-100 last:border-b-0 ${
                  selected.includes(option) ? 'bg-blue-50 text-blue-700' : 'hover:bg-slate-50'
                } ${selected.length >= maxItems && !selected.includes(option) ? 'opacity-40 cursor-not-allowed bg-slate-50' : ''}`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 transition-colors ${
                      selected.includes(option) ? 'bg-blue-600 border-blue-600' : 'border-slate-300'
                    }`}
                  >
                    {selected.includes(option) && (
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className="text-sm font-medium">{option}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
