function SectionWrapper({ children }) {
  return (
    <div className="team-section">
      <h2>Meet the Team</h2>
      <div className="cards-container">
        {children}
      </div>
    </div>
  );
}

export default SectionWrapper;