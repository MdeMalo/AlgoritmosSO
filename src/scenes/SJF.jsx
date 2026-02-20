import React, { useState } from 'react';
import { AnimatePresence, LayoutGroup } from 'framer-motion';
import ProcessCard from '../components/ProcessCard.jsx';

/**
 * SJF (Shortest Job First) visualisation. At each step the process
 * with the smallest burst time is selected to run next. The
 * remaining processes wait in the ready queue. A highlight
 * indicates which process will be chosen. Once a process completes
 * it is moved to the completed list.
 */
const SJF = () => {
  const initialProcesses = [
    { id: 'A', burst: 6 },
    { id: 'B', burst: 2 },
    { id: 'C', burst: 4 }
  ];

  const [readyQueue, setReadyQueue] = useState(initialProcesses);
  const [cpu, setCpu] = useState([]);
  const [doneQueue, setDoneQueue] = useState([]);
  const [highlightId, setHighlightId] = useState(null);
  const [narration, setNarration] = useState('');
  const [playing, setPlaying] = useState(false);

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const reset = () => {
    setReadyQueue(initialProcesses);
    setCpu([]);
    setDoneQueue([]);
    setHighlightId(null);
    setNarration('');
    setPlaying(false);
  };

  const run = async () => {
    if (playing) return;
    setPlaying(true);
    let queue = [...readyQueue];
    while (queue.length > 0) {
      // Determine the process with the smallest burst time
      const sorted = [...queue].sort((a, b) => a.burst - b.burst);
      const next = sorted[0];
      setHighlightId(next.id);
      setNarration(`El proceso ${next.id} (${next.burst}) tiene el menor tiempo de ráfaga.`);
      await wait(1200);
      // Move selected process to CPU
      setHighlightId(null);
      setCpu([next]);
      setReadyQueue(queue.filter((p) => p.id !== next.id));
      setNarration(`Ejecutando el proceso ${next.id} (${next.burst})...`);
      await wait(1500);
      // Move to done
      setCpu([]);
      setDoneQueue((prev) => [...prev, next]);
      setNarration(`El proceso ${next.id} ha terminado.`);
      await wait(800);
      // Remove from queue for next iteration
      queue = queue.filter((p) => p.id !== next.id);
    }
    setNarration('Todos los procesos han sido ejecutados.');
    setPlaying(false);
  };

  return (
    <section className="scene">
      <h2>SJF (Shortest Job First)</h2>
      <p className="scene-subtitle">Selecciona el proceso con la menor duración de ráfaga.</p>
      <div className="description">
        <p>SJF selecciona siempre el proceso con menor tiempo de ráfaga restante. Es eficiente para minimizar el tiempo medio de espera, pero puede causar inanición de procesos largos. Complejidad típica: O(n log n) por selección con ordenamiento.</p>
        <p style={{marginTop:'0.4rem'}}><strong>¿Por qué estas cargas?</strong> A (burst 6) representa un proceso largo como renderizado de video; B (burst 2) es una tarea corta como un ping de red; C (burst 4) es intermedia, como comprimir un archivo. SJF ejecutará B → C → A, demostrando que los procesos cortos terminan primero y el proceso largo A queda al final, lo que reduce el tiempo medio de espera global.</p>
      </div>
      <div className="indicator">SJF elige el proceso más corto (no preemptivo en esta demo)</div>
      <div className="visual">
        <LayoutGroup>
          <div className="queue-container">
            <h3>Cola de Listos</h3>
            <div className="queue">
              <AnimatePresence>
                {readyQueue.map((p) => (
                  <ProcessCard
                    key={p.id}
                    id={p.id}
                    burst={p.burst}
                    selected={highlightId === p.id}
                  />
                ))}
              </AnimatePresence>
            </div>
          </div>
          <div className="cpu-container">
            <h3>CPU</h3>
            <div className="cpu">
              <AnimatePresence>
                {cpu.map((p) => (
                  <ProcessCard key={p.id} id={p.id} burst={p.burst} remaining={0} selected={true} />
                ))}
              </AnimatePresence>
            </div>
          </div>
          <div className="done-container">
            <h3>Completado</h3>
            <div className="done">
              <AnimatePresence>
                {doneQueue.map((p) => (
                  <ProcessCard key={p.id} id={p.id} burst={p.burst} remaining={0} selected={false} />
                ))}
              </AnimatePresence>
            </div>
          </div>
        </LayoutGroup>
      </div>
      <div className="controls">
        <button onClick={run} disabled={playing || readyQueue.length === 0}>Reproducir</button>
        <button onClick={reset}>Reiniciar</button>
      </div>
      <p className="narration">{narration}</p>
    </section>
  );
};

export default SJF;