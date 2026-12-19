// Inputs and buttons. Holds no state: every change goes up through a callback.
export default function ControlPanel({
  algorithms,
  categories,
  algorithm,
  size,
  speed,
  status,
  onStart,
  onPause,
  onNext,
  onReset,
  onShuffle,
  onAlgorithmChange,
  onSizeChange,
  onSpeedChange,
}) {
  const isRunning = status === 'running';
  const isCompleted = status === 'completed';
  const startLabel = status === 'paused' ? 'Resume' : 'Start';

  return (
    <section className="panel control-panel" aria-label="Controls">
      <div className="control">
        <label htmlFor="algorithm">Algorithm</label>
        <select
          id="algorithm"
          value={algorithm}
          onChange={(event) => onAlgorithmChange(event.target.value)}
        >
          {/* One option group per category, in the order of guide.json */}
          {Object.entries(categories).map(([categoryId, category]) => (
            <optgroup key={categoryId} label={category.label}>
              {Object.entries(algorithms)
                .filter(([, info]) => info.category === categoryId)
                .map(([id, info]) => (
                  <option key={id} value={id}>
                    {info.name}
                  </option>
                ))}
            </optgroup>
          ))}
        </select>
      </div>

      <div className="control">
        <label htmlFor="size">
          Array size <span className="mono">{size}</span>
        </label>
        <input
          id="size"
          type="range"
          min="5"
          max="60"
          value={size}
          onChange={(event) => onSizeChange(Number(event.target.value))}
        />
      </div>

      <div className="control">
        <label htmlFor="speed">
          Delay per step <span className="mono">{speed} ms</span>
        </label>
        <input
          id="speed"
          type="range"
          min="50"
          max="1000"
          step="50"
          value={speed}
          onChange={(event) => onSpeedChange(Number(event.target.value))}
        />
      </div>

      <div className="buttons">
        {isRunning ? (
          <button type="button" className="btn btn-primary" onClick={onPause}>
            Pause
          </button>
        ) : (
          <button type="button" className="btn btn-primary" onClick={onStart} disabled={isCompleted}>
            {startLabel}
          </button>
        )}
        <button type="button" className="btn" onClick={onNext} disabled={isRunning || isCompleted}>
          Next step
        </button>
        <button type="button" className="btn" onClick={onReset}>
          Reset
        </button>
        <button type="button" className="btn" onClick={onShuffle}>
          Shuffle
        </button>
      </div>
    </section>
  );
}