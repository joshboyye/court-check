import StatisticLine from './StatisticLine.jsx';

export default function Statistics({ love, okay, improve }) {
  const total = love + okay + improve;

  // If there are no votes yet, show an empty state message.
  if (total === 0) {
    return <div className="empty-state"><span className="empty-icon" aria-hidden="true">◷</span><h3>No data collected yet</h3><p>A great rally starts with one shot.<br />Choose a reaction to get things going.</p><span className="empty-caption">Your first vote starts the story.</span></div>;
  }
  // Calculate the average rating and determine the highest category.
  const average = (love * 3 + okay * 2 + improve) / total;
  const categories = [
    { label: 'Love it', value: love, tone: 'positive' },
    { label: 'It’s okay', value: okay, tone: 'neutral' },
    { label: 'Needs work', value: improve, tone: 'negative' },
  ];
  const highest = Math.max(love, okay, improve);
  const leaders = categories.filter(category => category.value === highest);
  // Render the statistics content, including total responses, love-it rate, breakdown of categories, average rating, and a court verdict.
  return <div className="statistics-content">
    <div className="summary-grid">
      <div><span className="metric-label">TOTAL RESPONSES</span><strong className="metric-number">{total}</strong><span className="metric-note">Every opinion counts</span></div>
      <div><span className="metric-label">LOVE-IT RATE</span><strong className="metric-number">{Math.round(love / total * 100)}<small>%</small></strong><span className="metric-note">Players who loved it</span></div>
    </div>
    <div className="breakdown"><h3>The breakdown</h3>{categories.map(category => <StatisticLine key={category.label} {...category} percentage={category.value / total * 100} />)}</div>
    <div className="rating-strip"><div><span className="metric-label">AVERAGE RATING</span><p><strong>{average.toFixed(2)}</strong><span> / 3</span></p></div><span className="rating-key">Love it = 3 · Okay = 2 · Needs work = 1</span></div>
    <p className="court-verdict"><span aria-hidden="true">✦</span> {leaders.length > 1 ? 'A close match — the top reactions are tied.' : `The court has spoken: “${leaders[0].label}.”`}</p>
  </div>;
}
