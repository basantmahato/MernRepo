import { useState, useMemo } from 'react';

export default function UseMemoDemo() {
  const [count, setCount] = useState(0);
  const [otherState, setOtherState] = useState(false);

  const expensiveCalculation = (num: number) => {
    console.log('Calculating memo...');
    for (let i = 0; i < 100000000; i++) {} // Simulate slowness
    return num * 2;
  };

  const calculatedValue = useMemo(() => expensiveCalculation(count), [count]);

  return (
    <div className="card">
      <h2>useMemo</h2>
      <p>Memoizes values to avoid expensive recalculations on every render.</p>
      <div className="demo-box">
        <p>Count (Expensive): {count}</p>
        <p>Doubled Value: <span className="badge">{calculatedValue}</span></p>
        <button className="btn" onClick={() => setCount(c => c + 1)}>Increment Count</button>
        <button className="btn btn-secondary" onClick={() => setOtherState(!otherState)}>
          Toggle Other State ({String(otherState)})
        </button>
        <p className="fs-small mt-small">*Notice how toggling state doesn't delay render.</p>
      </div>
    </div>
  );
}
