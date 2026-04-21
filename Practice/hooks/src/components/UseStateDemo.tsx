import { useState } from 'react';

export default function UseStateDemo() {
  const [count, setCount] = useState(0);

  return (
    <div className="card">
      <h2>useState</h2>
      <p>The most basic hook for managing state in functional components.</p>
      <div className="demo-box">
        <p>Current Count: <strong>{count}</strong></p>
        <div className="flex gap-medium">
          <button className="btn" onClick={() => setCount(count + 1)}>Increment</button>
          <button className="btn btn-secondary" onClick={() => setCount(0)}>Reset</button>
        </div>
      </div>
    </div>
  );
}
