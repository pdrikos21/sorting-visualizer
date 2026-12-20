import { useI18n } from '../i18n/I18nContext.js';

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
  const { t, l } = useI18n();
  const isRunning = status === 'running';
  const isCompleted = status === 'completed';
  const startLabel = status === 'paused' ? t('controls.resume') : t('controls.start');

  return (
    <section className="panel control-panel" aria-label={t('controls.label')}>
      <div className="control">
        <label htmlFor="algorithm">{t('controls.algorithm')}</label>
        <select
          id="algorithm"
          value={algorithm}
          onChange={(event) => onAlgorithmChange(event.target.value)}
        >
          {/* One option group per category, in the order of guide.json */}
          {Object.entries(categories).map(([categoryId, category]) => (
            <optgroup key={categoryId} label={l(category.label)}>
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
          {t('controls.size')} <span className="mono">{size}</span>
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
          {t('controls.delay')} <span className="mono">{speed} ms</span>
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
            {t('controls.pause')}
          </button>
        ) : (
          <button type="button" className="btn btn-primary" onClick={onStart} disabled={isCompleted}>
            {startLabel}
          </button>
        )}
        <button type="button" className="btn" onClick={onNext} disabled={isRunning || isCompleted}>
          {t('controls.next')}
        </button>
        <button type="button" className="btn" onClick={onReset}>
          {t('controls.reset')}
        </button>
        <button type="button" className="btn" onClick={onShuffle}>
          {t('controls.shuffle')}
        </button>
      </div>
    </section>
  );
}