
import React, { useState } from 'react';
import './App.css';

function App() {
  const [color, setColor] = useState('orange');

  const colors = [
    'red',
    'blue',
    'green',
    'pink',
    'purple',
    'yellow',
    'black',
    'white',
    'cyan',
    'magenta',
    'coral',
    'gold',
    'tomato',
    'teal',
    'violet'
  ];

  return (
    <div className="app" style={{ backgroundColor: color }}>
      <h2>Click a button to change color</h2>

      {colors.map((c) => (
        <button
          key={c}
          onClick={() => setColor(c)}
        >
          {c.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export default App;