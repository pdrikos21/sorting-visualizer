import { useI18n } from '../i18n/I18nContext.js';

// Counters and progress, all taken from the current frame.
export default function Statistics({ comparisons, swaps, writes, currentStep, totalSteps }) {
  const { t } = useI18n();
  // Progress = cursor / (frames.length - 1), not an estimate of running time.
  const progress = totalSteps === 0 ? 100 : Math.round((currentStep / totalSteps) * 100);

  const items = [
    { label: t('stats.comparisons'), value: comparisons },
    { label: t('stats.swaps'), value: swaps },
    { label: t('stats.writes'), value: writes },
    { label: t('stats.step'), value: `${currentStep} / ${totalSteps}` },
  ];

  return (
    <section className="panel stats" aria-label={t('stats.title')}>
      <h2>{t('stats.title')}</h2>
      <dl className="stats-grid">
        {items.map((item) => (
          <div key={item.label} className="stat">
            <dt>{item.label}</dt>
            <dd className="mono">{item.value}</dd>
          </div>
        ))}
      </dl>

      <div className="progress-row">
        <span>{t('stats.progress')}</span>
        <span className="mono">{progress}%</span>
      </div>
      <progress className="progress" value={progress} max="100" aria-label={t('stats.progress')} />
    </section>
  );
}