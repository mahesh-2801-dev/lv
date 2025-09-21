// // frontend/src/components/ResultDisplay.js
// import React from 'react';

// function ResultDisplay({ result, customLevels }) {
//   return (
//     <div>
//       <h2>Your Assessment Result</h2>
//       <p>Score: {result.score}/100</p>
//       <p>Assigned Level: {result.assigned_level}</p>
//       <p>Feedback: {result.feedback}</p>
//       <h3>Custom Levels for Your Goal:</h3>
//       <ul>
//         {customLevels.map((level, index) => <li key={index}>{level}</li>)}
//       </ul>
//     </div>
//   );
// }

// export default ResultDisplay;




// import React from 'react';

// function ResultDisplay({ result, customLevels, goal, onReset }) {
//   if (!result) return null;

//   const getScoreColor = (score) => {
//     if (score >= 80) return 'text-green-600';
//     if (score >= 60) return 'text-yellow-600';
//     if (score >= 40) return 'text-orange-600';
//     return 'text-red-600';
//   };

//   const getLevelDescription = (level) => {
//     const levelMap = {
//       'Junior': 'Beginner level with basic understanding',
//       'Mid-Level': 'Intermediate knowledge with practical experience',
//       'Senior': 'Advanced expertise with deep knowledge',
//       'Lead': 'Expert level with leadership capabilities'
//     };
    
//     for (const [key, value] of Object.entries(levelMap)) {
//       if (level.includes(key)) return value;
//     }
//     return 'Custom career level';
//   };

//   return (
//     <div className="space-y-8">
//       <div className="text-center">
//         <h2 className="text-2xl font-semibold text-gray-700 mb-2">
//           Assessment Results for {goal}
//         </h2>
//         <p className="text-gray-600">Your current knowledge level assessment</p>
//       </div>

//       <div className="grid md:grid-cols-2 gap-6">
//         <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
//           <h3 className="text-lg font-medium text-gray-800 mb-4">Your Score</h3>
//           <div className="text-center">
//             <div className={`text-5xl font-bold ${getScoreColor(result.score)} mb-2`}>
//               {result.score}/100
//             </div>
//             <div className="w-full bg-gray-200 rounded-full h-3">
//               <div 
//                 className="bg-blue-600 h-3 rounded-full transition-all duration-1000"
//                 style={{ width: `${result.score}%` }}
//               ></div>
//             </div>
//           </div>
//         </div>

//         <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
//           <h3 className="text-lg font-medium text-gray-800 mb-4">Assigned Level</h3>
//           <div className="text-center">
//             <div className="text-2xl font-bold text-blue-600 mb-2">
//               {result.assigned_level}
//             </div>
//             <p className="text-gray-600 text-sm">
//               {getLevelDescription(result.assigned_level)}
//             </p>
//           </div>
//         </div>
//       </div>

//       <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
//         <h3 className="text-lg font-medium text-gray-800 mb-4">Feedback</h3>
//         <p className="text-gray-700 leading-relaxed">{result.feedback}</p>
//       </div>

//       <div className="bg-blue-50 p-6 rounded-lg">
//         <h3 className="text-lg font-medium text-blue-800 mb-4">
//           Career Progression Path for {goal}
//         </h3>
//         <div className="space-y-3">
//           {customLevels.map((level, index) => (
//             <div
//               key={index}
//               className={`flex items-center p-3 rounded-lg ${
//                 level === result.assigned_level
//                   ? 'bg-blue-100 border-2 border-blue-300'
//                   : 'bg-white border border-gray-200'
//               }`}
//             >
//               <div className={`w-6 h-6 rounded-full flex items-center justify-center mr-3 ${
//                 level === result.assigned_level
//                   ? 'bg-blue-600 text-white'
//                   : 'bg-gray-300 text-gray-600'
//               }`}>
//                 {index + 1}
//               </div>
//               <span className={level === result.assigned_level ? 'font-semibold text-blue-800' : 'text-gray-700'}>
//                 {level}
//               </span>
//             </div>
//           ))}
//         </div>
//       </div>

//       <div className="text-center">
//         <button
//           onClick={onReset}
//           className="px-6 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg"
//         >
//           Start New Assessment
//         </button>
//       </div>
//     </div>
//   );
// }

// export default ResultDisplay;





// import React from 'react';

// function ResultDisplay({ result, customLevels, goal, onReset }) {
//   if (!result) return null;

//   const getScoreColor = (score) => {
//     if (score >= 85) return 'text-green-600';
//     if (score >= 70) return 'text-blue-600';
//     if (score >= 50) return 'text-yellow-600';
//     return 'text-orange-600';
//   };

