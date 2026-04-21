import { useState, useTransition } from 'react';

export default function UseTransitionDemo() {
  const [isPending, startTransition] = useTransition();
  const [input, setInput] = useState('');
  const [list, setList] = useState<string[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInput(val); // High priority update

    startTransition(() => {
      // Low priority update
      const l = [];
      for (let i = 0; i < 10000; i++) {
        l.push(val);
      }
      setList(l);
    });
  };

  return (
    <div className="card">
      <h2>useTransition</h2>
      <p>Marks updates as transitions, allowing React to keep the UI responsive during heavy updates.</p>
      <div className="demo-box">
        <input className="input-field" value={input} onChange={handleChange} placeholder="Type fast..." />
        {isPending ? <p>Updating list...</p> : null}
        <div className="max-h-100 overflow-hidden op-muted">
          {list.map((item, i) => <span key={i}>{item} </span>)}
        </div>
      </div>
    </div>
  );
}
