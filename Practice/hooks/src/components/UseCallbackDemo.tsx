import React, { useState, useCallback } from 'react';

const Button = React.memo(({ onClick, children }: { onClick: () => void, children: React.ReactNode }) => {
  console.log(`Rendering child: ${children}`);
  return (
    <button className="btn btn-secondary" onClick={onClick}>
      {children}
    </button>
  );
});

export default function UseCallbackDemo() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  // Memoized function
  const increment = useCallback(() => {
    setCount(c => c + 1);
  }, []);

  return (
    <div className="card">
      <h2>useCallback</h2>
      <p>Memoizes function definitions to prevent unnecessary child re-renders.</p>
      <div className="demo-box">
        <p>Count: {count}</p>
        <input 
          className="input-field"
          value={text} 
          onChange={e => setText(e.target.value)} 
          placeholder="Type to re-render parent" 
        />
        <Button onClick={increment}>Increment (Memoized)</Button>
        <p className="fs-small mt-small">Open console to see re-rendering behavior.</p>
      </div>
    </div>
  );
}
