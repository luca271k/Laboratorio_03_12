import React, { useState } from 'react';
import confetti from 'canvas-confetti';

export default function App() {
  const [count, setCount] = useState(0);

  const clicca = () => {
    setCount(count + 1);
    confetti();
  };

  return React.createElement(
    'button',
    { onClick: clicca, style: { fontSize: '24px', padding: '20px', margin: '50px' } },
    `Hai cliccato ${count} volte`
  );
}
