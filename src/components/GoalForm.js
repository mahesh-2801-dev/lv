// // frontend/src/components/GoalForm.js
// import React, { useState } from 'react';

// function GoalForm({ onSubmit }) {
//   const [goal, setGoal] = useState('');
//   const suggestions = ['Data Scientist', 'Salesforce', 'Machine Learning Engineer', 'Data Analyst']; // Dropdown suggestions

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (goal) onSubmit(goal);
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <label>Enter your learning goal:</label>
//       <input 
//         type="text" 
//         value={goal} 
//         onChange={(e) => setGoal(e.target.value)} 
//         list="goal-suggestions"
//         placeholder="e.g., Data Scientist"
//       />
//       <datalist id="goal-suggestions">
//         {suggestions.map((sug) => <option key={sug} value={sug} />)}
//       </datalist>
//       <button type="submit">Submit</button>
//     </form>
//   );
// }

// export default GoalForm;



// import React, { useState } from 'react';

// function GoalForm({ onSubmit, isLoading }) {
//   const [goal, setGoal] = useState('');
//   const suggestions = [
//     'Data Scientist', 
//     'Data Analyst', 
//     'Machine Learning Engineer',
//     'Software Developer',
//     'Web Developer',
//     'UX Designer',
//     'Product Manager'
//   ];

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (goal.trim()) {
//       onSubmit(goal.trim());
//     }
//   };

//   return (
//     <div className="space-y-6">
//       <div className="text-center">
//         <h2 className="text-2xl font-semibold text-gray-700 mb-4">
//           Step 1: Enter Your Learning Goal
//         </h2>
//         <p className="text-gray-600 mb-6">
//           What career path or role are you targeting? We'll assess your current knowledge level.
//         </p>
//       </div>

//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             Career Goal:
//           </label>
//           <input 
//             type="text" 
//             value={goal} 
//             onChange={(e) => setGoal(e.target.value)}
//             list="goal-suggestions"
//             placeholder="e.g., Data Scientist"
//             className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//             required
//           />
//           <datalist id="goal-suggestions">
//             {suggestions.map((sug) => (
//               <option key={sug} value={sug} />
//             ))}
//           </datalist>
//         </div>

//         <button 
//           type="submit" 
//           disabled={isLoading || !goal.trim()}
//           className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200"
//         >
//           {isLoading ? "Processing..." : "Start Assessment"}
//         </button>
//       </form>

//       <div className="bg-blue-50 p-4 rounded-lg">
//         <h3 className="font-semibold text-blue-800 mb-2">Examples:</h3>
//         <div className="flex flex-wrap gap-2">
//           {suggestions.map((suggestion) => (
//             <span 
//               key={suggestion}
//               onClick={() => setGoal(suggestion)}
//               className="bg-white text-blue-600 px-3 py-1 rounded-full text-sm cursor-pointer hover:bg-blue-100 border border-blue-200"
//             >
//               {suggestion}
//             </span>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default GoalForm;





// import React, { useState, useEffect } from 'react';

// function GoalForm({ onSubmit, isLoading }) {
//   const [goal, setGoal] = useState('');
//   const [supportedCareers, setSupportedCareers] = useState([]);
//   const [showCustomHint, setShowCustomHint] = useState(false);

//   // Enhanced suggestions with more career paths
//   const defaultSuggestions = [
//     'Data Scientist', 
//     'Data Analyst', 
//     'Machine Learning Engineer',
//     'Software Developer',
//     'Web Developer',
//     'UX Designer',
//     'Product Manager',
//     'DevOps Engineer',
//     'Business Analyst',
//     'Cybersecurity Analyst',
//     'Cloud Architect',
//     'Digital Marketing Specialist'
//   ];

//   useEffect(() => {
//     // Fetch supported careers from backend
//     const fetchSupportedCareers = async () => {
//       try {
//         const response = await fetch('http://localhost:8000/supported-careers');
//         const data = await response.json();
//         setSupportedCareers(data.predefined_frameworks || defaultSuggestions);
//       } catch (error) {
//         console.log('Using default suggestions');
//         setSupportedCareers(defaultSuggestions);
//       }
//     };

//     fetchSupportedCareers();
//   }, []);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (goal.trim()) {
//       onSubmit(goal.trim());
//     }
//   };

//   const handleInputChange = (e) => {
//     const value = e.target.value;
//     setGoal(value);
    
//     // Show custom hint if goal doesn't match predefined ones
//     const isCustom = !supportedCareers.some(career => 
//       career.toLowerCase().includes(value.toLowerCase()) || 
//       value.toLowerCase().includes(career.toLowerCase())
//     );
//     setShowCustomHint(value.length > 3 && isCustom);
//   };

//   const selectSuggestion = (suggestion) => {
//     setGoal(suggestion);
//     setShowCustomHint(false);
//   };

//   return (
//     <div className="space-y-6">
//       <div className="text-center">
//         <h2 className="text-2xl font-semibold text-gray-700 mb-4">
//           Step 1: Define Your Learning Goal
//         </h2>
//         <p className="text-gray-600 mb-6">
//           Enter your target career path or role. Our AI will generate custom assessment levels 
//           and questions tailored specifically to your goal.
//         </p>
//       </div>

//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             Career Goal or Target Role:
//           </label>
//           <input 
//             type="text" 
//             value={goal} 
//             onChange={handleInputChange}
//             list="goal-suggestions"
//             placeholder="e.g., Data Scientist, Full Stack Developer, Product Designer..."
//             className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//             required
//           />
//           <datalist id="goal-suggestions">
//             {supportedCareers.map((sug) => (
//               <option key={sug} value={sug} />
//             ))}
//           </datalist>
          
//           {showCustomHint && (
//             <div className="mt-2 p-3 bg-green-50 border border-green-200 rounded-lg">
//               <p className="text-sm text-green-700">
//                 <span className="font-medium">Custom Goal Detected!</span> Our AI will generate 
//                 personalized assessment levels and questions for "{goal}".
//               </p>
//             </div>
//           )}
//         </div>

//         <button 
//           type="submit" 
//           disabled={isLoading || !goal.trim()}
//           className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200"
//         >
//           {isLoading ? (
//             <div className="flex items-center justify-center">
//               <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
//               Generating Custom Assessment...
//             </div>
//           ) : (
//             "Generate My Assessment"
//           )}
//         </button>
//       </form>

//       <div className="bg-blue-50 p-4 rounded-lg">
//         <h3 className="font-semibold text-blue-800 mb-3">Popular Career Paths:</h3>
//         <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
//           {supportedCareers.slice(0, 12).map((suggestion) => (
//             <button
//               key={suggestion}
//               type="button"
//               onClick={() => selectSuggestion(suggestion)}
//               className="bg-white text-blue-600 px-3 py-2 rounded-lg text-sm cursor-pointer hover:bg-blue-100 border border-blue-200 transition-colors duration-200 text-left"
//             >
//               {suggestion}
//             </button>
//           ))}
//         </div>
//         <p className="text-xs text-blue-600 mt-3">
//           💡 Don't see your goal? Just type it in - our AI supports any career path!
//         </p>
//       </div>

//       <div className="bg-gray-50 p-4 rounded-lg">
//         <h4 className="font-medium text-gray-800 mb-2">How it works:</h4>
//         <ol className="text-sm text-gray-600 space-y-1">
//           <li><span className="font-medium">1.</span> AI generates 4 custom career levels for your goal</li>
//           <li><span className="font-medium">2.</span> Creates 8-12 assessment questions covering key skills</li>
//           <li><span className="font-medium">3.</span> Maps your score to the appropriate custom level</li>
//           <li><span className="font-medium">4.</span> Provides targeted feedback and improvement areas</li>
//         </ol>
//       </div>
//     </div>
//   );
// }

// export default GoalForm;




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
  }, []);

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