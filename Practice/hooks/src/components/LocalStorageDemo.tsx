import { useLocalStorage } from '../hooks/useLocalStorage';

export default function LocalStorageDemo() {
  const [name, setName] = useLocalStorage('user-name', 'Stranger');

  return (
    <div className="card">
      <h2>Reusable Hook (useLocalStorage)</h2>
      <p>Persists state across browser refreshes automatically.</p>
      <div className="demo-box">
        <p>Welcome back, <strong>{name}</strong>!</p>
        <input 
          className="input-field"
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          placeholder="Enter your name..."
        />
        <p className="fs-small op-muted">
          Tip: Type your name and refresh the page!
        </p>
      </div>
    </div>
  );
}
