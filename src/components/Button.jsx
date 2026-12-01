// This component renders a button with an icon, text, description, and a plus sign, styled according to the specified tone. It also handles click events through the provided handleClick function.
export default function Button({ handleClick, text, description, icon, tone }) {
  return (
    <button className={`vote-button ${tone}`} onClick={handleClick}>
      <span className="vote-icon" aria-hidden="true">{icon}</span>
      <span className="vote-copy"><strong>{text}</strong><span>{description}</span></span>
      <span className="vote-plus" aria-hidden="true">+</span>
    </button>
  );
}
