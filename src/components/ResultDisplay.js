import React from 'react';

function ResultDisplay({ result, customLevels = [], goal = '', onReset, onNavigateToSkills }) {
  if (!result) return null;

  const getScoreClass = (score) => {
    if (score >= 85) return 'score-high';
    if (score >= 70) return 'score-good';
    if (score >= 50) return 'score-warn';
    return 'score-low';
  };

  const getLevelDescription = (level, score) => {
    if (!level) return `Professional level in ${goal}`;
    const lv = level.toLowerCase();
    if (lv.includes('junior') || lv.includes('entry')) {
      return 'Entry-level position with foundational knowledge. Ready to start learning and growing in this field.';
    } else if (lv.includes('mid') || lv.includes('associate')) {
      return 'Intermediate level with practical experience. Solid understanding of core concepts with room for specialization.';
    } else if (lv.includes('senior') || lv.includes('advanced')) {
      return 'Advanced expertise with deep knowledge. Capable of handling complex challenges and mentoring others.';
    } else if (lv.includes('lead') || lv.includes('principal') || lv.includes('expert')) {
      return 'Expert level with leadership capabilities. Ready to drive strategy and guide technical decisions.';
    }
    return `Professional level in ${goal} with specialized expertise.`;
  };

  const getCurrentLevelIndex = () => {
    return customLevels.findIndex(level => level === result.assigned_level);
  };

  const getRecommendations = (score) => {
    const recommendations = [];

    if (score < 50) {
      recommendations.push("Focus on building foundational knowledge through online courses or bootcamps");
      recommendations.push("Practice with hands-on projects to solidify basic concepts");
      recommendations.push("Join relevant online communities for support and networking");
    } else if (score < 70) {
      recommendations.push("Deepen your expertise in areas where you scored lower");
      recommendations.push("Work on real-world projects to gain practical experience");
      recommendations.push("Consider pursuing relevant certifications");
    } else if (score < 85) {
      recommendations.push("Specialize in advanced topics within your field");
      recommendations.push("Contribute to open-source projects or lead team initiatives");
      recommendations.push("Mentor junior professionals to reinforce your knowledge");
    } else {
      recommendations.push("Share your expertise through teaching, writing, or speaking");
      recommendations.push("Stay current with emerging trends and technologies");
      recommendations.push("Consider leadership roles or consulting opportunities");
    }

    return recommendations;
  };

  const curIndex = getCurrentLevelIndex();
  const scoreClass = getScoreClass(result.score);

  return (
    <section className="card result-display" aria-labelledby="results">
      <header className="result-header">
        <h2 className="card-title">Your {goal} Assessment Results</h2>
        <p className="muted">AI-generated custom level assessment completed</p>
      </header>

      <div className="result-grid">
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-body">
            <div className={`score-big ${scoreClass}`}>{result.score}<span className="score-small">/100</span></div>
            <div className="progress">
              <div className={`progress-bar ${scoreClass}`} style={{ width: `${result.score}%` }}>
                <span className="progress-text">{result.correct_answers ?? Math.round(result.score / 10)}/{result.total_questions ?? 10}</span>
              </div>
            </div>
            <p className="muted">Questions answered correctly</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🎯</div>
          <div className="stat-body">
            <div className="level-title">{result.assigned_level}</div>
            <p className="muted small">{getLevelDescription(result.assigned_level, result.score)}</p>
          </div>
        </div>
      </div>

      <div className="card content-card">
        <h3 className="section-title">Detailed Analysis</h3>
        <p className="muted">{result.feedback}</p>
      </div>

      <div className="card path-card">
        <h3 className="section-title">AI-Generated Career Path for {goal}</h3>
        <div className="levels-list">
          {customLevels.map((level, index) => {
            const isCurrent = index === curIndex;
            const isCompleted = index < curIndex;
            return (
              <div key={index} className={`level-item ${isCurrent ? 'current' : isCompleted ? 'completed' : ''}`}>
                <div className="level-badge">{isCompleted ? '✓' : index + 1}</div>
                <div className="level-body">
                  <div className="level-name">{level}</div>
                  {isCurrent && <div className="level-chip">Current Level</div>}
                </div>
                <div className="level-meta">{isCompleted ? 'Achieved' : index > curIndex ? 'Future Goal' : 'Current'}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="card content-card">
        <h3 className="section-title">Personalized Recommendations</h3>
        <ul className="recommendations">
          {getRecommendations(result.score).map((rec, i) => (
            <li key={i}>
              <span className="rec-index">{i + 1}</span>
              <span className="rec-text">{rec}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="card content-card">
        <h3 className="section-title">What's Next?</h3>
        <div className="grid-two">
          <div>
            <h4 className="muted">Immediate Actions</h4>
            <ul className="muted">
              <li>Review areas marked for improvement</li>
              <li>Set specific learning goals for next 30 days</li>
              <li>Identify resources for skill development</li>
            </ul>
          </div>
          <div>
            <h4 className="muted">Long-term Planning</h4>
            <ul className="muted">
              <li>Plan progression to next career level</li>
              <li>Build portfolio showcasing your skills</li>
              <li>Network with professionals in your field</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="actions">
        <button onClick={onReset} className="btn btn-ghost">Take Another Assessment</button>
        <button onClick={() => window.print()} className="btn btn-primary">Save Results (Print)</button>
        <button onClick={onNavigateToSkills} className="btn btn-primary">Select Skills</button>
      </div>

      <p className="muted note">Results are based on AI-generated assessment tailored to your specific career goal</p>
    </section>
  );
}

export default ResultDisplay;