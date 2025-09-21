// // frontend/src/components/AssessmentForm.js
// import React, { useState } from 'react';

// function AssessmentForm({ questions, onSubmit }) {
//   const [answers, setAnswers] = useState(Array(questions.length).fill(-1)); // -1 for unselected

//   const handleChange = (qIndex, optionIndex) => {
//     const newAnswers = [...answers];
//     newAnswers[qIndex] = optionIndex;
//     setAnswers(newAnswers);
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (answers.includes(-1)) return alert('Please answer all questions');
//     onSubmit(answers);
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       {questions.map((q, qIndex) => (
//         <div key={q.id}>
//           <p>{q.text}</p>
//           {q.options.map((option, oIndex) => (
//             <label key={oIndex}>
//               <input 
//                 type="radio" 
//                 name={`question-${q.id}`} 
//                 checked={answers[qIndex] === oIndex}
//                 onChange={() => handleChange(qIndex, oIndex)}
//               />
//               {option}
//             </label>
//           ))}
//         </div>
//       ))}
//       <button type="submit">Submit Answers</button>
//     </form>
//   );
// }

// export default AssessmentForm;




// import React, { useState } from 'react';

// function AssessmentForm({ questions, onSubmit, isLoading }) {
//   const [answers, setAnswers] = useState(Array(questions.length).fill(null));
//   const [currentQuestion, setCurrentQuestion] = useState(0);

//   const handleAnswerSelect = (questionIndex, optionIndex) => {
//     const newAnswers = [...answers];
//     newAnswers[questionIndex] = optionIndex;
//     setAnswers(newAnswers);
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (answers.includes(null)) {
//       alert('Please answer all questions before submitting.');
//       return;
//     }
//     onSubmit(answers);
//   };

//   const goToNext = () => {
//     if (currentQuestion < questions.length - 1) {
//       setCurrentQuestion(currentQuestion + 1);
//     }
//   };

//   const goToPrevious = () => {
//     if (currentQuestion > 0) {
//       setCurrentQuestion(currentQuestion - 1);
//     }
//   };

//   if (questions.length === 0) {
//     return (
//       <div className="text-center py-8">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
//         <p className="text-gray-600">Loading questions...</p>
//       </div>
//     );
//   }

//   const currentQ = questions[currentQuestion];

//   return (
//     <div className="space-y-6">
//       <div className="text-center">
//         <h2 className="text-2xl font-semibold text-gray-700 mb-2">
//           Knowledge Assessment
//         </h2>
//         <p className="text-gray-600">
//           Question {currentQuestion + 1} of {questions.length}
//         </p>
//         <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
//           <div 
//             className="bg-blue-600 h-2 rounded-full transition-all duration-300"
//             style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
//           ></div>
//         </div>
//       </div>

//       <form onSubmit={handleSubmit} className="space-y-6">
//         <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
//           <h3 className="text-lg font-medium text-gray-800 mb-4">
//             {currentQ.text}
//           </h3>
          
//           <div className="space-y-3">
//             {currentQ.options.map((option, optionIndex) => (
//               <label 
//                 key={optionIndex}
//                 className={`flex items-center p-4 border rounded-lg cursor-pointer transition-colors ${
//                   answers[currentQuestion] === optionIndex
//                     ? 'border-blue-500 bg-blue-50'
//                     : 'border-gray-300 hover:border-gray-400'
//                 }`}
//               >
//                 <input 
//                   type="radio" 
//                   name={`question-${currentQ.id}`}
//                   checked={answers[currentQuestion] === optionIndex}
//                   onChange={() => handleAnswerSelect(currentQuestion, optionIndex)}
//                   className="mr-3 text-blue-600 focus:ring-blue-500"
//                 />
//                 <span className="text-gray-700">{option}</span>
//               </label>
//             ))}
//           </div>
//         </div>

//         <div className="flex justify-between items-center">
//           <button
//             type="button"
//             onClick={goToPrevious}
//             disabled={currentQuestion === 0}
//             className="px-4 py-2 text-gray-600 disabled:text-gray-400 disabled:cursor-not-allowed"
//           >
//             ← Previous
//           </button>

//           {currentQuestion < questions.length - 1 ? (
//             <button
//               type="button"
//               onClick={goToNext}
//               disabled={answers[currentQuestion] === null}
//               className="px-6 py-2 bg-blue-600 text-white rounded-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
//             >
//               Next →
//             </button>
//           ) : (
//             <button
//               type="submit"
//               disabled={answers.includes(null) || isLoading}
//               className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
//             >
//               {isLoading ? "Submitting..." : "Submit Assessment"}
//             </button>
//           )}
//         </div>
//       </form>

//       <div className="grid grid-cols-5 gap-2">
//         {questions.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => setCurrentQuestion(index)}
//             className={`p-2 rounded text-sm ${
//               index === currentQuestion
//                 ? 'bg-blue-600 text-white'
//                 : answers[index] !== null
//                 ? 'bg-green-100 text-green-800'
//                 : 'bg-gray-100 text-gray-600'
//             }`}
//           >
//             {index + 1}
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default AssessmentForm;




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

  return (
    <section className="card assessment-form" aria-labelledby="assessment">
      <header className="assessment-header">
        <h2 className="card-title">Knowledge Assessment</h2>
        <p className="muted">Question {currentQuestion + 1} of {questions.length}</p>

        <div className="progress">
          <div className="progress-bar" style={{ width: `${progressPercent}%` }} aria-valuenow={progressPercent} />
        </div>
      </header>

      <form onSubmit={handleSubmit} className="form-vertical">
        <div className="card content-card">
          <h3 className="question-title">{currentQ.text}</h3>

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
                  />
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
          >
            ← Previous
          </button>

          {currentQuestion < questions.length - 1 ? (
            <button
              type="button"
              onClick={goToNext}
              disabled={answers[currentQuestion] === null}
              className={`btn btn-primary ${answers[currentQuestion] === null ? 'disabled' : ''}`}
            >
              Next →
            </button>
          ) : (
            <button
              type="submit"
              disabled={answers.includes(null) || isLoading}
              className={`btn btn-success ${(answers.includes(null) || isLoading) ? 'disabled' : ''}`}
            >
              {isLoading ? 'Submitting...' : 'Submit Assessment'}
            </button>
          )}
        </div>
      </form>

      <div className="pager">
        {questions.map((_, index) => {
          const stateClass = index === currentQuestion ? 'page-current' : (answers[index] !== null ? 'page-answered' : 'page-empty');
          return (
            <button
              key={index}
              className={`pager-item ${stateClass}`}
              onClick={() => setCurrentQuestion(index)}
              aria-label={`Go to question ${index + 1}`}
            >
              {index + 1}
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default AssessmentForm;
