import React from 'react';
import { motion } from 'framer-motion';

/**
 * ProcessCard: shows a process label and a small meta line.
 * Optional props: `burst`, `remaining`, `priority`, `progress`.
 * When `burst` and `remaining` are provided a small progress bar
 * visualises completion.
 */
const ProcessCard = ({ id, burst, remaining, priority, progress = 0, selected }) => {
  // Compute progress percentage if burst/remaining provided
  let percent = 0;
  if (typeof burst === 'number' && typeof remaining === 'number') {
    percent = Math.max(0, Math.min(100, Math.round((1 - remaining / Math.max(1, burst)) * 100)));
  } else if (typeof progress === 'number') {
    percent = Math.max(0, Math.min(100, Math.round(progress * 100)));
  }

  // Build meta text
  const metaParts = [];
  if (typeof burst === 'number') metaParts.push(`burst ${burst}`);
  if (typeof remaining === 'number') metaParts.push(`rest ${remaining}`);
  if (typeof priority === 'number') metaParts.push(`prio ${priority}`);

  return (
    <motion.div
      className={`process-card${selected ? ' selected' : ''}`}
      layout
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
    >
      <div className="label">{id}</div>
      {metaParts.length > 0 && <div className="meta">{metaParts.join(' · ')}</div>}
      {percent > 0 && (
        <div className="progress" aria-hidden>
          <div className="progress-bar" style={{ width: `${percent}%` }} />
        </div>
      )}
    </motion.div>
  );
};

export default ProcessCard;