//   const getScoreGradient = (score) => {
//     if (score >= 85) return 'from-green-500 to-green-600';
//     if (score >= 70) return 'from-blue-500 to-blue-600';
//     if (score >= 50) return 'from-yellow-500 to-yellow-600';
//     return 'from-orange-500 to-orange-600';
//   };

//   const getLevelDescription = (level, score) => {
//     if (level.toLowerCase().includes('junior') || level.toLowerCase().includes('entry')) {
//       return 'Entry-level position with foundational knowledge. Ready to start learning and growing in this field.';
//     } else if (level.toLowerCase().includes('mid') || level.toLowerCase().includes('associate')) {
//       return 'Intermediate level with practical experience. Solid understanding of core concepts with room for specialization.';
//     } else if (level.toLowerCase().includes('senior') || level.toLowerCase().includes('advanced')) {
//       return 'Advanced expertise with deep knowledge. Capable of handling complex challenges and mentoring others.';
//     } else if (level.toLowerCase().includes('lead') || level.toLowerCase().includes('principal') || level.toLowerCase().includes('expert')) {
//       return 'Expert level with leadership capabilities. Ready to drive strategy and guide technical decisions.';
//     }
//     return `Professional level in ${goal} with specialized expertise.`;
//   };

//   const getCurrentLevelIndex = () => {
//     return customLevels.findIndex(level => level === result.assigned_level);
//   };

//   const getRecommendations = (score, level) => {
//     const recommendations = [];
    
//     if (score < 50) {
//       recommendations.push("Focus on building foundational knowledge through online courses or bootcamps");
//       recommendations.push("Practice with hands-on projects to solidify basic concepts");
//       recommendations.push("Join relevant online communities for support and networking");
//     } else if (score < 70) {
//       recommendations.push("Deepen your expertise in areas where you scored lower");
//       recommendations.push("Work on real-world projects to gain practical experience");
//       recommendations.push("Consider pursuing relevant certifications");
//     } else if (score < 85) {
//       recommendations.push("Specialize in advanced topics within your field");
//       recommendations.push("Contribute to open-source projects or lead team initiatives");
//       recommendations.push("Mentor junior professionals to reinforce your knowledge");
//     } else {
//       recommendations.push("Share your expertise through teaching, writing, or speaking");
//       recommendations.push("Stay current with emerging trends and technologies");
//       recommendations.push("Consider leadership roles or consulting opportunities");
//     }
    
//     return recommendations;
//   };

//   return (
//     <div className="space-y-8">
//       <div className="text-center">
//         <h2 className="text-3xl font-bold text-gray-800 mb-2">
//           Your {goal} Assessment Results
//         </h2>
//         <p className="text-gray-600">AI-generated custom level assessment completed</p>
//       </div>

//       {/* Score and Level Cards */}
//       <div className="grid md:grid-cols-2 gap-6">
//         <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
//           <h3 className="text-lg font-medium text-gray-800 mb-4 flex items-center">
//             <span className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
//               📊
//             </span>
//             Assessment Score
//           </h3>
//           <div className="text-center">
//             <div className={`text-6xl font-bold ${getScoreColor(result.score)} mb-3`}>
//               {result.score}
//               <span className="text-2xl text-gray-400">/100</span>
//             </div>
//             <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
//               <div 
//                 className={`bg-gradient-to-r ${getScoreGradient(result.score)} h-4 rounded-full transition-all duration-1000 flex items-center justify-end pr-2`}
//                 style={{ width: `${result.score}%` }}
//               >
//                 <span className="text-xs text-white font-medium">
//                   {result.correct_answers || Math.round(result.score/10)}/{result.total_questions || 10}
//                 </span>
//               </div>
//             </div>
//             <p className="text-sm text-gray-600">
//               Questions answered correctly
//             </p>
//           </div>
//         </div>

//         <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
//           <h3 className="text-lg font-medium text-gray-800 mb-4 flex items-center">
//             <span className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
//               🎯
//             </span>
//             Your Current Level
//           </h3>
//           <div className="text-center">
//             <div className="text-2xl font-bold text-blue-600 mb-3">
//               {result.assigned_level}
//             </div>
//             <p className="text-gray-600 text-sm leading-relaxed">
//               {getLevelDescription(result.assigned_level, result.score)}
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Detailed Feedback */}
//       <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
//         <h3 className="text-lg font-medium text-gray-800 mb-4 flex items-center">
//           <span className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
//             💡
//           </span>
//           Detailed Analysis
//         </h3>
//         <div className="prose text-gray-700 leading-relaxed">
//           <p>{result.feedback}</p>
//         </div>
//       </div>

