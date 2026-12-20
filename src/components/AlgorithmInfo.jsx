import { useI18n } from '../i18n/I18nContext.js';

// Key idea, step-by-step explanation, complexity, stability, use cases and
// pseudocode of the selected algorithm. The pseudocode line of the current frame is highlighted.
export default function AlgorithmInfo({ metadata, activeLine }) {
  const { t, l } = useI18n();
  const { name, complexity, stable, pseudocode } = metadata;
  // Texts written in both languages in algorithmInfo.json.
  const idea = l(metadata.idea);
  const description = l(metadata.description);
  const steps = l(metadata.steps);
  const whenToUse = l(metadata.whenToUse);

  return (
    <section className="panel info" aria-label={t('info.label')}>
      <h2>{name}</h2>
      <p className="idea">{idea}</p>
      <p className="description">{description}</p>

      <h3>{t('info.howItWorks')}</h3>
      <ol className="steps">
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>

      <h3>{t('info.complexity')}</h3>
      <table className="complexity">
        <thead>
          <tr>
            <th>{t('info.best')}</th>
            <th>{t('info.average')}</th>
            <th>{t('info.worst')}</th>
            <th>{t('info.space')}</th>
          </tr>
        </thead>
        <tbody>
          <tr className="mono">
            <td>{l(complexity.best)}</td>
            <td>{l(complexity.average)}</td>
            <td>{l(complexity.worst)}</td>
            <td>{l(complexity.space)}</td>
          </tr>
        </tbody>
      </table>

      <p className="stability">
        {t('info.stable')}: <strong className={stable ? 'yes' : 'no'}>{stable ? t('info.yes') : t('info.no')}</strong>
      </p>

      <h3>{t('info.whenToUse')}</h3>
      <p className="description">{whenToUse}</p>

      <h3>{t('info.pseudocode')}</h3>
      <ol className="pseudocode mono">
        {pseudocode.map((line, index) => (
          <li key={index} className={index + 1 === activeLine ? 'active' : undefined}>
            {line}
          </li>
        ))}
      </ol>
    </section>
  );
}