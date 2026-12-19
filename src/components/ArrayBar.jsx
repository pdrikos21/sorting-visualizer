// One bar: height proportional to the value, color from its state.
// "dimmed" fades bars that are outside the range the algorithm works on.
export default function ArrayBar({ value, maxValue, state, showLabel, dimmed }) {
  const height = `${(value / maxValue) * 100}%`;
  const className = `bar bar-${state}${dimmed ? ' bar-outside' : ''}`;

  return (
    <div className="bar-slot" title={`${value} (${state})`}>
      <div className={className} style={{ height }}>
        {showLabel && <span className="bar-label">{value}</span>}
      </div>
    </div>
  );
}