// Key idea, step-by-step explanation, complexity, stability, use cases and
// pseudocode of the selected algorithm. The pseudocode line of the current frame is highlighted.
export default function AlgorithmInfo({ metadata, activeLine }) {
  const { name, idea, description, steps, whenToUse, complexity, stable, pseudocode } = metadata;

  return (
    <section className="panel info" aria-label="Algorithm information">
      <h2>{name}</h2>
      <p className="idea">{idea}</p>
      <p className="description">{description}</p>

      <h3>How it works</h3>
      <ol className="steps">
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>

      <h3>Complexity</h3>
      <table className="complexity">
        <thead>
          <tr>
            <th>Best</th>
            <th>Average</th>
            <th>Worst</th>
            <th>Space</th>
          </tr>
        </thead>
        <tbody>
          <tr className="mono">
            <td>{complexity.best}</td>
            <td>{complexity.average}</td>
            <td>{complexity.worst}</td>
            <td>{complexity.space}</td>
          </tr>
        </tbody>
      </table>

      <p className="stability">
        Stable: <strong className={stable ? 'yes' : 'no'}>{stable ? 'Yes' : 'No'}</strong>
      </p>

      <h3>When to use it</h3>
      <p className="description">{whenToUse}</p>

      <h3>Pseudocode</h3>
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