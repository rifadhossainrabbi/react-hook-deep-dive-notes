# React Hooks শেখার নোট: `useCallback`

> এই README-টি আমার Next.js + React project-এ `useCallback` শেখার জন্য
> তৈরি। এখানে `src/app/components/Banner.tsx` component ব্যবহার করে ধাপে
> ধাপে বিষয়টি বোঝানো হয়েছে।

## সূচিপত্র

1.  [আমাদের project-এর বর্তমান অবস্থা](#১-আমাদের-project-এর-বর্তমান-অবস্থা)
2.  [প্রথমে সাধারণ function বুঝি](#২-প্রথমে-সাধারণ-function-বুঝি)
3.  [Component re-render হলে কী হয়](#৩-component-re-render-হলে-কী-হয়)
4.  [`useCallback` কী](#৪-usecallback-কী)
5.  [আমাদের Banner component-এ
    ব্যবহার](#৫-আমাদের-banner-component-এ-ব্যবহার)
6.  [Dependency array বুঝি](#৬-dependency-array-বুঝি)
7.  [Stale closure কী](#৭-stale-closure-কী)
8.  [`useCallback` কখন কাজে লাগে](#৮-usecallback-কখন-কাজে-লাগে)
9.  [Practice task](#৯-practice-task)
10. [দ্রুত মনে রাখার বিষয়](#১০-দ্রুত-মনে-রাখার-বিষয়)

------------------------------------------------------------------------

## ১. আমাদের project-এর বর্তমান অবস্থা

আমাদের project-এ `Banner` component আছে:

``` text
src/
└── app/
    ├── components/
    │   └── Banner.tsx
    └── page.tsx
```

`page.tsx` থেকে `Banner` component দেখানো হচ্ছে। তাই নতুন page বানানোর
দরকার নেই। আপাতত `Banner.tsx`-এই practice করব।

## ২. প্রথমে সাধারণ function বুঝি

``` tsx
const sayHello = () => {
  console.log('Hello');
};
```

এটি একটি সাধারণ JavaScript function। এটি call করলে browser-এর Console-এ
`Hello` দেখা যাবে।

``` tsx
sayHello();
```

মনে রাখি:

-   `sayHello` লিখলে function-এর reference বোঝায়।
-   `sayHello()` লিখলে function-টি call হয়।

## ৩. Component re-render হলে কী হয়

আমাদের component-এ state থাকলে state update হওয়ার পর React component-টি
আবার render করে।

``` tsx
const [count, setCount] = useState(0);

const sayHello = () => {
  console.log('Hello');
};
```

প্রতিবার component function আবার execute হলে component-এর ভেতরে লেখা
সাধারণ `sayHello` function-টিও সাধারণত নতুন function reference পায়।

ধারণাগতভাবে:

  Render            `sayHello` reference
  ----------------- ----------------------
  প্রথম render       Function A
  পরের render       Function B
  তার পরের render   Function C

Function-এর কাজ একই, কিন্তু reference আলাদা হতে পারে।

এটি নিজে কোনো bug নয়। তবে function-টি যদি `useEffect`-এর dependency হয়
অথবা `React.memo` করা child component-এ prop হিসেবে পাঠানো হয়, তখন
reference বদলানোর কারণে অতিরিক্ত কাজ হতে পারে।

## ৪. `useCallback` কী

`useCallback` হলো React Hook, যা dependency একই থাকা পর্যন্ত callback
function-এর reference ধরে রাখতে সাহায্য করে।

``` tsx
import { useCallback } from 'react';

const sayHello = useCallback(() => {
  console.log('Hello');
}, []);
```

এখানে:

-   `useCallback`-এর প্রথম argument হলো function।
-   দ্বিতীয় argument হলো dependency array।
-   `[]` খালি, কারণ এই callback-এর ভেতরে কোনো props বা state ব্যবহার করা
    হয়নি।

খালি dependency array থাকলে সাধারণ re-render-এর মধ্যেও React একই callback
reference ব্যবহার করে।

## ৫. আমাদের Banner component-এ ব্যবহার

`src/app/components/Banner.tsx` ফাইলটি এভাবে লিখে পরীক্ষা করতে পারি:

``` tsx
'use client';

import { useCallback, useEffect, useState } from 'react';

export default function Banner() {
  const [count, setCount] = useState(0);

  const sayHello = useCallback(() => {
    console.log('Hello');
  }, []);

  console.log('Banner render হয়েছে');

  useEffect(() => {
    console.log('sayHello dependency-এর কারণে Effect চলছে');
  }, [sayHello]);

  return (
    <div>
      <h2>Count: {count}</h2>

      <button onClick={() => setCount((previous) => previous + 1)}>
        Increase
      </button>

      <button onClick={sayHello}>
        Say Hello
      </button>
    </div>
  );
}
```

### কোডটি কীভাবে কাজ করে?

1.  Page প্রথমবার load হলে `count`-এর মান `0` থাকে।
2.  `Increase` button চাপলে `setCount` state update করে।
3.  state update হওয়ার কারণে `Banner` আবার render হয়।
4.  `useCallback` callback-এর আগের reference ধরে রাখে, কারণ dependency
    `[]` পরিবর্তন হয়নি।
5.  `useEffect`-এর dependency `sayHello`-এর reference একই থাকায় শুধু এই
    কারণে Effect আবার চলে না।
6.  `Say Hello` button চাপলে callback call হয় এবং Console-এ `Hello` দেখা
    যায়।

**খেয়াল রাখবে:** `Banner render হয়েছে` component-এর প্রতিটি render-এ log
হবে। কিন্তু `sayHello dependency-এর কারণে Effect চলছে` dependency বদলালে
চলে। Development Strict Mode-এ initial render বা Effect-এর অতিরিক্ত log
দেখা যেতে পারে।

## ৬. Dependency array বুঝি

### উদাহরণ A: খালি dependency

``` tsx
const sayHello = useCallback(() => {
  console.log('Hello');
}, []);
```

Callback-এর ভেতরে কোনো reactive state বা prop ব্যবহার করা হয়নি। তাই
dependency array খালি।

### উদাহরণ B: `count` dependency

``` tsx
const showCount = useCallback(() => {
  console.log(count);
}, [count]);
```

এখানে callback-এর ভেতরে `count` ব্যবহার করা হয়েছে। তাই `count`
dependency-তে দিতে হবে।

-   `count` একই থাকলে আগের callback reference রাখা হয়।
-   `count` পরিবর্তন হলে নতুন callback reference তৈরি হয়।

### গুরুত্বপূর্ণ: dependency বাদ দিলে কী হতে পারে?

``` tsx
const showCount = useCallback(() => {
  console.log(count);
}, []);
```

এটি ভুল হতে পারে। কারণ callback পুরোনো `count` value ধরে রাখতে পারে। একে
**stale closure** বলা হয়।

## ৭. Stale closure কী

Callback যখন আগের render-এর state বা prop value ধরে রাখে, অথচ আমরা নতুন
value আশা করি, তখন stale closure সমস্যা দেখা দিতে পারে।

ভুল উদাহরণ:

``` tsx
const showCount = useCallback(() => {
  console.log(count);
}, []);
```

সঠিক উদাহরণ:

``` tsx
const showCount = useCallback(() => {
  console.log(count);
}, [count]);
```

আর state-এর আগের value ব্যবহার করে update করতে চাইলে functional update
কাজে লাগে:

``` tsx
const increase = useCallback(() => {
  setCount((previous) => previous + 1);
}, []);
```

এখানে callback-এর ভেতরে `count` সরাসরি পড়া হচ্ছে না। তাই `count`
dependency-তে দেওয়ার প্রয়োজন নেই।

## ৮. `useCallback` কখন কাজে লাগে

1.  `React.memo` দিয়ে memoize করা child component-এ function prop
    পাঠালে।
2.  কোনো Hook-এর dependency হিসেবে function ব্যবহার করলে এবং reference
    স্থিতিশীল রাখা প্রয়োজন হলে।
3.  Profiler দিয়ে অপ্রয়োজনীয় render বা কাজ শনাক্ত করার পর performance
    optimization প্রয়োজন হলে।

### কখন ব্যবহার না করলেও চলে?

-   Function-এর reference অন্য কোথাও গুরুত্বপূর্ণ নয়।
-   Function কোনো memoized child-এ prop হিসেবে পাঠানো হচ্ছে না।
-   বাস্তবে performance সমস্যা নেই।

শুধু function আছে বলেই সব function-এ `useCallback` ব্যবহার করতে হবে না।

## ৯. Practice task

নিজে `Banner.tsx`-এ নিচের কাজগুলো করো:

-   [ ] `count` নামে state তৈরি করো, initial value `0` রাখো।
-   [ ] Increase button দিয়ে count বাড়াও।
-   [ ] `sayHello` নামে callback তৈরি করো।
-   [ ] callback-এর dependency হিসেবে `[]` ব্যবহার করো।
-   [ ] `useEffect`-এ `[sayHello]` dependency দিয়ে একটি console message
    দেখাও।
-   [ ] Increase button কয়েকবার চাপ দিয়ে Console পর্যবেক্ষণ করো।
-   [ ] `Say Hello` button চাপ দিয়ে callback call করো।
-   [ ] এবার callback-এর dependency-তে `[count]` দিয়ে কী পরিবর্তন হয়
    পরীক্ষা করো।

## ১০. দ্রুত মনে রাখার বিষয়

-   Component re-render হলে component-এর body আবার execute হয়।
-   সাধারণ function প্রতিবার render-এ নতুন reference পেতে পারে।
-   `useCallback` dependency না বদলালে callback reference স্থিতিশীল রাখতে
    সাহায্য করে।
-   `[]` মানে callback-এর কোনো reactive dependency নেই।
-   callback-এর ভেতরে state বা prop ব্যবহার করলে সঠিক dependency দিতে
    হবে।
-   `useCallback` function call করে না; function reference দেয়।
-   `useCallback` এবং `useMemo` এক জিনিস নয়।
-   `useCallback` সব function-এ ব্যবহার করা প্রয়োজন নেই।

------------------------------------------------------------------------

## পরের ধাপে শিখব

-   [ ] `React.memo` কীভাবে কাজ করে
-   [ ] `React.memo` + `useCallback` দিয়ে Parent--Child example
-   [ ] `useCallback` এবং `useMemo`-এর পার্থক্য
-   [ ] React DevTools দিয়ে re-render পর্যবেক্ষণ
