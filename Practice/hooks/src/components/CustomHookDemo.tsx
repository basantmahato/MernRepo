import { useToggle } from '../hooks/useToggle';

export default function CustomHookDemo() {
  const [isOn, toggle] = useToggle(false);
  const [isModalOpen, toggleModal] = useToggle(false);

  return (
    <div className="card">
      <h2>Custom Hook (useToggle)</h2>
      <p>Custom hooks allow you to extract component logic into reusable functions.</p>
      <div className="demo-box">
        <div className="mb-medium">
          <p>Light Switch: <strong>{isOn ? 'ON 💡' : 'OFF 🌑'}</strong></p>
          <button className="btn" onClick={toggle}>Toggle Light</button>
        </div>

        <div className="border-top pt-medium">
          <button className="btn btn-secondary" onClick={toggleModal}>
            {isModalOpen ? 'Close Secret Message' : 'Open Secret Message'}
          </button>
          
          {isModalOpen && (
            <div className="code-block mt-medium">
              Peek-a-boo! Custom hooks make this logic reusable.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
