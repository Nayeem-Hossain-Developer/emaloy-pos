import React, { useState } from 'react';

interface SmartCalculatorModalProps {
  onClose: () => void;
}

const SmartCalculatorModal: React.FC<SmartCalculatorModalProps> = ({ onClose }) => {
  const [display, setDisplay] = useState<string>('0');
  const [history, setHistory] = useState<string>('History Empty');
  const [isResultShown, setIsResultShown] = useState<boolean>(false);

  const handleDigit = (digit: string) => {
    if (isResultShown) {
      // Start new calculation after a result
      setDisplay(digit);
      setIsResultShown(false);
    } else {
      setDisplay(prev => (prev === '0' ? digit : prev + digit));
    }
  };

  const handleOperator = (op: string) => {
    setIsResultShown(false);
    const lastChar = display.slice(-1);

    // Prevent starting with an operator (except minus)
    if (display === '0' && op !== '-') return;

    // If last character is an operator, replace it
    if (['+', '-', '×', '÷'].includes(lastChar)) {
      setDisplay(display.slice(0, -1) + op);
    } else {
      setDisplay(display + op);
    }
  };

  const handleDecimal = () => {
    if (isResultShown) {
      setDisplay('0.');
      setIsResultShown(false);
      return;
    }
    // Simple check: don't add decimal if the current number segment already has one
    const segments = display.split(/[+\-×÷]/);
    const currentSegment = segments[segments.length - 1];
    if (!currentSegment.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setHistory('History Empty');
    setIsResultShown(false);
  };

  const handleBackspace = () => {
    if (isResultShown) {
      setDisplay('0');
      setIsResultShown(false);
    } else {
      setDisplay(prev => (prev.length <= 1 ? '0' : prev.slice(0, -1)));
    }
  };

  const handleEquals = () => {
    if (isResultShown || display === '0') return;

    try {
      // Prepare expression for JS evaluation
      const expression = display.replace(/×/g, '*').replace(/÷/g, '/');

      // Calculate result
      const result = new Function(`return ${expression}`)();

      // Update History with the equation just solved
      setHistory(display);

      // Update Display with result
      setDisplay(result.toString());
      setIsResultShown(true);
    } catch (error) {
      setDisplay('Error');
      setTimeout(() => setDisplay('0'), 1500);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-80 overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <h2 className="text-lg font-bold text-gray-700">Smart Calculator</h2>
          <button
            onClick={onClose}
            className="flex h-6 w-6 items-center justify-center rounded-full bg-[#ff3b30] text-white hover:opacity-80 transition-opacity"
          >
            <span className="text-xs font-bold">✕</span>
          </button>
        </div>

        {/* Display Screen */}
        <div className="flex flex-col items-end bg-[#1a1a2e] p-6 pt-8 min-h-[110px]">
          <span className="mb-1 text-xs font-medium text-gray-400 break-all text-right min-h-[1rem]">
            {history}
          </span>
          <span className="text-3xl font-bold text-white leading-tight break-all w-full text-right">
            {display}
          </span>
        </div>

        {/* Button Grid */}
        <div className="grid grid-cols-4 gap-3 p-5">
          <button onClick={handleClear} className="h-14 rounded-xl bg-[#f1f6ff] text-xl font-medium text-gray-800 active:scale-95 transition-transform">C</button>
          <button onClick={handleBackspace} className="flex h-14 items-center justify-center rounded-xl bg-[#f1f6ff] active:scale-95 transition-transform text-gray-800">
            <svg width="20" height="16" viewBox="0 0 24 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 1L1 9L9 17H23V1H9Z" fill="currentColor" />
              <path d="M13 6l5 6m0-6l-5 6" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
          <button onClick={() => handleOperator('÷')} className="h-14 rounded-xl bg-[#e5ebff] text-2xl font-semibold text-[#4339e0] active:scale-95 transition-transform">÷</button>
          <button onClick={() => handleOperator('×')} className="h-14 rounded-xl bg-[#e5ebff] text-2xl font-semibold text-[#4339e0] active:scale-95 transition-transform">×</button>

          <button onClick={() => handleDigit('7')} className="h-14 rounded-xl bg-[#f1f6ff] text-xl font-medium text-gray-800 active:scale-95 transition-transform">7</button>
          <button onClick={() => handleDigit('8')} className="h-14 rounded-xl bg-[#f1f6ff] text-xl font-medium text-gray-800 active:scale-95 transition-transform">8</button>
          <button onClick={() => handleDigit('9')} className="h-14 rounded-xl bg-[#f1f6ff] text-xl font-medium text-gray-800 active:scale-95 transition-transform">9</button>
          <button onClick={() => handleOperator('-')} className="h-14 rounded-xl bg-[#e5ebff] text-2xl font-semibold text-[#4339e0] active:scale-95 transition-transform">−</button>

          <button onClick={() => handleDigit('4')} className="h-14 rounded-xl bg-[#f1f6ff] text-xl font-medium text-gray-800 active:scale-95 transition-transform">4</button>
          <button onClick={() => handleDigit('5')} className="h-14 rounded-xl bg-[#f1f6ff] text-xl font-medium text-gray-800 active:scale-95 transition-transform">5</button>
          <button onClick={() => handleDigit('6')} className="h-14 rounded-xl bg-[#f1f6ff] text-xl font-medium text-gray-800 active:scale-95 transition-transform">6</button>
          <button onClick={() => handleOperator('+')} className="h-14 rounded-xl bg-[#e5ebff] text-2xl font-semibold text-[#4339e0] active:scale-95 transition-transform">+</button>

          <div className="col-span-3 grid grid-cols-3 gap-3">
            <button onClick={() => handleDigit('1')} className="h-14 rounded-xl bg-[#f1f6ff] text-xl font-medium text-gray-800 active:scale-95 transition-transform">1</button>
            <button onClick={() => handleDigit('2')} className="h-14 rounded-xl bg-[#f1f6ff] text-xl font-medium text-gray-800 active:scale-95 transition-transform">2</button>
            <button onClick={() => handleDigit('3')} className="h-14 rounded-xl bg-[#f1f6ff] text-xl font-medium text-gray-800 active:scale-95 transition-transform">3</button>
            <button onClick={() => handleDigit('0')} className="col-span-2 h-14 rounded-xl bg-[#f1f6ff] text-xl font-medium text-gray-800 active:scale-95 transition-transform">0</button>
            <button onClick={handleDecimal} className="h-14 rounded-xl bg-[#f1f6ff] text-xl font-medium text-gray-800 active:scale-95 transition-transform">.</button>
          </div>

          <button
            onClick={handleEquals}
            className="row-span-2 h-full rounded-xl bg-[#5a54e9] text-3xl font-bold text-white active:scale-95 transition-all shadow-lg shadow-indigo-200"
          >
            =
          </button>
        </div>
      </div>
    </div>
  );
};

export default SmartCalculatorModal;
