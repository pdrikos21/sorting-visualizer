import { useI18n } from '../i18n/I18nContext.js';

// Learning guide: how to use the lab, colors, key concepts, a live comparison
// of every algorithm on the current array, and experiments to try.
// Uses native <details> elements, so it needs no state and works with the keyboard.
export default function Guide({ guide, algorithms, results, currentAlgorithm, onSelectAlgorithm }) {
  const { t, l } = useI18n();
  const { categories, colors, concepts } = guide;
  const howToUse = l(guide.howToUse);
  const experiments = l(guide.experiments);

  return (
    <section className="panel guide" aria-label={t('guide.title')}>
      <h2>{t('guide.title')}</h2>

      <details open>
        <summary>{t('guide.howToUse')}</summary>
        <ol className="guide-list">
          {howToUse.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </details>

      <details>
        <summary>{t('guide.colors')}</summary>
        <ul className="color-list">
          {colors.map((color) => (
            <li key={color.state}>
              <span className={`swatch bar-${color.state}`} aria-hidden="true" />
              <strong>{l(color.label)}:</strong> {l(color.meaning)}
            </li>
          ))}
        </ul>
      </details>

      <details>
        <summary>{t('guide.concepts')}</summary>
        <dl className="concepts">
          {concepts.map((concept) => (
            <div key={concept.term.en}>
              <dt>{l(concept.term)}</dt>
              <dd>{l(concept.definition)}</dd>
            </div>
          ))}
        </dl>
      </details>

      <details open>
        <summary>{t('guide.compareAll')}</summary>
        <p className="description">{t('guide.compareText')}</p>
        <div className="table-scroll">
          <table className="compare-table">
            <thead>
              <tr>
                <th>{t('guide.colAlgorithm')}</th>
                <th>{t('guide.colType')}</th>
                <th>{t('info.best')}</th>
                <th>{t('info.average')}</th>
                <th>{t('info.worst')}</th>
                <th>{t('info.space')}</th>
                <th>{t('info.stable')}</th>
                <th>{t('stats.comparisons')}</th>
                <th>{t('stats.swaps')}</th>
                <th>{t('stats.writes')}</th>
                <th>{t('guide.colSteps')}</th>
              </tr>
            </thead>
            <tbody>
              {results.map((row) => {
                const info = algorithms[row.id];
                return (
                  <tr key={row.id} className={row.id === currentAlgorithm ? 'current' : undefined}>
                    <td>
                      <button
                        type="button"
                        className="link-btn"
                        onClick={() => {
                          onSelectAlgorithm(row.id);
                          // Jump back to the bars so the user can watch it right away.
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                      >
                        {info.name}
                      </button>
                    </td>
                    <td>{l(categories[info.category].label).split(' - ')[0]}</td>
                    <td className="mono">{l(info.complexity.best)}</td>
                    <td className="mono">{l(info.complexity.average)}</td>
                    <td className="mono">{l(info.complexity.worst)}</td>
                    <td className="mono">{l(info.complexity.space)}</td>
                    <td>{info.stable ? t('info.yes') : t('info.no')}</td>
                    <td className="mono num">{row.comparisons}</td>
                    <td className="mono num">{row.swaps}</td>
                    <td className="mono num">{row.writes}</td>
                    <td className="mono num">{row.steps}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <ul className="category-notes">
          {Object.entries(categories).map(([id, category]) => (
            <li key={id}>
              <strong>{l(category.label)}:</strong> {l(category.description)}
            </li>
          ))}
        </ul>
      </details>

      <details>
        <summary>{t('guide.experiments')}</summary>
        <ol className="guide-list">
          {experiments.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </details>
    </section>
  );
}