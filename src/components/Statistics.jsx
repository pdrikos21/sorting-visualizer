// Counters and progress, all taken from the current frame.
export default function Statistics({ comparisons, swaps, writes, currentStep, totalSteps }) {
  // Progress = cursor / (frames.length - 1), not an estimate of running time.
  const progress = totalSteps === 0 ? 100 : Math.round((currentStep / totalSteps) * 100);

  const items = [
    { label: 'Comparisons', value: comparisons },
    { label: 'Swaps', value: swaps },
    { label: 'Writes', value: writes },
    { label: 'Step', value: `${currentStep} / ${totalSteps}` },
  ];

  return (
    <section className="panel stats" aria-label="Statistics">
      <h2>Statistics</h2>
      <dl className="stats-grid">
        {items.map((item) => (
          <div key={item.label} className="stat">
            <dt>{item.label}</dt>
            <dd className="mono">{item.value}</dd>
          </div>
        ))}
      </dl>

      <div className="progress-row">
        <span>Progress</span>
        <span className="mono">{progress}%</span>
      </div>
      <progress className="progress" value={progress} max="100" aria-label="Progress" />
    </section>
  );
}