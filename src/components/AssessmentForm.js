import React, { useState, useEffect } from 'react';

function AssessmentForm({ questions, onSubmit, isLoading }) {
  const [answers, setAnswers] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);

  useEffect(() => {
    setAnswers(Array(questions.length).fill(null));
    setCurrentQuestion(0);
  }, [questions]);

  const handleAnswerSelect = (questionIndex, optionIndex) => {
    const newAnswers = [...answers];
    newAnswers[questionIndex] = optionIndex;
    setAnswers(newAnswers);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (answers.includes(null)) {
      alert('Please answer all questions before submitting.');
      return;
    }
    onSubmit(answers);
  };

  const goToNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const goToPrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  if (!questions || questions.length === 0) {
    return (
      <div className="card-empty">
        <div className="spinner-lg" aria-hidden="true" />
        <p className="muted">Loading questions...</p>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];
  const progressPercent = ((currentQuestion + 1) / questions.length) * 100;
  const answeredCount = answers.filter(a => a !== null).length;

  return (
    <section className="card assessment-form" aria-labelledby="assessment">
      <header className="assessment-header">
        <h2 className="card-title">Knowledge Assessment</h2>
        
        {/* Enhanced Progress Tracking */}
        <div className="progress-stats">
          <div className="progress-info">
            <span className="progress-text">
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <span className="progress-answered">
              Answered: {answeredCount}/{questions.length}
            </span>
          </div>
          
          <div className="progress">
            <div 
              className="progress-bar" 
              style={{ width: `${progressPercent}%` }} 
              aria-valuenow={progressPercent}
              aria-valuemin="0"
              aria-valuemax="100"
            >
              <span className="progress-text">{Math.round(progressPercent)}%</span>
            </div>
          </div>
        </div>
      </header>

      <form onSubmit={handleSubmit} className="form-vertical">
        <div className="card content-card">
          {/* Question Header with Difficulty Badge */}
          <div className="question-header">
            <h3 className="question-title">{currentQ.text}</h3>
            {currentQ.difficulty && (
              <div className={`difficulty-badge ${currentQ.difficulty}`}>
                {currentQ.difficulty.toUpperCase()}
              </div>
            )}
          </div>

          {/* Additional Question Metadata */}
          {(currentQ.skill_name || currentQ.topic_name) && (
            <div className="question-meta">
              {currentQ.skill_name && (
                <span className="meta-tag skill-tag">
                  Skill: {currentQ.skill_name}
                </span>
              )}
              {currentQ.topic_name && (
                <span className="meta-tag topic-tag">
                  Topic: {currentQ.topic_name}
                </span>
              )}
              {currentQ.category && (
                <span className="meta-tag category-tag">
                  {currentQ.category}
                </span>
              )}
            </div>
          )}

          <div className="options-list">
            {currentQ.options.map((option, optionIndex) => {
              const selected = answers[currentQuestion] === optionIndex;
              return (
                <label
                  key={optionIndex}
                  className={`option ${selected ? 'selected' : ''}`}
                >
                  <input
                    type="radio"
                    name={`question-${currentQ.id}`}
                    checked={selected}
                    onChange={() => handleAnswerSelect(currentQuestion, optionIndex)}
                    aria-describedby={`option-${optionIndex}-desc`}
                  />
                  <span className="option-letter">
                    {String.fromCharCode(65 + optionIndex)}
                  </span>
                  <span className="option-text">{option}</span>
                </label>
              );
            })}
          </div>
        </div>

        <div className="nav-buttons">
          <button
            type="button"
            onClick={goToPrevious}
            disabled={currentQuestion === 0}
            className={`btn btn-ghost ${currentQuestion === 0 ? 'disabled' : ''}`}
            aria-label="Previous question"
          >
            ← Previous
          </button>

          <div className="question-counter">
            <span className="current-question">{currentQuestion + 1}</span>
            <span className="total-questions">/{questions.length}</span>
          </div>

          {currentQuestion < questions.length - 1 ? (
            <button
              type="button"
              onClick={goToNext}
              disabled={answers[currentQuestion] === null}
              className={`btn btn-primary ${answers[currentQuestion] === null ? 'disabled' : ''}`}
              aria-label="Next question"
            >
              Next →
            </button>
          ) : (
            <button
              type="submit"
              disabled={answers.includes(null) || isLoading}
              className={`btn btn-success ${(answers.includes(null) || isLoading) ? 'disabled' : ''}`}
              aria-label="Submit assessment"
            >
              {isLoading ? (
                <>
                  <span className="spinner-small" aria-hidden="true" />
                  Submitting...
                </>
              ) : (
                `Submit Assessment (${answeredCount}/${questions.length})`
              )}
            </button>
          )}
        </div>
      </form>

      {/* Enhanced Pager with Answer Status */}
      <div className="pager-section">
        <h4 className="pager-title">Question Navigator</h4>
        <div className="pager">
          {questions.map((question, index) => {
            const isAnswered = answers[index] !== null;
            const isCurrent = index === currentQuestion;
            const hasDifficulty = question.difficulty;
            
            let stateClass = 'page-empty';
            if (isCurrent) stateClass = 'page-current';
            else if (isAnswered) stateClass = 'page-answered';
            
            return (
              <button
                key={index}
                className={`pager-item ${stateClass} ${hasDifficulty ? `has-difficulty ${question.difficulty}` : ''}`}
                onClick={() => setCurrentQuestion(index)}
                aria-label={`Go to question ${index + 1}${isAnswered ? ' - answered' : ''}${hasDifficulty ? ` - ${question.difficulty} difficulty` : ''}`}
              >
                {index + 1}
                {hasDifficulty && (
                  <span className={`pager-difficulty-dot ${question.difficulty}`} />
                )}
              </button>
            );
          })}
        </div>
        
        {/* Pager Legend */}
        <div className="pager-legend">
          <div className="legend-item">
            <span className="legend-dot current"></span>
            <span>Current</span>
          </div>
          <div className="legend-item">
            <span className="legend-dot answered"></span>
            <span>Answered</span>
          </div>
          <div className="legend-item">
            <span className="legend-dot empty"></span>
            <span>Unanswered</span>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="quick-stats">
        <div className="stat-item">
          <span className="stat-value">{answeredCount}</span>
          <span className="stat-label">Answered</span>
        </div>
        <div className="stat-item">
          <span className="stat-value">{questions.length - answeredCount}</span>
          <span className="stat-label">Remaining</span>
        </div>
        <div className="stat-item">
          <span className="stat-value">
            {Math.round((answeredCount / questions.length) * 100)}%
          </span>
          <span className="stat-label">Complete</span>
        </div>
      </div>
    </section>
  );
}

export default AssessmentForm;