//       {/* Career Progression Path */}
//       <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-6 rounded-xl border border-blue-200">
//         <h3 className="text-lg font-medium text-blue-800 mb-4 flex items-center">
//           <span className="w-8 h-8 bg-blue-200 rounded-full flex items-center justify-center mr-3">
//             🚀
//           </span>
//           AI-Generated Career Path for {goal}
//         </h3>
//         <div className="space-y-4">
//           {customLevels.map((level, index) => {
//             const isCurrentLevel = level === result.assigned_level;
//             const isCompleted = index < getCurrentLevelIndex();
//             const isFuture = index > getCurrentLevelIndex();
            
//             return (
//               <div
//                 key={index}
//                 className={`flex items-center p-4 rounded-lg transition-all duration-300 ${
//                   isCurrentLevel
//                     ? 'bg-blue-200 border-2 border-blue-400 transform scale-105'
//                     : isCompleted
//                     ? 'bg-green-100 border border-green-300'
//                     : 'bg-white border border-gray-300'
//                 }`}
//               >
//                 <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-4 font-bold text-sm ${
//                   isCurrentLevel
//                     ? 'bg-blue-600 text-white ring-4 ring-blue-300'
//                     : isCompleted
//                     ? 'bg-green-600 text-white'
//                     : 'bg-gray-300 text-gray-600'
//                 }`}>
//                   {isCompleted ? '✓' : index + 1}
//                 </div>
//                 <div className="flex-1">
//                   <span className={`font-semibold ${
//                     isCurrentLevel ? 'text-blue-800' : 
//                     isCompleted ? 'text-green-800' : 'text-gray-700'
//                   }`}>
//                     {level}
//                   </span>
//                   {isCurrentLevel && (
//                     <span className="ml-2 px-2 py-1 bg-blue-600 text-white text-xs rounded-full">
//                       Current Level
//                     </span>
//                   )}
//                 </div>
//                 <div className="text-sm text-gray-500">
//                   {isCompleted ? 'Achieved' : isFuture ? 'Future Goal' : 'Current'}
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>

//       {/* Recommendations */}
//       <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
//         <h3 className="text-lg font-medium text-gray-800 mb-4 flex items-center">
//           <span className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center mr-3">
//             📋
//           </span>
//           Personalized Recommendations
//         </h3>
//         <ul className="space-y-3">
//           {getRecommendations(result.score, result.assigned_level).map((recommendation, index) => (
//             <li key={index} className="flex items-start">
//               <span className="w-6 h-6 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mr-3 mt-0.5 text-sm font-bold">
//                 {index + 1}
//               </span>
//               <span className="text-gray-700">{recommendation}</span>
//             </li>
//           ))}
//         </ul>
//       </div>

//       {/* Next Steps */}
//       <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-xl border border-green-200">
//         <h3 className="text-lg font-medium text-green-800 mb-4 flex items-center">
//           <span className="w-8 h-8 bg-green-200 rounded-full flex items-center justify-center mr-3">
//             ⭐
//           </span>
//           What's Next?
//         </h3>
//         <div className="grid md:grid-cols-2 gap-4 text-sm">
//           <div className="space-y-2">
//             <h4 className="font-semibold text-green-700">Immediate Actions:</h4>
//             <ul className="space-y-1 text-green-600">
//               <li>• Review areas marked for improvement</li>
//               <li>• Set specific learning goals for next 30 days</li>
//               <li>• Identify resources for skill development</li>
//             </ul>
//           </div>
//           <div className="space-y-2">
//             <h4 className="font-semibold text-blue-700">Long-term Planning:</h4>
//             <ul className="space-y-1 text-blue-600">
//               <li>• Plan progression to next career level</li>
//               <li>• Build portfolio showcasing your skills</li>
//               <li>• Network with professionals in your field</li>
//             </ul>
//           </div>
//         </div>
//       </div>

//       {/* Action Buttons */}
//       <div className="text-center space-y-4">
//         <div className="flex flex-col sm:flex-row gap-4 justify-center">
//           <button
//             onClick={onReset}
//             className="px-8 py-3 bg-gray-600 hover:bg-gray-700 text-white font-semibold rounded-lg transition-colors duration-200"
//           >
//             Take Another Assessment
//           </button>
//           <button
//             onClick={() => window.print()}
//             className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200"
//           >
//             Save Results (Print)
//           </button>
//         </div>
//         <p className="text-xs text-gray-500">
//           Results are based on AI-generated assessment tailored to your specific career goal
//         </p>
//       </div>
//     </div>
//   );
// }

// export default ResultDisplay;



import React from 'react';

function ResultDisplay({ result, customLevels = [], goal = '', onReset }) {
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
      </div>

      <p className="muted note">Results are based on AI-generated assessment tailored to your specific career goal</p>
    </section>
  );
}

export default ResultDisplay;
