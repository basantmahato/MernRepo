import { useState, useLayoutEffect, useRef } from 'react';

export default function UseLayoutEffectDemo() {
  const [value, setValue] = useState(0);
  const divRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (divRef.current) {
      const { height } = divRef.current.getBoundingClientRect();
      console.log('Div height captured before paint:', height);
    }
  }, [value]);

  return (
    <div className="card">
      <h2>useLayoutEffect</h2>
      <p>Synchronous version of useEffect. Fires after DOM mutations but before browser paint.</p>
      <div className="demo-box">
        <div ref={divRef} className="p-dynamic" style={{ '--box-padding': `${value}px` } as React.CSSProperties}>
          Box with dynamic padding: {value}px
        </div>
        <button className="btn" onClick={() => setValue(v => (v + 10) % 50)}>
          Change Box Size
        </button>
      </div>
    </div>
  );
}
