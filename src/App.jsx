import React from 'react';
import FIFO from './scenes/FIFO.jsx';
import SJF from './scenes/SJF.jsx';
import PriorityScene from './scenes/Priority.jsx';
import RoundRobin from './scenes/RoundRobin.jsx';

/**
 * Main application component. It stitches together the various
 * scheduling visualisations and provides a brief introduction to
 * orient the user. Each algorithm is rendered in its own section to
 * encourage a museum-like experience: the viewer scrolls through
 * each exhibit at their own pace.
 */
const App = () => {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Algoritmos de Planificación del CPU</h1>
        <p className="app-tagline">
          Explora cómo funcionan FIFO, SJF, Prioridad y Round Robin a través de
          animaciones simples y narración pedagógica.
        </p>
      </header>
      <main className="app-content">
        <FIFO />
        <SJF />
        <PriorityScene />
        <RoundRobin />
      </main>
    </div>
  );
};

export default App;