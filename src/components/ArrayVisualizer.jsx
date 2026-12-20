import ArrayBar from './ArrayBar.jsx';
import { useI18n } from '../i18n/I18nContext.js';

// Visual state of a bar for each frame operation (when the bar is active).
// Explanatory operations (pivot, count, radix, split, merge, heapify, gap)
// fall back to "marked" (purple).
const ACTIVE_STATE = {
  compare: 'comparing',
  swap: 'swapping',
  write: 'swapping',
  mark: 'finalized',
};

const SHOW_LABELS_UP_TO = 30; // value labels only when bars are wide enough

function getBarState(index, operation, activeIndices, markedIndices, finalizedIndices) {
  if (operation === 'complete') return 'finalized';
  if (activeIndices.includes(index)) return ACTIVE_STATE[operation] ?? 'marked';
  if (markedIndices.includes(index)) return 'marked';
  if (finalizedIndices.includes(index)) return 'finalized';
  return 'default';
}

// Draws the bars and the legend for the current frame.
export default function ArrayVisualizer({
  values,
  operation,
  activeIndices,
  markedIndices,
  finalizedIndices,
  range,
  message,
  legend,
}) {
  const { t, l } = useI18n();
  const maxValue = Math.max(...values, 1);
  const showLabels = values.length <= SHOW_LABELS_UP_TO;
  // Bars outside the current [lo, hi] range are dimmed (range = null means whole array).
  const isOutside = (index) => range !== null && (index < range[0] || index > range[1]);

  return (
    <section className="panel visualizer" aria-label={t('visualizer.label')}>
      <p className="message" aria-live="polite">
        <span className={`op-tag op-${operation}`}>{t(`op.${operation}`)}</span>
        {t(message.key, message.params)}
      </p>

      <div className="bars">
        {values.map((value, index) => (
          <ArrayBar
            key={index}
            value={value}
            maxValue={maxValue}
            showLabel={showLabels}
            dimmed={isOutside(index)}
            state={getBarState(index, operation, activeIndices, markedIndices, finalizedIndices)}
          />
        ))}
      </div>

      {/* Every color also has a text label (not color-only feedback). */}
      <ul className="legend">
        {legend.map((item) => (
          <li key={item.state}>
            <span className={`swatch bar-${item.state}`} aria-hidden="true" />
            {l(item.label)}
          </li>
        ))}
      </ul>
    </section>
  );
}