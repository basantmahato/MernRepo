import { useId } from 'react';

export default function UseIdDemo() {
  const id = useId();
  return (
    <div className="card">
      <h2>useId</h2>
      <p>Generates unique IDs that are stable across server and client renders.</p>
      <div className="demo-box">
        <label htmlFor={`${id}-email`}>Email: </label>
        <input id={`${id}-email`} type="email" className="input-field" placeholder="Generated ID: email" />
        <p className="fs-small">Generated unique prefix: <strong>{id}</strong></p>
      </div>
    </div>
  );
}
