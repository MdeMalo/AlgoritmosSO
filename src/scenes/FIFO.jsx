import React, { useState } from 'react';
import { AnimatePresence, LayoutGroup } from 'framer-motion';
import ProcessCard from '../components/ProcessCard.jsx';

/**
 * FIFO (First In, First Out) visualisation. Processes are
 * executed strictly in the order that they arrive. Once a process
 * enters the CPU, it runs to completion before the next one
 * starts. This component demonstrates the behaviour by moving
 * cards between the Ready queue, the CPU and the Done list.
 */
const FIFO = () => {
  // Define some fixed processes for demonstration. Each one has a
  // unique id and a burst time (unused for timing in this demo). The
  // burst times are kept small to visually differentiate them in
  // other algorithms but not used here.
  const initialProcesses = [
    { id: 'A', burst: 4 },
    { id: 'B', burst: 2 },
    { id: 'C', burst: 3 }
  ];

  const [readyQueue, setReadyQueue] = useState(initialProcesses);
  const [cpu, setCpu] = useState([]);
  const [doneQueue, setDoneQueue] = useState([]);
  const [playing, setPlaying] = useState(false);
  const [narration, setNarration] = useState('');

  // Helper for delaying between steps. Returns a promise that
  // resolves after the specified number of milliseconds.
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  // Reset the scene to its initial state.
  const reset = () => {
    setReadyQueue(initialProcesses);
    setCpu([]);
    setDoneQueue([]);
    setNarration('');
    setPlaying(false);
  };

  // Runs the FIFO scheduling sequence. Processes are moved from
  // readyQueue to CPU one by one. When a process finishes it is
  // placed into the doneQueue. Narration text is updated to
  // describe what is happening at each stage.
  const run = async () => {
    if (playing) return;
    setPlaying(true);
    let queue = [...readyQueue];
    for (let i = 0; i < queue.length; i++) {
      const p = queue[i];
      // Indicate that the process is entering the CPU
      setNarration(`El proceso ${p.id} entra en la CPU.`);
      setCpu([p]);
      setReadyQueue(queue.slice(i + 1));
      await wait(1500);
      // Process leaves CPU and moves to done
      setNarration(`El proceso ${p.id} ha terminado.`);
      setCpu([]);
      setDoneQueue((prev) => [...prev, p]);
      await wait(800);
    }
    setNarration('Todos los procesos han sido ejecutados.');
    setPlaying(false);
  };

  return (
    <section className="scene">
      <h2>FIFO (First In, First Out)</h2>
      <p className="scene-subtitle">Procesa las tareas estrictamente en el orden de llegada.</p>
      <div className="description">
        <p>FIFO (también FCFS) atiende procesos según su orden de llegada. Es justo y sencillo, pero puede causar tiempo de espera alto si un proceso largo llega primero. Complejidad: O(n).</p>
        <p style={{marginTop:'0.4rem'}}><strong>¿Por qué estas cargas?</strong> A (burst 4) simula un proceso pesado como compilación; B (burst 2) representa una tarea ligera como lectura de archivo; C (burst 3) es intermedia, como una consulta a base de datos. FIFO los ejecuta en orden de llegada sin importar la duración, lo que muestra cómo un proceso largo al inicio retrasa a los demás (efecto convoy).</p>
      </div>
      <div className="visual">
        <LayoutGroup>
          <div className="queue-container">
            <h3>Cola de Listos</h3>
            <div className="queue">
              <AnimatePresence>
                {readyQueue.map((p) => (
                  <ProcessCard key={p.id} id={p.id} burst={p.burst} selected={false} />
                ))}
              </AnimatePresence>
            </div>
          </div>
          <div className="cpu-container">
            <h3>CPU</h3>
            <div className="cpu">
              <AnimatePresence>
                {cpu.map((p) => (
                  <ProcessCard key={p.id} id={p.id} burst={p.burst} selected={true} />
                ))}
              </AnimatePresence>
            </div>
          </div>
          <div className="done-container">
            <h3>Completado</h3>
            <div className="done">
              <AnimatePresence>
                {doneQueue.map((p) => (
                  <ProcessCard key={p.id} id={p.id} burst={p.burst} selected={false} />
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

export default FIFO;