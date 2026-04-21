import { useState, useDeferredValue, useMemo } from 'react';

export default function UseDeferredValueDemo() {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);

  const list = useMemo(() => {
    const l = [];
    for (let i = 0; i < 5000; i++) {
      l.push(<div key={i}>Result for {deferredQuery} #{i}</div>);
    }
    return l;
  }, [deferredQuery]);

  return (
    <div className="card">
      <h2>useDeferredValue</h2>
      <p>Defers updating a part of the UI until more urgent updates are finished.</p>
      <div className="demo-box">
        <input 
          className="input-field" 
          value={query} 
          onChange={e => setQuery(e.target.value)} 
          placeholder="Search (deferred list update)..." 
        />
        <div className="op-muted">
          <p className="fs-small">List updates are deferred to keep input responsive.</p>
        </div>
        <div className="overflow-auto max-h-100 bg-glass mt-medium pt-small">
          {list}
        </div>
      </div>
    </div>
  );
}
