import { useEffect, useMemo, useState } from 'react';
import LanguageSwitch from './components/LanguageSwitch.jsx';
import ControlPanel from './components/ControlPanel.jsx';
import ArrayVisualizer from './components/ArrayVisualizer.jsx';
import Statistics from './components/Statistics.jsx';
import AlgorithmInfo from './components/AlgorithmInfo.jsx';
import Guide from './components/Guide.jsx';
import { ALGORITHMS, compareAll, generateArray } from './algorithms/index.js';
import algorithmInfo from './data/algorithmInfo.json';
import guide from './data/guide.json';
import { I18nContext } from './i18n/I18nContext.js';
import { initialLanguage, localized, saveLanguage, translate } from './i18n/index.js';

const DEFAULT_SIZE = 20;
const DEFAULT_SPEED = 300; // ms per step

// App owns all state. Children only receive values and call callbacks.
export default function App() {
  const [size, setSize] = useState(DEFAULT_SIZE);
  // Lazy initializer: the random array is generated once, not on every render.
  const [initialArray, setInitialArray] = useState(() => generateArray(DEFAULT_SIZE));
  const [algorithm, setAlgorithm] = useState('bubble');
  const [speed, setSpeed] = useState(DEFAULT_SPEED);
  const [cursor, setCursor] = useState(0);
  const [status, setStatus] = useState('idle'); // idle | running | paused | completed
  const [language, setLanguage] = useState(initialLanguage); // interface language: en | el

  // Translation helpers shared with every component through context.
  // t(key, params) translates interface texts; l(value) picks the language of { en, el } JSON content.
  const i18n = useMemo(
    () => ({
      language,
      t: (key, params) => translate(language, key, params),
      l: (value) => localized(language, value),
    }),
    [language],
  );

  // Remember the choice and tell the browser (screen readers, Greek upper-case rules).
  useEffect(() => {
    saveLanguage(language);
    document.documentElement.lang = language;
  }, [language]);

  // All frames are computed once per (algorithm, dataset) pair.
  const frames = useMemo(() => ALGORITHMS[algorithm](initialArray), [algorithm, initialArray]);
  const lastIndex = frames.length - 1;
  // Current values, counters and highlights are all derived from one frame (single source of truth).
  const frame = frames[cursor];
  // Final counters of every algorithm on the same dataset, for the guide's comparison table.
  const comparison = useMemo(() => compareAll(initialArray), [initialArray]);

  // Playback: while running, schedule exactly one timer for the next frame.
  // The cleanup clears it whenever cursor/speed/status change or on unmount,
  // so there are never two timers alive at the same time.
  useEffect(() => {
    if (status !== 'running') return undefined;

    const timerId = setTimeout(() => {
      const next = cursor + 1;
      setCursor(next);
      if (next >= lastIndex) setStatus('completed');
    }, speed);

    return () => clearTimeout(timerId);
  }, [status, cursor, speed, lastIndex]);

  // Stop playback and go back to the first frame (used by every "new data" action).
  function rewind() {
    setCursor(0);
    setStatus('idle');
  }

  function handleStart() {
    if (status === 'idle' || status === 'paused') setStatus('running');
  }

  function handlePause() {
    if (status === 'running') setStatus('paused');
  }

  function handleNext() {
    if (status === 'running' || status === 'completed') return;
    const next = Math.min(cursor + 1, lastIndex);
    setCursor(next);
    setStatus(next >= lastIndex ? 'completed' : 'paused');
  }

  // Reset keeps the same dataset.
  function handleReset() {
    rewind();
  }

  // Shuffle creates a new dataset of the current size.
  function handleShuffle() {
    setInitialArray(generateArray(size));
    rewind();
  }

  function handleAlgorithmChange(nextAlgorithm) {
    setAlgorithm(nextAlgorithm);
    rewind();
  }

  function handleSizeChange(nextSize) {
    setSize(nextSize);
    setInitialArray(generateArray(nextSize));
    rewind();
  }

  // Changing speed only re-runs the effect: the old timer is cleared first.
  function handleSpeedChange(nextSpeed) {
    setSpeed(nextSpeed);
  }

  return (
    <I18nContext.Provider value={i18n}>
      <div className="app">
        <header className="app-header">
          <h1>
            Algorithm Lab <span className="app-subtitle">{i18n.t('app.subtitle')}</span>
          </h1>
          <div className="header-tools">
            <LanguageSwitch onChange={setLanguage} />
            <span className={`status-badge status-${status}`}>{i18n.t(`status.${status}`)}</span>
          </div>
        </header>

        <ControlPanel
          algorithms={algorithmInfo}
          categories={guide.categories}
          algorithm={algorithm}
          size={size}
          speed={speed}
          status={status}
          onStart={handleStart}
          onPause={handlePause}
          onNext={handleNext}
          onReset={handleReset}
          onShuffle={handleShuffle}
          onAlgorithmChange={handleAlgorithmChange}
          onSizeChange={handleSizeChange}
          onSpeedChange={handleSpeedChange}
        />

        <main className="layout">
          <ArrayVisualizer
            values={frame.values}
            operation={frame.operation}
            activeIndices={frame.activeIndices}
            markedIndices={frame.markedIndices}
            finalizedIndices={frame.finalizedIndices}
            range={frame.range}
            message={frame.message}
            legend={guide.colors}
          />

          <aside className="sidebar">
            <Statistics
              comparisons={frame.comparisons}
              swaps={frame.swaps}
              writes={frame.writes}
              currentStep={cursor}
              totalSteps={lastIndex}
            />
            <AlgorithmInfo metadata={algorithmInfo[algorithm]} activeLine={frame.pseudocodeLine} />
          </aside>
        </main>

        <Guide
          guide={guide}
          algorithms={algorithmInfo}
          results={comparison}
          currentAlgorithm={algorithm}
          onSelectAlgorithm={handleAlgorithmChange}
        />
      </div>
    </I18nContext.Provider>
  );
}