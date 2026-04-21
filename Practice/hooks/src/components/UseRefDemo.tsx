import { useRef, useState } from 'react';

export default function UseRefDemo() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [typed, setTyped] = useState('');

  const focusInput = () => {
    inputRef.current?.focus();
    if (inputRef.current) inputRef.current.style.borderColor = "#6366f1";
  };

  return (
    <div className="card">
      <h2>useRef</h2>
      <p>Used to persist values between renders and access DOM elements directly.</p>
      <div className="demo-box">
        <input 
          ref={inputRef} 
          className="input-field" 
          placeholder="Type something..." 
          onChange={(e) => setTyped(e.target.value)}
        />
        <p>State Value: {typed}</p>
        <button className="btn" onClick={focusInput}>Focus Input via Ref</button>
      </div>
    </div>
  );
}
