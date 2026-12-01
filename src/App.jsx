import { useState } from 'react';
import Button from './components/Button.jsx';
import Statistics from './components/Statistics.jsx';
import CourtIllustration from './components/CourtIllustration.jsx';

export default function App() {
  // App owns all three counts and passes their values down as props.
  const [love, setLove] = useState(0);
  const [okay, setOkay] = useState(0);
  const [improve, setImprove] = useState(0);

  // Functional updates use the latest count, even with rapid clicks.
  function incrementLove() { setLove(count => count + 1); }
  function incrementOkay() { setOkay(count => count + 1); }
  function incrementImprove() { setImprove(count => count + 1); }
  function resetFeedback() { setLove(0); setOkay(0); setImprove(0); }

  const total = love + okay + improve;

  return <div className="app-shell">
    <header className="site-header"><a className="brand" href="./" aria-label="Court Check home"><span className="brand-ball" aria-hidden="true">◉</span>Court Check<span className="brand-period">.</span></a><span className="header-note">A little feedback. A better game.</span><span className="project-tag">JOSHUA’S TENNIS JOURNAL</span></header>
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy"><span className="eyebrow"><span />THE POST-MATCH CHECK-IN</span><h1 id="hero-title">Good court.<br />Great company.<br /><em>Your call.</em></h1><p>From a quick hit to a five-set battle.<br />How was your time on court?</p><span className="hero-tag">FOR THE LOVE OF THE GAME</span></div>
        <div className="hero-art"><span className="court-coordinate">QUEENS, NYC / ON COURT</span><CourtIllustration /><span className="art-caption">One court. All kinds of opinions.</span></div>
      </section>
      <div className="dashboard">
        <section className="feedback-panel" aria-labelledby="feedback-title"><div className="section-heading"><span className="eyebrow dark">YOUR EXPERIENCE</span><span className="small-label">Tap to vote</span></div><h2 id="feedback-title">How did it play?</h2><p className="section-description">Give the court your honest reaction.</p><div className="vote-list"><Button handleClick={incrementLove} text="Love it" description="Would play here again. And again." icon="☺" tone="positive" /><Button handleClick={incrementOkay} text="It’s okay" description="A solid hit. Nothing extraordinary." icon="○" tone="neutral" /><Button handleClick={incrementImprove} text="Needs work" description="There’s room for a better game." icon="≈" tone="negative" /></div><p className="session-note"><span aria-hidden="true">ⓘ</span> Each click adds one response. This session only.</p></section>
        <section className="statistics-panel" aria-labelledby="statistics-title"><div className="section-heading"><span className="eyebrow dark">THE LIVE SCOREBOARD</span><span className="live-badge"><span />LIVE</span></div><div className="stats-title-row"><h2 id="statistics-title">Court of opinion</h2><button className="reset-button" onClick={resetFeedback} disabled={total === 0}>Reset votes</button></div><div aria-live="polite" aria-atomic="true"><Statistics love={love} okay={okay} improve={improve} /></div></section>
      </div>
      <aside className="bottom-note"><span className="note-ball" aria-hidden="true">✳</span><p><strong>Better courts start with a conversation.</strong><span>A small project about tennis, community, and listening.</span></p><span className="built-by">Designed & built by Joshua Wang</span></aside>
    </main>
    <footer><span>COURT CHECK © {new Date().getFullYear()}</span><span>Made with React. Played with heart.</span></footer>
  </div>;
}
