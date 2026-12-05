'use client';

import { useMemo, useState } from 'react';

const UseMemoExample = () => {
  const [count, setCount] = useState(0);
  const [price, setPrice] = useState(100);

  // useMemo Example
  const vat = useMemo(() => {
    console.log('VAT Calculation Running');

    return (price * 10) / 100;
  }, [price]);

  return (
    <section className="min-h-[400px] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg bg-white shadow-xl rounded-2xl p-8 border">
        <h1 className="text-3xl font-bold text-center mb-2 text-gray-800">
          React useMemo Hook
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Understanding Value Memoization
        </p>

        {/* Count Section */}
        <div className="bg-blue-50 p-5 rounded-xl mb-5">
          <h2 className="text-xl font-semibold text-gray-800">
            Count: {count}
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Increase count without recalculating VAT.
          </p>

          <button
            onClick={() => setCount(prev => prev + 1)}
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition"
          >
            Increase Count
          </button>
        </div>

        {/* Price Section */}
        <div className="bg-green-50 p-5 rounded-xl mb-5">
          <h2 className="text-xl font-semibold text-gray-800">
            Price: {price} Tk
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Changing price will recalculate VAT.
          </p>

          <button
            onClick={() => setPrice(prev => prev + 100)}
            className="mt-4 bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg transition"
          >
            Increase Price
          </button>
        </div>

        {/* VAT Result */}
        <div className="bg-purple-50 p-5 rounded-xl text-center">
          <h2 className="text-xl font-semibold text-purple-800">
            VAT Calculation (10%)
          </h2>

          <p className="text-3xl font-bold text-purple-700 mt-3">{vat} Tk</p>
        </div>

        <p className="text-xs text-gray-400 text-center mt-6">
          Open Browser Console to see when VAT calculation runs.
        </p>
      </div>
    </section>
  );
};

export default UseMemoExample;
