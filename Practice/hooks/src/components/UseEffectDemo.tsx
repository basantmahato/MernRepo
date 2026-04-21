import { useState, useEffect } from 'react';

export default function UseEffectDemo() {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    
    // Cleanup function
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="card">
      <h2>useEffect</h2>
      <p>Handles side effects like subscriptions, fetching data, or manual DOM mutations.</p>
      <div className="demo-box">
        <p>Resize your window to see it in action:</p>
        <p>Window Width: <span className="badge">{windowWidth}px</span></p>
      </div>
    </div>
  );
}
