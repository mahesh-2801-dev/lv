import React, { useState, useEffect } from 'react';

function GoalForm({ onSubmit, isLoading }) {
  const [goal, setGoal] = useState('');
  const [supportedCareers, setSupportedCareers] = useState([]);
  const [showCustomHint, setShowCustomHint] = useState(false);

  // Enhanced suggestions with more career paths
  const defaultSuggestions = [
    'Data Scientist',
    'Data Analyst',
    'Machine Learning Engineer',
    'Software Developer',
    'Web Developer',
    'UX Designer',
    'Product Manager',
    'DevOps Engineer',
    'Business Analyst',
    'Cybersecurity Analyst',
    'Cloud Architect',
    'Digital Marketing Specialist'
  ];

  useEffect(() => {
    // Fetch supported careers from backend
    const fetchSupportedCareers = async () => {
      try {
        const response = await fetch('http://localhost:8000/supported-careers');
        const data = await response.json();
        setSupportedCareers(data.predefined_frameworks || defaultSuggestions);
      } catch (error) {
        console.log('Using default suggestions');
        setSupportedCareers(defaultSuggestions);
      }
    };

    fetchSupportedCareers();
  }, [defaultSuggestions]); // Added defaultSuggestions to dependency array

  const handleSubmit = (e) => {
    e.preventDefault();
    if (goal.trim()) {
      onSubmit(goal.trim());
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setGoal(value);

    // Show custom hint if goal doesn't match predefined ones
    const isCustom = !supportedCareers.some(career =>
      career.toLowerCase().includes(value.toLowerCase()) ||
      value.toLowerCase().includes(career.toLowerCase())
    );
    setShowCustomHint(value.length > 3 && isCustom);
  };

  const selectSuggestion = (suggestion) => {
    setGoal(suggestion);
    setShowCustomHint(false);
  };

  return (
    <section className="card goal-form">
      <header className="card-header">
        <h2 className="card-title">Step 1: Define Your Learning Goal</h2>
        <p className="card-subtitle">
          Enter your target career path or role. Our AI will generate custom assessment levels
          and questions tailored specifically to your goal.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="form-grid" aria-labelledby="goal-form">
        <div>
          <label htmlFor="goal-input" className="form-label">Career Goal or Target Role:</label>
          <input
            id="goal-input"
            type="text"
            value={goal}
            onChange={handleInputChange}
            list="goal-suggestions"
            placeholder="e.g., Data Scientist, Full Stack Developer, Product Designer..."
            className="input"
            required
            aria-required="true"
          />
          <datalist id="goal-suggestions">
            {supportedCareers.map((sug) => (
              <option key={sug} value={sug} />
            ))}
          </datalist>

          {showCustomHint && (
            <div className="hint hint-success" role="status">
              <strong>Custom Goal Detected!</strong> Our AI will generate personalized assessment levels and questions for "{goal}".
            </div>
          )}
        </div>

        <button
          type="submit"
          className={`btn btn-primary ${isLoading ? 'btn-loading' : ''}`}
          disabled={isLoading || !goal.trim()}
        >
          {isLoading ? (
            <>
              <span className="spinner" aria-hidden="true" />
              Generating Custom Assessment...
            </>
          ) : (
            "Generate My Assessment"
          )}
        </button>
      </form>

      <div className="card-quiet">
        <h3 className="muted-title">Popular Career Paths</h3>
        <div className="suggestions-grid">
          {supportedCareers.slice(0, 12).map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => selectSuggestion(suggestion)}
              className="chip"
            >
              {suggestion}
            </button>
          ))}
        </div>
        <p className="muted-help">💡 Don't see your goal? Just type it in - our AI supports any career path!</p>
      </div>

      <div className="info-block">
        <h4 className="info-title">How it works</h4>
        <ol className="info-list">
          <li><strong>1.</strong> AI generates 4 custom career levels for your goal</li>
          <li><strong>2.</strong> Creates 8-12 assessment questions covering key skills</li>
          <li><strong>3.</strong> Maps your score to the appropriate custom level</li>
          <li><strong>4.</strong> Provides targeted feedback and improvement areas</li>
        </ol>
      </div>
    </section>
  );
}

export default GoalForm;