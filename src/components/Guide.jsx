// Learning guide: how to use the lab, colors, key concepts, a live comparison
// of every algorithm on the current array, and experiments to try.
// Uses native <details> elements, so it needs no state and works with the keyboard.
export default function Guide({ guide, algorithms, results, currentAlgorithm, onSelectAlgorithm }) {
  const { categories, howToUse, colors, concepts, experiments } = guide;

  return (
    <section className="panel guide" aria-label="Guide">
      <h2>Guide</h2>

      <details open>
        <summary>How to use the lab</summary>
        <ol className="guide-list">
          {howToUse.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </details>

      <details>
        <summary>What the colors mean</summary>
        <ul className="color-list">
          {colors.map((color) => (
            <li key={color.state}>
              <span className={`swatch bar-${color.state}`} aria-hidden="true" />
              <strong>{color.label}:</strong> {color.meaning}
            </li>
          ))}
        </ul>
      </details>

      <details>
        <summary>Key concepts</summary>
        <dl className="concepts">
          {concepts.map((concept) => (
            <div key={concept.term}>
              <dt>{concept.term}</dt>
              <dd>{concept.definition}</dd>
            </div>
          ))}
        </dl>
      </details>

      <details open>
        <summary>All algorithms on this array</summary>
        <p className="description">
          Every algorithm sorted the current array behind the scenes. Click a name to watch it.
          Press Shuffle or change the size and the numbers update.
        </p>
        <div className="table-scroll">
          <table className="compare-table">
            <thead>
              <tr>
                <th>Algorithm</th>
                <th>Type</th>
                <th>Best</th>
                <th>Average</th>
                <th>Worst</th>
                <th>Space</th>
                <th>Stable</th>
                <th>Comparisons</th>
                <th>Swaps</th>
                <th>Writes</th>
                <th>Steps</th>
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
                    <td>{categories[info.category].label.split(' - ')[0]}</td>
                    <td className="mono">{info.complexity.best}</td>
                    <td className="mono">{info.complexity.average}</td>
                    <td className="mono">{info.complexity.worst}</td>
                    <td className="mono">{info.complexity.space}</td>
                    <td>{info.stable ? 'Yes' : 'No'}</td>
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
              <strong>{category.label}:</strong> {category.description}
            </li>
          ))}
        </ul>
      </details>

      <details>
        <summary>Experiments to try</summary>
        <ol className="guide-list">
          {experiments.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </details>
    </section>
  );
}