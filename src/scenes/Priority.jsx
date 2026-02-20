import React, { useState } from 'react';
import { AnimatePresence, LayoutGroup } from 'framer-motion';
import ProcessCard from '../components/ProcessCard.jsx';

/**
 * Priority scheduling visualisation. Processes are assigned a
 * numerical priority; the one with the highest priority (lowest
 * number) is chosen next. When two processes share the same
 * priority they are executed in arrival order. Narration and
 * highlights call out the selection criteria.
 */
const PriorityScene = () => {
  const initialProcesses = [
    { id: 'A', priority: 3 },
    { id: 'B', priority: 1 },
    { id: 'C', priority: 2 },
    { id: 'D', priority: 1 }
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
      // Highest priority means smallest priority value
      const sorted = [...queue].sort((a, b) => a.priority - b.priority);
      const next = sorted[0];
      // If multiple share the same priority, the order in
      // 'sorted' preserves their relative ordering due to stable sort.
      setHighlightId(next.id);
      setNarration(
        `Seleccionando el proceso ${next.id} con prioridad ${next.priority} (1 es más alto).`
      );
      await wait(1200);
      setHighlightId(null);
      setCpu([next]);
      setReadyQueue(queue.filter((p) => p.id !== next.id));
      setNarration(`Ejecutando el proceso ${next.id}...`);
      await wait(1500);
      setCpu([]);
      setDoneQueue((prev) => [...prev, next]);
      setNarration(`El proceso ${next.id} ha terminado.`);
      await wait(800);
      queue = queue.filter((p) => p.id !== next.id);
    }
    setNarration('Todos los procesos han sido ejecutados.');
    setPlaying(false);
  };

  return (
    <section className="scene">
      <h2>Prioridad</h2>
      <p className="scene-subtitle">Elige el proceso con la prioridad más alta (valor más bajo).</p>
      <div className="description">
        <p>La planificación por prioridad selecciona procesos según un valor de prioridad. Al romper empates se respeta el orden de llegada. Atención: prioridades bajas (valor alto) pueden sufrir inanición sin envejecimiento (aging).</p>
        <p style={{marginTop:'0.4rem'}}><strong>¿Por qué estas prioridades?</strong> B (prio 1) y D (prio 1) simulan tareas críticas del sistema (ej. manejo de interrupciones); C (prio 2) representa un servicio de usuario importante; A (prio 3) es un proceso de fondo como un respaldo. Notar que B y D comparten prioridad: el algoritmo desempata por orden de llegada (B primero), mostrando la estabilidad del planificador.</p>
      </div>
      <div className="indicator">La prioridad 1 es la más alta</div>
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
                    priority={p.priority}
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
                  <ProcessCard key={p.id} id={p.id} priority={p.priority} selected={true} />
                ))}
              </AnimatePresence>
            </div>
          </div>
          <div className="done-container">
            <h3>Completado</h3>
            <div className="done">
              <AnimatePresence>
                {doneQueue.map((p) => (
                  <ProcessCard key={p.id} id={p.id} priority={p.priority} selected={false} />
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

export default PriorityScene;