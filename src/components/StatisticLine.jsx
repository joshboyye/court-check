
// StatisticLine.jsx
export default function StatisticLine({ label, value, percentage, tone }) {
  return (
    <div className="statistic-line">
      <div className="statistic-label"><span><i className={`legend-dot ${tone}`} />{label}</span><span><strong>{value}</strong><span className="percentage">{percentage.toFixed(1)}%</span></span></div>
      <div className="bar-track" role="progressbar" aria-label={`${label} share`} aria-valuenow={Number(percentage.toFixed(1))} aria-valuemin={0} aria-valuemax={100}>
        <div className={`bar-fill ${tone}`} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}
