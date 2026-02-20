import React, { useState } from 'react';
import { AnimatePresence, LayoutGroup } from 'framer-motion';
import ProcessCard from '../components/ProcessCard.jsx';

/**
 * Round Robin visualisation. Each process receives a fixed
 * time quantum. If a process doesn't finish during its quantum it
 * returns to the end of the queue to await another turn. This
 * component demonstrates the rotation by repeatedly popping the
 * first process from the queue, executing it for a slice, then
 * re-queuing or completing it as appropriate.
 */
const RoundRobin = () => {
  const timeQuantum = 2;
  const initialProcesses = [
    { id: 'A', burst: 5, remaining: 5 },
    { id: 'B', burst: 4, remaining: 4 },
    { id: 'C', burst: 3, remaining: 3 }
  ];

  const [readyQueue, setReadyQueue] = useState(initialProcesses);
  const [cpu, setCpu] = useState([]);
  const [doneQueue, setDoneQueue] = useState([]);
  const [narration, setNarration] = useState('');
  const [playing, setPlaying] = useState(false);
  const [highlightId, setHighlightId] = useState(null);

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const reset = () => {
    setReadyQueue(initialProcesses.map((p) => ({ ...p })));
    setCpu([]);
    setDoneQueue([]);
    setNarration('');
    setHighlightId(null);
    setPlaying(false);
  };

  const run = async () => {
    if (playing) return;
    setPlaying(true);
    let queue = readyQueue.map((p) => ({ ...p }));
    while (queue.length > 0) {
      const current = queue.shift();
      setHighlightId(current.id);
      setNarration(
        `Ejecutando ${current.id} por un quantum de ${timeQuantum} unidades (restan ${current.remaining}).`
      );
      setCpu([current]);
      setReadyQueue(queue.map((p) => ({ ...p })));
      // Simula el uso de CPU durante el quantum
      await wait(1500);
      // Reduce el tiempo restante
      current.remaining -= timeQuantum;
      if (current.remaining > 0) {
        // Aún quedan ciclos; vuelve al final de la cola
        setNarration(
          `El proceso ${current.id} no ha terminado. Regresa al final con ${current.remaining} restantes.`
        );
        setCpu([]);
        queue.push(current);
        // Actualizar las colas para animación
        setReadyQueue(queue.map((p) => ({ ...p })));
        await wait(1200);
      } else {
        // Proceso completado
        setNarration(`El proceso ${current.id} ha finalizado.`);
        setCpu([]);
        setDoneQueue((prev) => [...prev, { ...current, remaining: 0 }]);
        await wait(800);
      }
    }
    setHighlightId(null);
    setNarration('Todos los procesos han sido ejecutados.');
    setPlaying(false);
  };

  return (
    <section className="scene">
      <h2>Round Robin</h2>
      <p className="scene-subtitle">
        Cada proceso obtiene un quantum fijo de tiempo y vuelve al final si
        no termina.
      </p>
      <div className="description">
        <p>Round Robin reparte la CPU en porciones iguales (quantum). Buena para sistemas interactivos: reduce latencia por proceso pero incrementa overhead de cambio de contexto. Complejidad aproximada: O(n) por ciclo.</p>
        <p style={{marginTop:'0.4rem'}}><strong>¿Por qué estas cargas?</strong> A (burst 5) simula un editor de texto que necesita varios ciclos; B (burst 4) un reproductor multimedia; C (burst 3) un navegador web. Con quantum = 2, ningún proceso acapara la CPU: A necesitará 3 turnos, B necesitará 2 turnos y C necesitará 2 turnos para completarse, demostrando la rotación equitativa y el re-encolamiento al final.</p>
      </div>
      <div className="indicator">Quantum: {timeQuantum}</div>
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
                    remaining={p.remaining}
                    selected={highlightId === p.id && cpu.length === 0}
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
                  <ProcessCard key={p.id} id={p.id} burst={p.burst} remaining={p.remaining} selected={true} />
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

export default RoundRobin;