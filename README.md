# React useMemo Hook Practice

A small Next.js + React practice project demonstrating how the `useMemo` Hook caches a calculated value and recalculates it only when its dependencies change.

## What This Example Demonstrates

This example calculates 10% VAT from a product price.

- **Count** is an unrelated state.
- **Price** is the state used by the VAT calculation.
- `useMemo` remembers the previous VAT result while `price` remains unchanged.
- When `price` changes, the VAT calculation runs again.

## Technologies

- Next.js
- React
- TypeScript
- Tailwind CSS

## Project Files

```text
src/
├── app/
│   └── page.tsx
└── components/
    ├── Banner.tsx
    └── UseMemoExample.tsx
```

## useMemo Example

File: `src/components/UseMemoExample.tsx`

```tsx
"use client";

import { useMemo, useState } from "react";

const UseMemoExample = () => {
  const [count, setCount] = useState(0);
  const [price, setPrice] = useState(100);

  const vat = useMemo(() => {
    console.log("VAT Calculation Running");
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

        <div className="bg-blue-50 p-5 rounded-xl mb-5">
          <h2 className="text-xl font-semibold text-gray-800">
            Count: {count}
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Increase count without changing the price.
          </p>
          <button
            onClick={() => setCount((prev) => prev + 1)}
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition"
          >
            Increase Count
          </button>
        </div>

        <div className="bg-green-50 p-5 rounded-xl mb-5">
          <h2 className="text-xl font-semibold text-gray-800">
            Price: {price} Tk
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Changing price recalculates VAT.
          </p>
          <button
            onClick={() => setPrice((prev) => prev + 100)}
            className="mt-4 bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg transition"
          >
            Increase Price
          </button>
        </div>

        <div className="bg-purple-50 p-5 rounded-xl text-center">
          <h2 className="text-xl font-semibold text-purple-800">
            VAT Calculation (10%)
          </h2>
          <p className="text-3xl font-bold text-purple-700 mt-3">
            {vat} Tk
          </p>
        </div>

        <p className="text-xs text-gray-400 text-center mt-6">
          Open the browser console to see when the VAT calculation runs.
        </p>
      </div>
    </section>
  );
};

export default UseMemoExample;
```

## Add the Component Below the Banner

File: `src/app/page.tsx`

```tsx
import Banner from "@/components/Banner";
import UseMemoExample from "@/components/UseMemoExample";

export default function Home() {
  return (
    <main>
      <Banner />
      <UseMemoExample />
    </main>
  );
}
```

If your `Banner` component is stored in a different folder, keep the import path used by your project.

## How It Works

The key part is:

```tsx
const vat = useMemo(() => {
  console.log("VAT Calculation Running");
  return (price * 10) / 100;
}, [price]);
```

- The callback calculates 10% of `price`.
- `[price]` is the dependency array.
- If `price` has not changed, React can reuse the cached result.
- If `price` changes, React recalculates the VAT.

### Expected Behavior

| User action | Count | Price | VAT | VAT recalculates? |
|---|---:|---:|---:|---|
| Initial render | 0 | 100 Tk | 10 Tk | Yes |
| Increase Count once | 1 | 100 Tk | 10 Tk | No |
| Increase Count again | 2 | 100 Tk | 10 Tk | No |
| Increase Price once | 2 | 200 Tk | 20 Tk | Yes |
| Increase Price again | 2 | 300 Tk | 30 Tk | Yes |

**Note:** React Strict Mode in development may invoke render-related logic more than once to help detect side effects. Therefore, the initial console log count may differ in development.

## How to Run

1. Install the project dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open `http://localhost:3000` in your browser.
4. Open Developer Tools → Console.
5. Click **Increase Count** and **Increase Price** to observe the difference.

## useMemo vs useCallback

| Hook | What it memoizes |
|---|---|
| `useMemo` | A calculated value |
| `useCallback` | A function reference |

## Important Note

`useMemo` is a performance optimization, not a requirement for every calculation. Use it when caching a calculation is useful; avoid adding it unnecessarily.

## Learning Progress

- [x] `useEffect`
- [x] `useCallback`
- [x] `useMemo` — basic concept and dependency array
- [ ] `useRef`
- [ ] `React.memo`
- [ ] `useReducer`
- [ ] Custom Hooks
- [ ] Context API
