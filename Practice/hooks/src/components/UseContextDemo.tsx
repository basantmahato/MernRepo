import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext<{theme: string, toggle: () => void} | undefined>(undefined);

function Display() {
  const context = useContext(ThemeContext);
  return (
    <div 
      className="bg-theme-aware" 
      style={{ 
        '--theme-bg': context?.theme === 'dark' ? '#334155' : '#e2e8f0',
        '--theme-color': context?.theme === 'dark' ? 'white' : 'black'
      } as React.CSSProperties}
    >
      The current theme is: <strong>{context?.theme}</strong>
    </div>
  );
}

export default function UseContextDemo() {
  const [theme, setTheme] = useState('dark');
  const toggle = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  return (
    <div className="card">
      <h2>useContext</h2>
      <p>Passes data through the component tree without manual prop drilling.</p>
      <ThemeContext.Provider value={{ theme, toggle }}>
        <div className="demo-box">
          <button className="btn" onClick={toggle}>Toggle Theme Context</button>
          <Display />
        </div>
      </ThemeContext.Provider>
    </div>
  );
}
