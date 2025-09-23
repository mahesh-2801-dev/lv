// import React, { useState, useEffect } from 'react';
// import { 
//   ChevronRight, CheckCircle, AlertCircle, BookOpen, Target, Brain, Check, X, 
//   Clock, Award, TrendingUp, BarChart3, Save, RotateCcw, ArrowLeft, ArrowRight,
//   Star, Zap, Shield, Users, Play, Pause
// } from 'lucide-react';

// import '../assets/style_skills.css';

// const Skills = () => {
//   const [currentStep, setCurrentStep] = useState(4);
//   const [userGoal, setUserGoal] = useState('Data Scientist');
//   const [userCurrentLevel, setUserCurrentLevel] = useState('Mid-Level Data Scientist');
//   const [customLevels, setCustomLevels] = useState([]);
//   const [selectedTargetLevel, setSelectedTargetLevel] = useState('');
//   const [prerequisites, setPrerequisites] = useState([]);
//   const [selectedPrerequisites, setSelectedPrerequisites] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [assessmentQuestions, setAssessmentQuestions] = useState({});
//   const [showAssessment, setShowAssessment] = useState(false);
//   const [currentAssessment, setCurrentAssessment] = useState('');
//   const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
//   const [userAnswers, setUserAnswers] = useState({});
//   const [assessmentResults, setAssessmentResults] = useState({});
//   const [showResults, setShowResults] = useState(false);
//   const [selectedAnswers, setSelectedAnswers] = useState({});
//   const [showExplanations, setShowExplanations] = useState({});
//   const [saveStatus, setSaveStatus] = useState('saved'); // 'saved', 'saving', 'unsaved'
//   const [autoSaveEnabled, setAutoSaveEnabled] = useState(true);

//   // Mock data (enhanced structure)
//   const mockCustomLevels = [
//     {
//       id: 'junior',
//       name: 'Junior Data Scientist',
//       description: 'Entry-level position focusing on data analysis and basic modeling under supervision',
//       experience_years: '0-2 years',
//       icon: <Users className="w-5 h-5" />
//     },
//     {
//       id: 'mid',
//       name: 'Mid-Level Data Scientist',
//       description: 'Independent work on data projects with moderate complexity and some mentoring responsibilities',
//       experience_years: '2-4 years',
//       icon: <Star className="w-5 h-5" />
//     },
//     {
//       id: 'senior',
//       name: 'Senior Data Scientist',
//       description: 'Lead complex projects, mentor teams, and drive strategic data initiatives',
//       experience_years: '4-7 years',
//       icon: <Shield className="w-5 h-5" />
//     },
//     {
//       id: 'lead',
//       name: 'Lead Data Scientist',
//       description: 'Manage multiple projects, lead cross-functional teams, and set technical direction',
//       experience_years: '7-10 years',
//       icon: <Zap className="w-5 h-5" />
//     },
//     {
//       id: 'principal',
//       name: 'Principal Data Scientist',
//       description: 'Strategic leadership, architecture decisions, and organization-wide impact',
//       experience_years: '10+ years',
//       icon: <Award className="w-5 h-5" />
//     }
//   ];

//   const mockPrerequisites = [
//     {
//       id: 'python',
//       name: 'Python Programming',
//       description: 'Programming fundamentals and data manipulation with Python',
//       importance: 'Critical',
//       related_topics: ['pandas', 'numpy', 'matplotlib', 'scikit-learn'],
//       icon: <Brain className="w-5 h-5" />
//     },
//     {
//       id: 'statistics',
//       name: 'Statistical Learning',
//       description: 'Statistical concepts, hypothesis testing, and probability theory',
//       importance: 'Critical',
//       related_topics: ['descriptive_stats', 'inferential_stats', 'hypothesis_testing', 'regression'],
//       icon: <BarChart3 className="w-5 h-5" />
//     },
//     {
//       id: 'machine_learning',
//       name: 'Machine Learning',
//       description: 'Supervised and unsupervised learning algorithms and techniques',
//       importance: 'Critical',
//       related_topics: ['supervised_learning', 'unsupervised_learning', 'model_evaluation', 'feature_engineering'],
//       icon: <Brain className="w-5 h-5" />
//     },
//     {
//       id: 'data_visualization',
//       name: 'Data Visualization',
//       description: 'Creating meaningful charts, graphs, and dashboards',
//       importance: 'Important',
//       related_topics: ['matplotlib', 'seaborn', 'plotly', 'tableau'],
//       icon: <BarChart3 className="w-5 h-5" />
//     },
//     {
//       id: 'sql',
//       name: 'SQL & Databases',
//       description: 'Database querying, joins, and data extraction techniques',
//       importance: 'Important',
//       related_topics: ['joins', 'aggregations', 'subqueries', 'database_design'],
//       icon: <Brain className="w-5 h-5" />
//     }
//   ];

//   const mockAssessmentQuestions = {
//     python: {
//       beginner: [
//         {
//           id: 'py_b_1',
//           question: "What is the correct way to create a list in Python?",
//           options: ["my_list = []", "my_list = ()", "my_list = {}", "my_list = <>"],
//           correct: 0,
//           explanation: "Lists in Python are created using square brackets []",
//           difficulty: "beginner"
//         },
//         {
//           id: 'py_b_2',
//           question: "Which function is used to get the length of a list?",
//           options: ["size()", "length()", "len()", "count()"],
//           correct: 2,
//           explanation: "len() is the built-in function to get the length of sequences in Python",
//           difficulty: "beginner"
//         }
//       ],
//       intermediate: [
//         {
//           id: 'py_i_1',
//           question: "What does list comprehension [x**2 for x in range(5)] produce?",
//           options: ["[0, 1, 4, 9, 16]", "[1, 2, 3, 4, 5]", "[0, 1, 2, 3, 4]", "[2, 4, 6, 8, 10]"],
//           correct: 0,
//           explanation: "List comprehension squares each number from 0 to 4",
//           difficulty: "intermediate"
//         }
//       ],
//       advanced: [
//         {
//           id: 'py_a_1',
//           question: "What is the time complexity of dictionary lookup in Python?",
//           options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
//           correct: 0,
//           explanation: "Dictionary lookup in Python is O(1) average case due to hash table implementation",
//           difficulty: "advanced"
//         }
//       ]
//     },
//     machine_learning: {
//       beginner: [
//         {
//           id: 'ml_b_1',
//           question: "What is supervised learning?",
//           options: [
//             "Learning without labeled data",
//             "Learning with labeled input-output pairs",
//             "Learning through trial and error",
//             "Learning from clustering"
//           ],
//           correct: 1,
//           explanation: "Supervised learning uses labeled data to train models to predict outputs for new inputs",
//           difficulty: "beginner"
//         }
//       ],
//       intermediate: [
//         {
//           id: 'ml_i_1',
//           question: "What is the purpose of cross-validation?",
//           options: [
//             "To increase training speed",
//             "To reduce overfitting and assess model performance",
//             "To clean the data",
//             "To select features"
//           ],
//           correct: 1,
//           explanation: "Cross-validation helps assess how well a model generalizes to unseen data",
//           difficulty: "intermediate"
//         }
//       ],
//       advanced: [
//         {
//           id: 'ml_a_1',
//           question: "Which regularization technique adds the sum of absolute values of parameters?",
//           options: ["L1 (Lasso)", "L2 (Ridge)", "Elastic Net", "Dropout"],
//           correct: 0,
//           explanation: "L1 regularization (Lasso) adds the sum of absolute values of parameters to the loss function",
//           difficulty: "advanced"
//         }
//       ]
//     }
//   };

//   useEffect(() => {
//     setCustomLevels(mockCustomLevels);
//     setPrerequisites(mockPrerequisites);
//   }, []);

//   // Auto-save functionality
//   useEffect(() => {
//     if (autoSaveEnabled && Object.keys(selectedAnswers).length > 0) {
//       setSaveStatus('saving');
//       const timer = setTimeout(() => {
//         // Simulate auto-save
//         setSaveStatus('saved');
//       }, 1000);
//       return () => clearTimeout(timer);
//     }
//   }, [selectedAnswers, autoSaveEnabled]);

//   // Toast notification function
//   const showToast = (message, type = 'info') => {
//     console.log(`${type.toUpperCase()}: ${message}`);
//   };

//   const handleSaveProgress = () => {
//     setSaveStatus('saving');
//     // Simulate save operation
//     setTimeout(() => {
//       setSaveStatus('saved');
//       showToast('Progress saved successfully!', 'success');
//     }, 800);
//   };

//   const handleClearAnswers = () => {
//     setSelectedAnswers({});
//     setShowExplanations({});
//     setSaveStatus('saved');
//     showToast('All answers cleared', 'info');
//   };

//   const handleTargetLevelSelect = (levelId) => {
//     setSelectedTargetLevel(levelId);
//     const currentLevelIndex = mockCustomLevels.findIndex(l => l.name === userCurrentLevel);
//     const targetLevelIndex = mockCustomLevels.findIndex(l => l.id === levelId);

//     if (targetLevelIndex <= currentLevelIndex) {
//       showToast(
//         targetLevelIndex === currentLevelIndex
//           ? 'You are already at this level. Consider aiming higher!'
//           : 'This level is below your current level. Consider a more advanced goal.',
//         'warning'
//       );
//     }

//     setPrerequisites(mockPrerequisites);
//     setSelectedPrerequisites([]);
//     setAssessmentQuestions({});
//     setAssessmentResults({});
//     setShowAssessment(false);
//     setShowResults(false);
//   };

//   const handlePrerequisiteToggle = (prereqId) => {
//     setSelectedPrerequisites(prev => {
//       const newSelection = prev.includes(prereqId)
//         ? prev.filter(id => id !== prereqId)
//         : [...prev, prereqId];
      
//       const criticalMissing = prerequisites
//         .filter(p => p.importance === 'Critical' && !newSelection.includes(p.id))
//         .map(p => p.name);
      
//       if (criticalMissing.length > 0 && newSelection.length > 0) {
//         showToast(
//           `Consider including critical skills: ${criticalMissing.join(', ')}`,
//           'warning'
//         );
//       }
      
//       return newSelection;
//     });
//   };

//   const generateAssessmentQuestions = async () => {
//     if (selectedPrerequisites.length === 0) {
//       showToast('Please select at least one prerequisite to assess.', 'error');
//       return;
//     }

//     setIsLoading(true);
    
//     setTimeout(() => {
//       const questions = {};
//       selectedPrerequisites.forEach(prereqId => {
//         if (mockAssessmentQuestions[prereqId]) {
//           questions[prereqId] = mockAssessmentQuestions[prereqId];
//         } else {
//           questions[prereqId] = {
//             beginner: [{
//               id: `${prereqId}_b_1`,
//               question: `What is a fundamental concept in ${prereqId.replace('_', ' ')}?`,
//               options: ["Basic Concept A", "Basic Concept B", "Basic Concept C", "Basic Concept D"],
//               correct: 0,
//               explanation: `Basic explanation for ${prereqId.replace('_', ' ')}`,
//               difficulty: "beginner"
//             }],
//             intermediate: [{
//               id: `${prereqId}_i_1`,
//               question: `Which technique is commonly used in ${prereqId.replace('_', ' ')}?`,
//               options: ["Technique A", "Technique B", "Technique C", "Technique D"],
//               correct: 1,
//               explanation: `Intermediate explanation for ${prereqId.replace('_', ' ')}`,
//               difficulty: "intermediate"
//             }],
//             advanced: [{
//               id: `${prereqId}_a_1`,
//               question: `What is an advanced concept in ${prereqId.replace('_', ' ')}?`,
//               options: ["Advanced A", "Advanced B", "Advanced C", "Advanced D"],
//               correct: 2,
//               explanation: `Advanced explanation for ${prereqId.replace('_', ' ')}`,
//               difficulty: "advanced"
//             }]
//           };
//         }
//       });
      
//       setAssessmentQuestions(questions);
//       setIsLoading(false);
//       setCurrentStep(5);
//       showToast('AI assessment questions generated successfully!', 'success');
//     }, 2000);
//   };

//   const startAssessment = (prereqId) => {
//     if (!assessmentQuestions[prereqId]) {
//       showToast('No questions available for this skill.', 'error');
//       return;
//     }
//     setCurrentAssessment(prereqId);
//     setCurrentQuestionIndex(0);
//     setShowAssessment(true);
//     setUserAnswers({});
//     setSelectedAnswers({});
//     setShowExplanations({});
//   };

//   const handleAnswerSelect = (questionId, answerIndex) => {
//     setSelectedAnswers(prev => ({
//       ...prev,
//       [questionId]: answerIndex
//     }));
//     setSaveStatus('unsaved');
    
//     // Show explanation after selection
//     setTimeout(() => {
//       setShowExplanations(prev => ({
//         ...prev,
//         [questionId]: true
//       }));
//     }, 500);
//   };

//   const completePrerequisiteAssessment = () => {
//     const currentQuestions = assessmentQuestions[currentAssessment];
//     const allQuestions = [
//       ...currentQuestions.beginner,
//       ...currentQuestions.intermediate,
//       ...currentQuestions.advanced
//     ];

//     let correctAnswers = 0;
//     const answerDetails = {};

//     allQuestions.forEach(question => {
//       const userAnswer = selectedAnswers[question.id];
//       const isCorrect = userAnswer === question.correct;
//       if (isCorrect) correctAnswers++;
      
//       answerDetails[question.id] = {
//         questionId: question.id,
//         answer: userAnswer,
//         correct: question.correct,
//         isCorrect,
//         explanation: question.explanation,
//         difficulty: question.difficulty
//       };
//     });

//     const score = (correctAnswers / allQuestions.length) * 100;
//     let level = 'Beginner';
//     if (score >= 80) level = 'Advanced';
//     else if (score >= 60) level = 'Intermediate';

//     const difficultyBreakdown = {
//       beginner: { correct: 0, total: 0 },
//       intermediate: { correct: 0, total: 0 },
//       advanced: { correct: 0, total: 0 }
//     };

//     Object.values(answerDetails).forEach(answer => {
//       difficultyBreakdown[answer.difficulty].total++;
//       if (answer.isCorrect) {
//         difficultyBreakdown[answer.difficulty].correct++;
//       }
//     });

//     const result = {
//       prerequisite_id: currentAssessment,
//       score: score,
//       level: level,
//       correct_answers: correctAnswers,
//       total_questions: allQuestions.length,
//       difficulty_breakdown: difficultyBreakdown,
//       completed_at: new Date().toISOString(),
//       answers: answerDetails
//     };

//     setAssessmentResults(prev => ({
//       ...prev,
//       [currentAssessment]: result
//     }));

//     showToast(`Assessment Complete! Score: ${score.toFixed(1)}% - Level: ${level}`, 'success');
//     setShowAssessment(false);
//     setSelectedAnswers({});
//     setShowExplanations({});
//   };

//   const renderStep4 = () => (
//     <div className="step-container">
//       <div className="step-header">
//         <div className="flex items-center justify-center mb-6">
//           <Target className="w-10 h-10 text-blue-600 mr-4 float-animation" />
//           <h1 className="step-title">Choose Your Target Level</h1>
//         </div>
//         <p className="step-subtitle">
//           Current Level: <span className="font-bold text-blue-600">{userCurrentLevel}</span>
//           <br />
//           Select your desired level for <span className="font-bold text-purple-600">{userGoal}</span>
//         </p>
//       </div>

//       <div className="step-content">
//         <div className="grid gap-6 max-w-5xl mx-auto">
//           {customLevels.map((level) => (
//             <div
//               key={level.id}
//               className={`level-card cursor-pointer transition-all duration-300 ${
//                 selectedTargetLevel === level.id ? 'selected' : ''
//               }`}
//               onClick={() => handleTargetLevelSelect(level.id)}
//             >
//               <div className="level-card-header">
//                 <div className="flex items-center gap-4">
//                   <div className="p-3 bg-blue-100 rounded-xl">
//                     {level.icon}
//                   </div>
//                   <div className="flex-1">
//                     <h3 className="level-card-title flex items-center gap-3">
//                       {level.name}
//                       {selectedTargetLevel === level.id && (
//                         <CheckCircle className="w-6 h-6 text-blue-500" />
//                       )}
//                     </h3>
//                     <p className="level-card-description">{level.description}</p>
//                     <p className="level-card-meta">{level.experience_years}</p>
//                   </div>
//                   <ChevronRight className={`w-6 h-6 text-gray-400 transition-transform duration-300 ${
//                     selectedTargetLevel === level.id ? 'rotate-90' : ''
//                   }`} />
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       <div className="step-actions">
//         <div className="step-actions-left">
//           <button className="btn-base btn-secondary">
//             <ArrowLeft className="w-4 h-4" />
//             Previous Step
//           </button>
//         </div>
//         <div className="step-actions-right">
//           {selectedTargetLevel && (
//             <button
//               onClick={() => setCurrentStep(5)}
//               className="btn-base btn-primary"
//             >
//               Continue to Prerequisites
//               <ArrowRight className="w-4 h-4" />
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );

//   const renderStep5 = () => (
//     <div className="step-container">
//       <div className="step-header">
//         <div className="flex items-center justify-center mb-6">
//           <BookOpen className="w-10 h-10 text-green-600 mr-4 float-animation" />
//           <h1 className="step-title">Select Prerequisites to Assess</h1>
//         </div>
//         <p className="step-subtitle">
//           Choose the skills you want to assess and improve for
//           <span className="font-bold text-green-600 ml-2">
//             {customLevels.find(l => l.id === selectedTargetLevel)?.name}
//           </span>
//         </p>
//       </div>

//       <div className="step-content">
//         <div className="grid gap-4 max-w-5xl mx-auto mb-8">
//           {prerequisites.map((prereq) => (
//             <div
//               key={prereq.id}
//               className={`prerequisite-card cursor-pointer ${
//                 selectedPrerequisites.includes(prereq.id) ? 'selected' : ''
//               }`}
//               onClick={() => handlePrerequisiteToggle(prereq.id)}
//             >
//               <div className="prerequisite-card-content">
//                 <div className={`premium-checkbox ${
//                   selectedPrerequisites.includes(prereq.id) ? 'checked' : ''
//                 }`}>
//                   {selectedPrerequisites.includes(prereq.id) && (
//                     <Check className="w-4 h-4 text-white stroke-[3] relative z-10" />
//                   )}
//                 </div>
                
//                 <div className="prerequisite-card-main">
//                   <div className="flex items-center gap-3 mb-2">
//                     <div className="text-gray-600">{prereq.icon}</div>
//                     <h3 className="prerequisite-card-title">{prereq.name}</h3>
//                   </div>
//                   <p className="prerequisite-card-description">{prereq.description}</p>
                  
//                   <div className="prerequisite-tags">
//                     {prereq.related_topics?.slice(0, 4).map((topic) => (
//                       <span key={topic} className="prerequisite-tag">
//                         {topic.replace('_', ' ')}
//                       </span>
//                     ))}
//                   </div>
                  
//                   {assessmentResults[prereq.id] && (
//                     <div className="assessment-status">
//                       <CheckCircle className="w-4 h-4 text-green-500" />
//                       <span className="assessment-status-text">
//                         Assessed: {assessmentResults[prereq.id].score.toFixed(1)}% ({assessmentResults[prereq.id].level})
//                       </span>
//                     </div>
//                   )}
//                 </div>
                
//                 <span className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap ${
//                   prereq.importance === 'Critical' ? 'bg-red-100 text-red-800 border border-red-300' :
//                   prereq.importance === 'Important' ? 'bg-yellow-100 text-yellow-800 border border-yellow-300' :
//                   'bg-blue-100 text-blue-800 border border-blue-300'
//                 }`}>
//                   {prereq.importance}
//                 </span>
//               </div>
//             </div>
//           ))}
//         </div>

//         {selectedPrerequisites.length > 0 && (
//           <div className="premium-card bg-blue-50 p-6 max-w-5xl mx-auto mb-8">
//             <div className="flex items-center justify-between mb-4">
//               <h4 className="font-bold text-blue-800 text-lg">
//                 Selected Prerequisites ({selectedPrerequisites.length})
//               </h4>
//               <button
//                 onClick={() => setSelectedPrerequisites([])}
//                 className="text-blue-600 hover:text-blue-800 font-medium micro-bounce"
//               >
//                 Clear All
//               </button>
//             </div>
//             <div className="flex flex-wrap gap-3">
//               {selectedPrerequisites.map(prereqId => {
//                 const prereq = prerequisites.find(p => p.id === prereqId);
//                 return (
//                   <span key={prereqId} className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-blue-200 shadow-sm">
//                     {prereq?.name}
//                     <X 
//                       className="w-4 h-4 cursor-pointer hover:text-red-500 transition-colors"
//                       onClick={(e) => {
//                         e.stopPropagation();
//                         handlePrerequisiteToggle(prereqId);
//                       }}
//                     />
//                   </span>
//                 );
//               })}
//             </div>
//           </div>
//         )}

//         {selectedPrerequisites.length > 0 && (
//           <div className="text-center">
//             <button
//               onClick={generateAssessmentQuestions}
//               disabled={isLoading}
//               className="btn-base btn-success disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               {isLoading ? (
//                 <>
//                   <div className="loading-spinner w-5 h-5 mr-2"></div>
//                   Generating AI Questions...
//                 </>
//               ) : (
//                 <>
//                   Generate Assessment Questions
//                   <Brain className="w-5 h-5 float-animation" />
//                 </>
//               )}
//             </button>
//           </div>
//         )}

//         {Object.keys(assessmentQuestions).length > 0 && (
//           <div className="premium-card elevated mt-8 p-8 bg-gradient-to-r from-blue-50 to-green-50 max-w-5xl mx-auto">
//             <h3 className="text-2xl font-bold mb-6 flex items-center text-gray-800">
//               <Brain className="w-6 h-6 mr-3 text-blue-600 float-animation" />
//               AI-Generated Assessments Ready
//             </h3>
//             <div className="grid gap-4">
//               {selectedPrerequisites.map(prereqId => {
//                 const prereq = prerequisites.find(p => p.id === prereqId);
//                 const hasResult = assessmentResults[prereqId];
//                 const questionsCount = assessmentQuestions[prereqId] ? 
//                   Object.values(assessmentQuestions[prereqId]).flat().length : 0;

//                 return (
//                   <div key={prereqId} className="flex items-center justify-between p-6 bg-white rounded-2xl border border-gray-200 shadow-sm">
//                     <div className="flex-1">
//                       <div className="flex items-center gap-3 mb-2">
//                         <div className="text-gray-600">{prereq?.icon}</div>
//                         <span className="font-bold text-lg text-gray-800">{prereq?.name}</span>
//                         {hasResult && (
//                           <span className="text-xs bg-green-100 text-green-800 px-3 py-1 rounded-full border border-green-300 font-semibold">
//                             Completed
//                           </span>
//                         )}
//                       </div>
//                       <div className="text-sm text-gray-600 flex items-center gap-4">
//                         <span className="flex items-center gap-1">
//                           <Clock className="w-4 h-4" />
//                           ~{questionsCount * 2} min
//                         </span>
//                         <span className="flex items-center gap-1">
//                           <BarChart3 className="w-4 h-4" />
//                           {questionsCount} questions
//                         </span>
//                       </div>
//                       {hasResult && (
//                         <div className="text-sm font-semibold text-green-600 mt-2">
//                           Score: {hasResult.score.toFixed(1)}% • Level: {hasResult.level}
//                         </div>
//                       )}
//                     </div>
//                     <button
//                       onClick={() => startAssessment(prereqId)}
//                       className={`btn-base ${hasResult ? 'btn-secondary' : 'btn-primary'}`}
//                     >
//                       {hasResult ? (
//                         <>
//                           <RotateCcw className="w-4 h-4" />
//                           Retake
//                         </>
//                       ) : (
//                         <>
//                           <Play className="w-4 h-4" />
//                           Start Assessment
//                         </>
//                       )}
//                     </button>
//                   </div>
//                 );
//               })}
//             </div>

//             {Object.keys(assessmentResults).length > 0 && (
//               <div className="mt-8 p-6 bg-green-50 rounded-2xl border border-green-200">
//                 <h4 className="font-bold text-green-800 mb-4 text-lg">Assessment Progress</h4>
//                 <div className="flex items-center gap-4 mb-4">
//                   <span className="text-sm font-semibold text-green-600">
//                     Completed: {Object.keys(assessmentResults).length} / {selectedPrerequisites.length}
//                   </span>
//                   <div className="flex-1 question-progress-bar">
//                     <div 
//                       className="question-progress-fill"
//                       style={{ 
//                         width: `${(Object.keys(assessmentResults).length / selectedPrerequisites.length) * 100}%` 
//                       }}
//                     />
//                   </div>
//                 </div>
                
//                 {Object.keys(assessmentResults).length === selectedPrerequisites.length && (
//                   <div className="p-4 bg-white rounded-xl border border-green-300">
//                     <div className="text-center">
//                       <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-3" />
//                       <p className="font-bold text-green-800 text-lg">All Assessments Complete!</p>
//                       <p className="text-sm text-gray-600 mt-2">
//                         Average Score: {(
//                           Object.values(assessmentResults).reduce((sum, result) => sum + result.score, 0) / 
//                           Object.values(assessmentResults).length
//                         ).toFixed(1)}%
//                       </p>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             )}
//           </div>
//         )}
//       </div>

//       <div className="step-actions">
//         <div className="step-actions-left">
//           <button
//             onClick={() => setCurrentStep(4)}
//             className="btn-base btn-secondary"
//           >
//             <ArrowLeft className="w-4 h-4" />
//             Back to Level Selection
//           </button>
//         </div>
//         <div className="step-actions-right">
//           {Object.keys(assessmentResults).length === selectedPrerequisites.length && 
//            selectedPrerequisites.length > 0 && (
//             <button
//               onClick={() => setShowResults(true)}
//               className="btn-base btn-success"
//             >
//               View Complete Results
//               <ArrowRight className="w-4 h-4" />
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );

//   const renderAssessment = () => {
//     const currentQuestions = assessmentQuestions[currentAssessment];
//     if (!currentQuestions) return null;

//     const allQuestions = [
//       ...currentQuestions.beginner,
//       ...currentQuestions.intermediate,
//       ...currentQuestions.advanced
//     ];
    
//     const currentQuestion = allQuestions[currentQuestionIndex];
//     const prereqName = prerequisites.find(p => p.id === currentAssessment)?.name;
//     const totalAnswered = Object.keys(selectedAnswers).length;

//     return (
//       <div className="question-container">
//         <div className="question-progress">
//           <div className="flex items-center justify-between mb-4">
//             <h2 className="text-2xl font-bold flex items-center text-gray-800">
//               <Brain className="w-6 h-6 mr-3 text-blue-600 float-animation" />
//               Assessment: {prereqName}
//             </h2>
//             <div className="text-right">
//               <span className="text-sm font-semibold text-gray-600">
//                 Question {currentQuestionIndex + 1} of {allQuestions.length}
//               </span>
//               <div className={`text-xs font-bold mt-1 px-2 py-1 rounded-full capitalize ${
//                 currentQuestion.difficulty === 'beginner' ? 'question-difficulty beginner' :
//                 currentQuestion.difficulty === 'intermediate' ? 'question-difficulty intermediate' :
//                 'question-difficulty advanced'
//               }`}>
//                 {currentQuestion.difficulty} Level
//               </div>
//             </div>
//           </div>
          
//           <div className="question-progress-bar">
//             <div 
//               className="question-progress-fill"
//               style={{ width: `${((currentQuestionIndex + 1) / allQuestions.length) * 100}%` }}
//             />
//           </div>
//         </div>

//         <div className="question-card">
//           <div className={`question-difficulty ${currentQuestion.difficulty}`}>
//             {currentQuestion.difficulty}
//           </div>
          
//           <div className="question-header">
//             <div className={`question-number ${currentQuestion.difficulty}`}>
//               {currentQuestionIndex + 1}
//             </div>
//             <h3 className="question-text">
//               {currentQuestion.question}
//             </h3>
//           </div>
          
//           <div className="answer-options">
//             {currentQuestion.options.map((option, index) => (
//               <div key={index}>
//                 <button
//                   onClick={() => handleAnswerSelect(currentQuestion.id, index)}
//                   className={`answer-option w-full ${
//                     selectedAnswers[currentQuestion.id] === index ? 'selected' : ''
//                   }`}
//                 >
//                   <div className="answer-content">
//                     <div className="answer-letter">
//                       {String.fromCharCode(65 + index)}
//                     </div>
//                     <span className="answer-text">
//                       {option}
//                     </span>
//                   </div>
//                 </button>
                
//                 {showExplanations[currentQuestion.id] && selectedAnswers[currentQuestion.id] === index && (
//                   <div className="answer-explanation show">
//                     <div className="answer-explanation-text">
//                       <strong>Explanation:</strong> {currentQuestion.explanation}
//                     </div>
//                   </div>
//                 )}
//               </div>
//             ))}
//           </div>

//           <div className="save-clear-container">
//             <div className="save-status">
//               <div className={`save-status ${saveStatus}`}>
//                 {saveStatus === 'saving' ? (
//                   <>
//                     <div className="loading-spinner w-4 h-4 mr-2"></div>
//                     Saving...
//                   </>
//                 ) : saveStatus === 'saved' ? (
//                   <>
//                     <Check className="w-4 h-4 mr-2 text-green-500" />
//                     Saved
//                   </>
//                 ) : (
//                   <>
//                     <Clock className="w-4 h-4 mr-2 text-yellow-500" />
//                     Unsaved changes
//                   </>
//                 )}
//               </div>
//             </div>
            
//             <div className="flex gap-3">
//               <button onClick={handleSaveProgress} className="btn-save">
//                 <Save className="w-4 h-4" />
//                 Save Progress
//               </button>
//               <button onClick={handleClearAnswers} className="btn-clear">
//                 <RotateCcw className="w-4 h-4" />
//                 Clear
//               </button>
//             </div>

//             {autoSaveEnabled && (
//               <div className="auto-save-indicator">
//                 <div className="auto-save-dot"></div>
//                 Auto-save enabled
//               </div>
//             )}
//           </div>
//         </div>

//         <div className="step-actions">
//           <div className="step-actions-left">
//             <button
//               onClick={() => setShowAssessment(false)}
//               className="btn-base btn-secondary"
//             >
//               <ArrowLeft className="w-4 h-4" />
//               Back to Prerequisites
//             </button>
//           </div>
          
//           <div className="step-actions-right">
//             <div className="flex items-center gap-4">
//               <div className="text-sm text-gray-600 font-medium">
//                 {totalAnswered} of {allQuestions.length} answered
//               </div>
              
//               {currentQuestionIndex > 0 && (
//                 <button
//                   onClick={() => setCurrentQuestionIndex(prev => prev - 1)}
//                   className="btn-base btn-secondary"
//                 >
//                   <ArrowLeft className="w-4 h-4" />
//                   Previous
//                 </button>
//               )}
              
//               {currentQuestionIndex < allQuestions.length - 1 ? (
//                 <button
//                   onClick={() => setCurrentQuestionIndex(prev => prev + 1)}
//                   className="btn-base btn-primary"
//                   disabled={!selectedAnswers[currentQuestion.id]}
//                 >
//                   Next
//                   <ArrowRight className="w-4 h-4" />
//                 </button>
//               ) : (
//                 <button
//                   onClick={completePrerequisiteAssessment}
//                   disabled={totalAnswered < allQuestions.length}
//                   className="btn-base btn-success disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   Complete Assessment
//                   <CheckCircle className="w-4 h-4" />
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   const renderResults = () => {
//     const totalAssessments = Object.keys(assessmentResults).length;
//     const overallScore = totalAssessments > 0 ? 
//       Object.values(assessmentResults).reduce((sum, result) => sum + result.score, 0) / totalAssessments : 0;
    
//     const skillLevels = {
//       'Beginner': Object.values(assessmentResults).filter(r => r.level === 'Beginner').length,
//       'Intermediate': Object.values(assessmentResults).filter(r => r.level === 'Intermediate').length,
//       'Advanced': Object.values(assessmentResults).filter(r => r.level === 'Advanced').length
//     };

//     return (
//       <div className="results-container">
//         <div className="results-hero">
//           <div className="flex items-center justify-center mb-6">
//             <Award className="w-12 h-12 text-purple-600 mr-4 float-animation" />
//             <h1 className="step-title">Assessment Results</h1>
//           </div>
//           <p className="step-subtitle">
//             Complete analysis of your skills for <span className="font-bold text-purple-600">{userGoal}</span>
//           </p>
//         </div>

//         {/* Overall Score Card */}
//         <div className="overall-score-card">
//           <div className="text-center">
//             <div className="overall-score-display">
//               {overallScore.toFixed(1)}%
//             </div>
//             <div className="text-xl font-bold text-gray-700 mb-6">Overall Score</div>
            
//             <div className="score-stats">
//               <div className="score-stat">
//                 <div className="score-stat-value">{totalAssessments}</div>
//                 <div className="score-stat-label">Skills Assessed</div>
//               </div>
//               <div className="score-stat">
//                 <div className="score-stat-value advanced">{skillLevels.Advanced}</div>
//                 <div className="score-stat-label">Advanced</div>
//               </div>
//               <div className="score-stat">
//                 <div className="score-stat-value intermediate">{skillLevels.Intermediate}</div>
//                 <div className="score-stat-label">Intermediate</div>
//               </div>
//               <div className="score-stat">
//                 <div className="score-stat-value beginner">{skillLevels.Beginner}</div>
//                 <div className="score-stat-label">Beginner</div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Individual Skill Results */}
//         <div className="skill-analysis-grid">
//           <h3 className="text-2xl font-bold flex items-center mb-6 text-gray-800">
//             <BarChart3 className="w-6 h-6 mr-3 text-blue-600" />
//             Detailed Skill Analysis
//           </h3>
          
//           {Object.entries(assessmentResults).map(([prereqId, result]) => {
//             const prereq = prerequisites.find(p => p.id === prereqId);
//             return (
//               <div key={prereqId} className={`skill-analysis-card ${result.level.toLowerCase()}`}>
//                 <div className="skill-analysis-header">
//                   <div className="skill-analysis-info">
//                     <div className="flex items-center gap-3 mb-2">
//                       <div className="text-gray-600">{prereq?.icon}</div>
//                       <h4 className="skill-analysis-title">{prereq?.name}</h4>
//                     </div>
//                     <p className="skill-analysis-description">{prereq?.description}</p>
//                   </div>
//                   <div className="skill-analysis-score">
//                     <div className="skill-score-value">{result.score.toFixed(1)}%</div>
//                     <div className={`skill-level-badge ${result.level.toLowerCase()}`}>
//                       {result.level}
//                     </div>
//                   </div>
//                 </div>
                
//                 {/* Progress Bar */}
//                 <div className="skill-progress-section">
//                   <div className="skill-progress-bar">
//                     <div 
//                       className={`skill-progress-fill ${result.level.toLowerCase()}`}
//                       style={{ width: `${result.score}%` }}
//                     />
//                   </div>
//                 </div>

//                 {/* Difficulty Breakdown */}
//                 <div className="difficulty-breakdown">
//                   {Object.entries(result.difficulty_breakdown || {}).map(([difficulty, stats]) => {
//                     const percentage = stats.total > 0 ? (stats.correct / stats.total) * 100 : 0;
//                     return (
//                       <div key={difficulty} className="difficulty-stat">
//                         <div className={`difficulty-stat-label ${difficulty}`}>
//                           {difficulty}
//                         </div>
//                         <div className="difficulty-stat-value">{percentage.toFixed(0)}%</div>
//                         <div className="difficulty-stat-fraction">{stats.correct}/{stats.total}</div>
//                       </div>
//                     );
//                   })}
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//         {/* Recommendations */}
//         <div className="recommendations-card">
//           <div className="recommendations-header">
//             <TrendingUp className="w-6 h-6 text-blue-600" />
//             <h3 className="recommendations-title">Next Steps & Recommendations</h3>
//           </div>
          
//           <div className="recommendations-list">
//             {overallScore < 60 && (
//               <div className="recommendation-item">
//                 <div className="recommendation-icon critical"></div>
//                 <p className="recommendation-text">
//                   Focus on strengthening fundamental concepts in your weaker areas before moving to advanced topics.
//                 </p>
//               </div>
//             )}
            
//             {skillLevels.Beginner > 0 && (
//               <div className="recommendation-item">
//                 <div className="recommendation-icon important"></div>
//                 <p className="recommendation-text">
//                   Consider taking structured courses or tutorials for skills where you scored at beginner level.
//                 </p>
//               </div>
//             )}
            
//             {skillLevels.Advanced > 0 && (
//               <div className="recommendation-item">
//                 <div className="recommendation-icon success"></div>
//                 <p className="recommendation-text">
//                   Strong performance on advanced skills! Consider mentoring others or contributing to open-source projects.
//                 </p>
//               </div>
//             )}
            
//             <div className="recommendation-item">
//               <div className="recommendation-icon info"></div>
//               <p className="recommendation-text">
//                 Practice with real-world projects to apply your knowledge and gain hands-on experience.
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Action Buttons */}
//         <div className="step-actions">
//           <div className="step-actions-left">
//             <button
//               onClick={() => setShowResults(false)}
//               className="btn-base btn-secondary"
//             >
//               <ArrowLeft className="w-4 h-4" />
//               Back to Assessment
//             </button>
//           </div>
//           <div className="step-actions-right">
//             <button
//               onClick={() => {
//                 setShowResults(false);
//                 setCurrentStep(4);
//                 setSelectedPrerequisites([]);
//                 setAssessmentResults({});
//                 setAssessmentQuestions({});
//               }}
//               className="btn-base btn-primary"
//             >
//               <RotateCcw className="w-4 h-4" />
//               Start New Assessment
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   return (
//     <div className="skills-container">
//       <div className="max-w-7xl mx-auto">
//         {/* Progress Steps */}
//         {!showResults && (
//           <div className="progress-step">
//             <div className="progress-step-container">
//               <div className="flex items-center">
//                 <div className={`progress-step-circle ${currentStep >= 4 ? 'completed' : 'inactive'}`}>
//                   4
//                 </div>
//                 <span className="progress-step-label">Target Level</span>
//               </div>
//               <div className={`progress-connector ${currentStep >= 5 ? 'active' : ''}`}></div>
//               <div className="flex items-center">
//                 <div className={`progress-step-circle ${currentStep >= 5 ? 'completed' : 'inactive'}`}>
//                   5
//                 </div>
//                 <span className="progress-step-label">Prerequisites & Assessment</span>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Main Content */}
//         {showResults ? renderResults() : 
//          showAssessment ? renderAssessment() : (
//           currentStep === 4 ? renderStep4() : renderStep5()
//         )}
//       </div>
//     </div>
//   );
// };

// export default Skills;








// import React, { useState, useEffect } from 'react';
// import { 
//   ChevronRight, CheckCircle, AlertCircle, BookOpen, Target, Brain, Check, X, 
//   Clock, Award, TrendingUp, BarChart3, Save, RotateCcw, ArrowLeft, ArrowRight,
//   Star, Zap, Shield, Users, Play, Pause
// } from 'lucide-react';
// import '../assets/style_skills.css';

// const Skills = () => {
//   const [currentStep, setCurrentStep] = useState(4);
//   const [userGoal, setUserGoal] = useState('Data Scientist');
//   const [userCurrentLevel, setUserCurrentLevel] = useState('Mid-Level Data Scientist');
//   const [customLevels, setCustomLevels] = useState([]);
//   const [selectedTargetLevel, setSelectedTargetLevel] = useState('');
//   const [prerequisites, setPrerequisites] = useState([]);
//   const [selectedPrerequisites, setSelectedPrerequisites] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [assessmentQuestions, setAssessmentQuestions] = useState({});
//   const [showAssessment, setShowAssessment] = useState(false);
//   const [currentAssessment, setCurrentAssessment] = useState('');
//   const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
//   const [userAnswers, setUserAnswers] = useState({});
//   const [assessmentResults, setAssessmentResults] = useState({});
//   const [showResults, setShowResults] = useState(false);
//   const [selectedAnswers, setSelectedAnswers] = useState({});
//   const [showExplanations, setShowExplanations] = useState({});
//   const [saveStatus, setSaveStatus] = useState('saved'); // 'saved', 'saving', 'unsaved'
//   const [autoSaveEnabled, setAutoSaveEnabled] = useState(true);

//   // Mock data (enhanced structure)
//   const mockCustomLevels = [
//     {
//       id: 'junior',
//       name: 'Junior Data Scientist',
//       description: 'Entry-level position focusing on data analysis and basic modeling under supervision',
//       experience_years: '0-2 years',
//       icon: <Users className="level-icon" />
//     },
//     {
//       id: 'mid',
//       name: 'Mid-Level Data Scientist',
//       description: 'Independent work on data projects with moderate complexity and some mentoring responsibilities',
//       experience_years: '2-4 years',
//       icon: <Star className="level-icon" />
//     },
//     {
//       id: 'senior',
//       name: 'Senior Data Scientist',
//       description: 'Lead complex projects, mentor teams, and drive strategic data initiatives',
//       experience_years: '4-7 years',
//       icon: <Shield className="level-icon" />
//     },
//     {
//       id: 'lead',
//       name: 'Lead Data Scientist',
//       description: 'Manage multiple projects, lead cross-functional teams, and set technical direction',
//       experience_years: '7-10 years',
//       icon: <Zap className="level-icon" />
//     },
//     {
//       id: 'principal',
//       name: 'Principal Data Scientist',
//       description: 'Strategic leadership, architecture decisions, and organization-wide impact',
//       experience_years: '10+ years',
//       icon: <Award className="level-icon" />
//     }
//   ];

//   const mockPrerequisites = [
//     {
//       id: 'python',
//       name: 'Python Programming',
//       description: 'Programming fundamentals and data manipulation with Python',
//       importance: 'Critical',
//       related_topics: ['pandas', 'numpy', 'matplotlib', 'scikit-learn'],
//       icon: <Brain className="prerequisite-icon" />
//     },
//     {
//       id: 'statistics',
//       name: 'Statistical Learning',
//       description: 'Statistical concepts, hypothesis testing, and probability theory',
//       importance: 'Critical',
//       related_topics: ['descriptive_stats', 'inferential_stats', 'hypothesis_testing', 'regression'],
//       icon: <BarChart3 className="prerequisite-icon" />
//     },
//     {
//       id: 'machine_learning',
//       name: 'Machine Learning',
//       description: 'Supervised and unsupervised learning algorithms and techniques',
//       importance: 'Critical',
//       related_topics: ['supervised_learning', 'unsupervised_learning', 'model_evaluation', 'feature_engineering'],
//       icon: <Brain className="prerequisite-icon" />
//     },
//     {
//       id: 'data_visualization',
//       name: 'Data Visualization',
//       description: 'Creating meaningful charts, graphs, and dashboards',
//       importance: 'Important',
//       related_topics: ['matplotlib', 'seaborn', 'plotly', 'tableau'],
//       icon: <BarChart3 className="prerequisite-icon" />
//     },
//     {
//       id: 'sql',
//       name: 'SQL & Databases',
//       description: 'Database querying, joins, and data extraction techniques',
//       importance: 'Important',
//       related_topics: ['joins', 'aggregations', 'subqueries', 'database_design'],
//       icon: <Brain className="prerequisite-icon" />
//     }
//   ];

//   const mockAssessmentQuestions = {
//     python: {
//       beginner: [
//         {
//           id: 'py_b_1',
//           question: "What is the correct way to create a list in Python?",
//           options: ["my_list = []", "my_list = ()", "my_list = {}", "my_list = <>"],
//           correct: 0,
//           explanation: "Lists in Python are created using square brackets []",
//           difficulty: "beginner"
//         },
//         {
//           id: 'py_b_2',
//           question: "Which function is used to get the length of a list?",
//           options: ["size()", "length()", "len()", "count()"],
//           correct: 2,
//           explanation: "len() is the built-in function to get the length of sequences in Python",
//           difficulty: "beginner"
//         }
//       ],
//       intermediate: [
//         {
//           id: 'py_i_1',
//           question: "What does list comprehension [x**2 for x in range(5)] produce?",
//           options: ["[0, 1, 4, 9, 16]", "[1, 2, 3, 4, 5]", "[0, 1, 2, 3, 4]", "[2, 4, 6, 8, 10]"],
//           correct: 0,
//           explanation: "List comprehension squares each number from 0 to 4",
//           difficulty: "intermediate"
//         }
//       ],
//       advanced: [
//         {
//           id: 'py_a_1',
//           question: "What is the time complexity of dictionary lookup in Python?",
//           options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
//           correct: 0,
//           explanation: "Dictionary lookup in Python is O(1) average case due to hash table implementation",
//           difficulty: "advanced"
//         }
//       ]
//     },
//     machine_learning: {
//       beginner: [
//         {
//           id: 'ml_b_1',
//           question: "What is supervised learning?",
//           options: [
//             "Learning without labeled data",
//             "Learning with labeled input-output pairs",
//             "Learning through trial and error",
//             "Learning from clustering"
//           ],
//           correct: 1,
//           explanation: "Supervised learning uses labeled data to train models to predict outputs for new inputs",
//           difficulty: "beginner"
//         }
//       ],
//       intermediate: [
//         {
//           id: 'ml_i_1',
//           question: "What is the purpose of cross-validation?",
//           options: [
//             "To increase training speed",
//             "To reduce overfitting and assess model performance",
//             "To clean the data",
//             "To select features"
//           ],
//           correct: 1,
//           explanation: "Cross-validation helps assess how well a model generalizes to unseen data",
//           difficulty: "intermediate"
//         }
//       ],
//       advanced: [
//         {
//           id: 'ml_a_1',
//           question: "Which regularization technique adds the sum of absolute values of parameters?",
//           options: ["L1 (Lasso)", "L2 (Ridge)", "Elastic Net", "Dropout"],
//           correct: 0,
//           explanation: "L1 regularization (Lasso) adds the sum of absolute values of parameters to the loss function",
//           difficulty: "advanced"
//         }
//       ]
//     }
//   };

//   useEffect(() => {
//     setCustomLevels(mockCustomLevels);
//     setPrerequisites(mockPrerequisites);
//   }, []);

//   // Auto-save functionality
//   useEffect(() => {
//     if (autoSaveEnabled && Object.keys(selectedAnswers).length > 0) {
//       setSaveStatus('saving');
//       const timer = setTimeout(() => {
//         // Simulate auto-save
//         setSaveStatus('saved');
//       }, 1000);
//       return () => clearTimeout(timer);
//     }
//   }, [selectedAnswers, autoSaveEnabled]);

//   // Toast notification function
//   const showToast = (message, type = 'info') => {
//     console.log(`${type.toUpperCase()}: ${message}`);
//   };

//   const handleSaveProgress = () => {
//     setSaveStatus('saving');
//     // Simulate save operation
//     setTimeout(() => {
//       setSaveStatus('saved');
//       showToast('Progress saved successfully!', 'success');
//     }, 800);
//   };

//   const handleClearAnswers = () => {
//     setSelectedAnswers({});
//     setShowExplanations({});
//     setSaveStatus('saved');
//     showToast('All answers cleared', 'info');
//   };

//   const handleTargetLevelSelect = (levelId) => {
//     setSelectedTargetLevel(levelId);
//     const currentLevelIndex = mockCustomLevels.findIndex(l => l.name === userCurrentLevel);
//     const targetLevelIndex = mockCustomLevels.findIndex(l => l.id === levelId);

//     if (targetLevelIndex <= currentLevelIndex) {
//       showToast(
//         targetLevelIndex === currentLevelIndex
//           ? 'You are already at this level. Consider aiming higher!'
//           : 'This level is below your current level. Consider a more advanced goal.',
//         'warning'
//       );
//     }

//     setPrerequisites(mockPrerequisites);
//     setSelectedPrerequisites([]);
//     setAssessmentQuestions({});
//     setAssessmentResults({});
//     setShowAssessment(false);
//     setShowResults(false);
//   };

//   const handlePrerequisiteToggle = (prereqId) => {
//     setSelectedPrerequisites(prev => {
//       const newSelection = prev.includes(prereqId)
//         ? prev.filter(id => id !== prereqId)
//         : [...prev, prereqId];
      
//       const criticalMissing = prerequisites
//         .filter(p => p.importance === 'Critical' && !newSelection.includes(p.id))
//         .map(p => p.name);
      
//       if (criticalMissing.length > 0 && newSelection.length > 0) {
//         showToast(
//           `Consider including critical skills: ${criticalMissing.join(', ')}`,
//           'warning'
//         );
//       }
      
//       return newSelection;
//     });
//   };

//   const generateAssessmentQuestions = async () => {
//     if (selectedPrerequisites.length === 0) {
//       showToast('Please select at least one prerequisite to assess.', 'error');
//       return;
//     }

//     setIsLoading(true);
    
//     setTimeout(() => {
//       const questions = {};
//       selectedPrerequisites.forEach(prereqId => {
//         if (mockAssessmentQuestions[prereqId]) {
//           questions[prereqId] = mockAssessmentQuestions[prereqId];
//         } else {
//           questions[prereqId] = {
//             beginner: [{
//               id: `${prereqId}_b_1`,
//               question: `What is a fundamental concept in ${prereqId.replace('_', ' ')}?`,
//               options: ["Basic Concept A", "Basic Concept B", "Basic Concept C", "Basic Concept D"],
//               correct: 0,
//               explanation: `Basic explanation for ${prereqId.replace('_', ' ')}`,
//               difficulty: "beginner"
//             }],
//             intermediate: [{
//               id: `${prereqId}_i_1`,
//               question: `Which technique is commonly used in ${prereqId.replace('_', ' ')}?`,
//               options: ["Technique A", "Technique B", "Technique C", "Technique D"],
//               correct: 1,
//               explanation: `Intermediate explanation for ${prereqId.replace('_', ' ')}`,
//               difficulty: "intermediate"
//             }],
//             advanced: [{
//               id: `${prereqId}_a_1`,
//               question: `What is an advanced concept in ${prereqId.replace('_', ' ')}?`,
//               options: ["Advanced A", "Advanced B", "Advanced C", "Advanced D"],
//               correct: 2,
//               explanation: `Advanced explanation for ${prereqId.replace('_', ' ')}`,
//               difficulty: "advanced"
//             }]
//           };
//         }
//       });
      
//       setAssessmentQuestions(questions);
//       setIsLoading(false);
//       setCurrentStep(5);
//       showToast('AI assessment questions generated successfully!', 'success');
//     }, 2000);
//   };

//   const startAssessment = (prereqId) => {
//     if (!assessmentQuestions[prereqId]) {
//       showToast('No questions available for this skill.', 'error');
//       return;
//     }
//     setCurrentAssessment(prereqId);
//     setCurrentQuestionIndex(0);
//     setShowAssessment(true);
//     setUserAnswers({});
//     setSelectedAnswers({});
//     setShowExplanations({});
//   };

//   const handleAnswerSelect = (questionId, answerIndex) => {
//     setSelectedAnswers(prev => ({
//       ...prev,
//       [questionId]: answerIndex
//     }));
//     setSaveStatus('unsaved');
    
//     // Show explanation after selection
//     setTimeout(() => {
//       setShowExplanations(prev => ({
//         ...prev,
//         [questionId]: true
//       }));
//     }, 500);
//   };

//   const completePrerequisiteAssessment = () => {
//     const currentQuestions = assessmentQuestions[currentAssessment];
//     const allQuestions = [
//       ...currentQuestions.beginner,
//       ...currentQuestions.intermediate,
//       ...currentQuestions.advanced
//     ];

//     let correctAnswers = 0;
//     const answerDetails = {};

//     allQuestions.forEach(question => {
//       const userAnswer = selectedAnswers[question.id];
//       const isCorrect = userAnswer === question.correct;
//       if (isCorrect) correctAnswers++;
      
//       answerDetails[question.id] = {
//         questionId: question.id,
//         answer: userAnswer,
//         correct: question.correct,
//         isCorrect,
//         explanation: question.explanation,
//         difficulty: question.difficulty
//       };
//     });

//     const score = (correctAnswers / allQuestions.length) * 100;
//     let level = 'Beginner';
//     if (score >= 80) level = 'Advanced';
//     else if (score >= 60) level = 'Intermediate';

//     const difficultyBreakdown = {
//       beginner: { correct: 0, total: 0 },
//       intermediate: { correct: 0, total: 0 },
//       advanced: { correct: 0, total: 0 }
//     };

//     Object.values(answerDetails).forEach(answer => {
//       difficultyBreakdown[answer.difficulty].total++;
//       if (answer.isCorrect) {
//         difficultyBreakdown[answer.difficulty].correct++;
//       }
//     });

//     const result = {
//       prerequisite_id: currentAssessment,
//       score: score,
//       level: level,
//       correct_answers: correctAnswers,
//       total_questions: allQuestions.length,
//       difficulty_breakdown: difficultyBreakdown,
//       completed_at: new Date().toISOString(),
//       answers: answerDetails
//     };

//     setAssessmentResults(prev => ({
//       ...prev,
//       [currentAssessment]: result
//     }));

//     showToast(`Assessment Complete! Score: ${score.toFixed(1)}% - Level: ${level}`, 'success');
//     setShowAssessment(false);
//     setSelectedAnswers({});
//     setShowExplanations({});
//   };

//   const renderStep4 = () => (
//     <div className="step-container">
//       <div className="step-header">
//         <div className="step-header-icon-wrapper">
//           <Target className="step-header-icon target-icon float-animation" />
//           <h1 className="step-title">Choose Your Target Level</h1>
//         </div>
//         <p className="step-subtitle">
//           Current Level: <span className="current-level-text">{userCurrentLevel}</span>
//           <br />
//           Select your desired level for <span className="goal-text">{userGoal}</span>
//         </p>
//       </div>

//       <div className="step-content">
//         <div className="levels-grid">
//           {customLevels.map((level) => (
//             <div
//               key={level.id}
//               className={`level-card cursor-pointer ${
//                 selectedTargetLevel === level.id ? 'selected' : ''
//               }`}
//               onClick={() => handleTargetLevelSelect(level.id)}
//             >
//               <div className="level-card-header">
//                 <div className="level-card-main-content">
//                   <div className="level-card-icon-wrapper">
//                     {level.icon}
//                   </div>
//                   <div className="level-card-text">
//                     <h3 className="level-card-title">
//                       {level.name}
//                       {selectedTargetLevel === level.id && (
//                         <CheckCircle className="level-selected-icon" />
//                       )}
//                     </h3>
//                     <p className="level-card-description">{level.description}</p>
//                     <p className="level-card-meta">{level.experience_years}</p>
//                   </div>
//                   <ChevronRight className={`level-card-chevron ${
//                     selectedTargetLevel === level.id ? 'rotated' : ''
//                   }`} />
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       <div className="step-actions">
//         <div className="step-actions-left">
//           <button className="btn-base btn-secondary">
//             <ArrowLeft className="btn-icon" />
//             Previous Step
//           </button>
//         </div>
//         <div className="step-actions-right">
//           {selectedTargetLevel && (
//             <button
//               onClick={() => setCurrentStep(5)}
//               className="btn-base btn-primary"
//             >
//               Continue to Prerequisites
//               <ArrowRight className="btn-icon" />
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );

//   const renderStep5 = () => (
//     <div className="step-container">
//       <div className="step-header">
//         <div className="step-header-icon-wrapper">
//           <BookOpen className="step-header-icon prerequisites-icon float-animation" />
//           <h1 className="step-title">Select Prerequisites to Assess</h1>
//         </div>
//         <p className="step-subtitle">
//           Choose the skills you want to assess and improve for
//           <span className="selected-level-text">
//             {customLevels.find(l => l.id === selectedTargetLevel)?.name}
//           </span>
//         </p>
//       </div>

//       <div className="step-content">
//         <div className="prerequisites-grid">
//           {prerequisites.map((prereq) => (
//             <div
//               key={prereq.id}
//               className={`prerequisite-card cursor-pointer ${
//                 selectedPrerequisites.includes(prereq.id) ? 'selected' : ''
//               }`}
//               onClick={() => handlePrerequisiteToggle(prereq.id)}
//             >
//               <div className="prerequisite-card-content">
//                 <div className={`premium-checkbox ${
//                   selectedPrerequisites.includes(prereq.id) ? 'checked' : ''
//                 }`}>
//                   {selectedPrerequisites.includes(prereq.id) && (
//                     <Check className="checkbox-check-icon" />
//                   )}
//                 </div>
                
//                 <div className="prerequisite-card-main">
//                   <div className="prerequisite-card-header">
//                     <div className="prerequisite-icon-wrapper">{prereq.icon}</div>
//                     <h3 className="prerequisite-card-title">{prereq.name}</h3>
//                   </div>
//                   <p className="prerequisite-card-description">{prereq.description}</p>
                  
//                   <div className="prerequisite-tags">
//                     {prereq.related_topics?.slice(0, 4).map((topic) => (
//                       <span key={topic} className="prerequisite-tag">
//                         {topic.replace('_', ' ')}
//                       </span>
//                     ))}
//                   </div>
                  
//                   {assessmentResults[prereq.id] && (
//                     <div className="assessment-status">
//                       <CheckCircle className="assessment-status-icon" />
//                       <span className="assessment-status-text">
//                         Assessed: {assessmentResults[prereq.id].score.toFixed(1)}% ({assessmentResults[prereq.id].level})
//                       </span>
//                     </div>
//                   )}
//                 </div>
                
//                 <span className={`importance-badge ${
//                   prereq.importance === 'Critical' ? 'critical' :
//                   prereq.importance === 'Important' ? 'important' : 'normal'
//                 }`}>
//                   {prereq.importance}
//                 </span>
//               </div>
//             </div>
//           ))}
//         </div>

//         {selectedPrerequisites.length > 0 && (
//           <div className="selected-prerequisites-card">
//             <div className="selected-prerequisites-header">
//               <h4 className="selected-prerequisites-title">
//                 Selected Prerequisites ({selectedPrerequisites.length})
//               </h4>
//               <button
//                 onClick={() => setSelectedPrerequisites([])}
//                 className="clear-all-button micro-bounce"
//               >
//                 Clear All
//               </button>
//             </div>
//             <div className="selected-prerequisites-list">
//               {selectedPrerequisites.map(prereqId => {
//                 const prereq = prerequisites.find(p => p.id === prereqId);
//                 return (
//                   <span key={prereqId} className="selected-prerequisite-tag">
//                     {prereq?.name}
//                     <X 
//                       className="remove-prerequisite-icon"
//                       onClick={(e) => {
//                         e.stopPropagation();
//                         handlePrerequisiteToggle(prereqId);
//                       }}
//                     />
//                   </span>
//                 );
//               })}
//             </div>
//           </div>
//         )}

//         {selectedPrerequisites.length > 0 && (
//           <div className="generate-questions-wrapper">
//             <button
//               onClick={generateAssessmentQuestions}
//               disabled={isLoading}
//               className={`btn-base btn-success ${isLoading ? 'disabled' : ''}`}
//             >
//               {isLoading ? (
//                 <>
//                   <div className="loading-spinner"></div>
//                   Generating AI Questions...
//                 </>
//               ) : (
//                 <>
//                   Generate Assessment Questions
//                   <Brain className="btn-icon float-animation" />
//                 </>
//               )}
//             </button>
//           </div>
//         )}

//         {Object.keys(assessmentQuestions).length > 0 && (
//           <div className="assessment-ready-card">
//             <h3 className="assessment-ready-title">
//               <Brain className="assessment-ready-icon float-animation" />
//               AI-Generated Assessments Ready
//             </h3>
//             <div className="assessment-items-grid">
//               {selectedPrerequisites.map(prereqId => {
//                 const prereq = prerequisites.find(p => p.id === prereqId);
//                 const hasResult = assessmentResults[prereqId];
//                 const questionsCount = assessmentQuestions[prereqId] ? 
//                   Object.values(assessmentQuestions[prereqId]).flat().length : 0;

//                 return (
//                   <div key={prereqId} className="assessment-item-card">
//                     <div className="assessment-item-content">
//                       <div className="assessment-item-header">
//                         <div className="assessment-item-icon-wrapper">{prereq?.icon}</div>
//                         <span className="assessment-item-title">{prereq?.name}</span>
//                         {hasResult && (
//                           <span className="assessment-completed-badge">
//                             Completed
//                           </span>
//                         )}
//                       </div>
//                       <div className="assessment-item-meta">
//                         <span className="assessment-meta-item">
//                           <Clock className="assessment-meta-icon" />
//                           ~{questionsCount * 2} min
//                         </span>
//                         <span className="assessment-meta-item">
//                           <BarChart3 className="assessment-meta-icon" />
//                           {questionsCount} questions
//                         </span>
//                       </div>
//                       {hasResult && (
//                         <div className="assessment-result-text">
//                           Score: {hasResult.score.toFixed(1)}% • Level: {hasResult.level}
//                         </div>
//                       )}
//                     </div>
//                     <button
//                       onClick={() => startAssessment(prereqId)}
//                       className={`btn-base ${hasResult ? 'btn-secondary' : 'btn-primary'}`}
//                     >
//                       {hasResult ? (
//                         <>
//                           <RotateCcw className="btn-icon" />
//                           Retake
//                         </>
//                       ) : (
//                         <>
//                           <Play className="btn-icon" />
//                           Start Assessment
//                         </>
//                       )}
//                     </button>
//                   </div>
//                 );
//               })}
//             </div>

//             {Object.keys(assessmentResults).length > 0 && (
//               <div className="assessment-progress-card">
//                 <h4 className="assessment-progress-title">Assessment Progress</h4>
//                 <div className="assessment-progress-info">
//                   <span className="assessment-progress-text">
//                     Completed: {Object.keys(assessmentResults).length} / {selectedPrerequisites.length}
//                   </span>
//                   <div className="question-progress-bar">
//                     <div 
//                       className="question-progress-fill"
//                       style={{ 
//                         width: `${(Object.keys(assessmentResults).length / selectedPrerequisites.length) * 100}%` 
//                       }}
//                     />
//                   </div>
//                 </div>
                
//                 {Object.keys(assessmentResults).length === selectedPrerequisites.length && (
//                   <div className="all-assessments-complete">
//                     <div className="completion-content">
//                       <CheckCircle className="completion-icon" />
//                       <p className="completion-title">All Assessments Complete!</p>
//                       <p className="completion-subtitle">
//                         Average Score: {(
//                           Object.values(assessmentResults).reduce((sum, result) => sum + result.score, 0) / 
//                           Object.values(assessmentResults).length
//                         ).toFixed(1)}%
//                       </p>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             )}
//           </div>
//         )}
//       </div>

//       <div className="step-actions">
//         <div className="step-actions-left">
//           <button
//             onClick={() => setCurrentStep(4)}
//             className="btn-base btn-secondary"
//           >
//             <ArrowLeft className="btn-icon" />
//             Back to Level Selection
//           </button>
//         </div>
//         <div className="step-actions-right">
//           {Object.keys(assessmentResults).length === selectedPrerequisites.length && 
//            selectedPrerequisites.length > 0 && (
//             <button
//               onClick={() => setShowResults(true)}
//               className="btn-base btn-success"
//             >
//               View Complete Results
//               <ArrowRight className="btn-icon" />
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );

//   const renderAssessment = () => {
//     const currentQuestions = assessmentQuestions[currentAssessment];
//     if (!currentQuestions) return null;

//     const allQuestions = [
//       ...currentQuestions.beginner,
//       ...currentQuestions.intermediate,
//       ...currentQuestions.advanced
//     ];
    
//     const currentQuestion = allQuestions[currentQuestionIndex];
//     const prereqName = prerequisites.find(p => p.id === currentAssessment)?.name;
//     const totalAnswered = Object.keys(selectedAnswers).length;

//     return (
//       <div className="question-container">
//         <div className="question-progress">
//           <div className="question-header-wrapper">
//             <h2 className="question-header-title">
//               <Brain className="question-header-icon float-animation" />
//               Assessment: {prereqName}
//             </h2>
//             <div className="question-progress-info">
//               <span className="question-progress-text">
//                 Question {currentQuestionIndex + 1} of {allQuestions.length}
//               </span>
//               <div className={`question-difficulty-badge ${currentQuestion.difficulty}`}>
//                 {currentQuestion.difficulty} Level
//               </div>
//             </div>
//           </div>
          
//           <div className="question-progress-bar">
//             <div 
//               className="question-progress-fill"
//               style={{ width: `${((currentQuestionIndex + 1) / allQuestions.length) * 100}%` }}
//             />
//           </div>
//         </div>

//         <div className="question-card">
//           <div className={`question-difficulty-indicator ${currentQuestion.difficulty}`}>
//             {currentQuestion.difficulty}
//           </div>
          
//           <div className="question-header">
//             <div className={`question-number ${currentQuestion.difficulty}`}>
//               {currentQuestionIndex + 1}
//             </div>
//             <h3 className="question-text">
//               {currentQuestion.question}
//             </h3>
//           </div>
          
//           <div className="answer-options">
//             {currentQuestion.options.map((option, index) => (
//               <div key={index}>
//                 <button
//                   onClick={() => handleAnswerSelect(currentQuestion.id, index)}
//                   className={`answer-option ${
//                     selectedAnswers[currentQuestion.id] === index ? 'selected' : ''
//                   }`}
//                 >
//                   <div className="answer-content">
//                     <div className="answer-letter">
//                       {String.fromCharCode(65 + index)}
//                     </div>
//                     <span className="answer-text">
//                       {option}
//                     </span>
//                   </div>
//                 </button>
                
//                 {showExplanations[currentQuestion.id] && selectedAnswers[currentQuestion.id] === index && (
//                   <div className="answer-explanation show">
//                     <div className="answer-explanation-text">
//                       <strong>Explanation:</strong> {currentQuestion.explanation}
//                     </div>
//                   </div>
//                 )}
//               </div>
//             ))}
//           </div>

//           <div className="save-clear-container">
//             <div className="save-status-wrapper">
//               <div className={`save-status ${saveStatus}`}>
//                 {saveStatus === 'saving' ? (
//                   <>
//                     <div className="loading-spinner save-spinner"></div>
//                     Saving...
//                   </>
//                 ) : saveStatus === 'saved' ? (
//                   <>
//                     <Check className="save-status-icon saved" />
//                     Saved
//                   </>
//                 ) : (
//                   <>
//                     <Clock className="save-status-icon unsaved" />
//                     Unsaved changes
//                   </>
//                 )}
//               </div>
//             </div>
            
//             <div className="save-clear-buttons">
//               <button onClick={handleSaveProgress} className="btn-save">
//                 <Save className="btn-icon" />
//                 Save Progress
//               </button>
//               <button onClick={handleClearAnswers} className="btn-clear">
//                 <RotateCcw className="btn-icon" />
//                 Clear
//               </button>
//             </div>

//             {autoSaveEnabled && (
//               <div className="auto-save-indicator">
//                 <div className="auto-save-dot"></div>
//                 Auto-save enabled
//               </div>
//             )}
//           </div>
//         </div>

//         <div className="step-actions">
//           <div className="step-actions-left">
//             <button
//               onClick={() => setShowAssessment(false)}
//               className="btn-base btn-secondary"
//             >
//               <ArrowLeft className="btn-icon" />
//               Back to Prerequisites
//             </button>
//           </div>
          
//           <div className="step-actions-right">
//             <div className="assessment-navigation">
//               <div className="answers-count">
//                 {totalAnswered} of {allQuestions.length} answered
//               </div>
              
//               {currentQuestionIndex > 0 && (
//                 <button
//                   onClick={() => setCurrentQuestionIndex(prev => prev - 1)}
//                   className="btn-base btn-secondary"
//                 >
//                   <ArrowLeft className="btn-icon" />
//                   Previous
//                 </button>
//               )}
              
//               {currentQuestionIndex < allQuestions.length - 1 ? (
//                 <button
//                   onClick={() => setCurrentQuestionIndex(prev => prev + 1)}
//                   className={`btn-base btn-primary ${!selectedAnswers[currentQuestion.id] ? 'disabled' : ''}`}
//                   disabled={!selectedAnswers[currentQuestion.id]}
//                 >
//                   Next
//                   <ArrowRight className="btn-icon" />
//                 </button>
//               ) : (
//                 <button
//                   onClick={completePrerequisiteAssessment}
//                   disabled={totalAnswered < allQuestions.length}
//                   className={`btn-base btn-success ${totalAnswered < allQuestions.length ? 'disabled' : ''}`}
//                 >
//                   Complete Assessment
//                   <CheckCircle className="btn-icon" />
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   const renderResults = () => {
//     const totalAssessments = Object.keys(assessmentResults).length;
//     const overallScore = totalAssessments > 0 ? 
//       Object.values(assessmentResults).reduce((sum, result) => sum + result.score, 0) / totalAssessments : 0;
    
//     const skillLevels = {
//       'Beginner': Object.values(assessmentResults).filter(r => r.level === 'Beginner').length,
//       'Intermediate': Object.values(assessmentResults).filter(r => r.level === 'Intermediate').length,
//       'Advanced': Object.values(assessmentResults).filter(r => r.level === 'Advanced').length
//     };

//     return (
//       <div className="results-container">
//         <div className="results-hero">
//           <div className="results-hero-header">
//             <Award className="results-hero-icon float-animation" />
//             <h1 className="step-title">Assessment Results</h1>
//           </div>
//           <p className="step-subtitle">
//             Complete analysis of your skills for <span className="results-goal-text">{userGoal}</span>
//           </p>
//         </div>

//         {/* Overall Score Card */}
//         <div className="overall-score-card">
//           <div className="overall-score-content">
//             <div className="overall-score-display">
//               {overallScore.toFixed(1)}%
//             </div>
//             <div className="overall-score-label">Overall Score</div>
            
//             <div className="score-stats">
//               <div className="score-stat">
//                 <div className="score-stat-value">{totalAssessments}</div>
//                 <div className="score-stat-label">Skills Assessed</div>
//               </div>
//               <div className="score-stat">
//                 <div className="score-stat-value advanced">{skillLevels.Advanced}</div>
//                 <div className="score-stat-label">Advanced</div>
//               </div>
//               <div className="score-stat">
//                 <div className="score-stat-value intermediate">{skillLevels.Intermediate}</div>
//                 <div className="score-stat-label">Intermediate</div>
//               </div>
//               <div className="score-stat">
//                 <div className="score-stat-value beginner">{skillLevels.Beginner}</div>
//                 <div className="score-stat-label">Beginner</div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Individual Skill Results */}
//         <div className="skill-analysis-grid">
//           <h3 className="skill-analysis-header">
//             <BarChart3 className="skill-analysis-header-icon" />
//             Detailed Skill Analysis
//           </h3>
          
//           {Object.entries(assessmentResults).map(([prereqId, result]) => {
//             const prereq = prerequisites.find(p => p.id === prereqId);
//             return (
//               <div key={prereqId} className={`skill-analysis-card ${result.level.toLowerCase()}`}>
//                 <div className="skill-analysis-header">
//                   <div className="skill-analysis-info">
//                     <div className="skill-analysis-title-wrapper">
//                       <div className="skill-analysis-icon-wrapper">{prereq?.icon}</div>
//                       <h4 className="skill-analysis-title">{prereq?.name}</h4>
//                     </div>
//                     <p className="skill-analysis-description">{prereq?.description}</p>
//                   </div>
//                   <div className="skill-analysis-score">
//                     <div className="skill-score-value">{result.score.toFixed(1)}%</div>
//                     <div className={`skill-level-badge ${result.level.toLowerCase()}`}>
//                       {result.level}
//                     </div>
//                   </div>
//                 </div>
                
//                 {/* Progress Bar */}
//                 <div className="skill-progress-section">
//                   <div className="skill-progress-bar">
//                     <div 
//                       className={`skill-progress-fill ${result.level.toLowerCase()}`}
//                       style={{ width: `${result.score}%` }}
//                     />
//                   </div>
//                 </div>

//                 {/* Difficulty Breakdown */}
//                 <div className="difficulty-breakdown">
//                   {Object.entries(result.difficulty_breakdown || {}).map(([difficulty, stats]) => {
//                     const percentage = stats.total > 0 ? (stats.correct / stats.total) * 100 : 0;
//                     return (
//                       <div key={difficulty} className="difficulty-stat">
//                         <div className={`difficulty-stat-label ${difficulty}`}>
//                           {difficulty}
//                         </div>
//                         <div className="difficulty-stat-value">{percentage.toFixed(0)}%</div>
//                         <div className="difficulty-stat-fraction">{stats.correct}/{stats.total}</div>
//                       </div>
//                     );
//                   })}
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//         {/* Recommendations */}
//         <div className="recommendations-card">
//           <div className="recommendations-header">
//             <TrendingUp className="recommendations-header-icon" />
//             <h3 className="recommendations-title">Next Steps & Recommendations</h3>
//           </div>
          
//           <div className="recommendations-list">
//             {overallScore < 60 && (
//               <div className="recommendation-item">
//                 <div className="recommendation-icon critical"></div>
//                 <p className="recommendation-text">
//                   Focus on strengthening fundamental concepts in your weaker areas before moving to advanced topics.
//                 </p>
//               </div>
//             )}
            
//             {skillLevels.Beginner > 0 && (
//               <div className="recommendation-item">
//                 <div className="recommendation-icon important"></div>
//                 <p className="recommendation-text">
//                   Consider taking structured courses or tutorials for skills where you scored at beginner level.
//                 </p>
//               </div>
//             )}
            
//             {skillLevels.Advanced > 0 && (
//               <div className="recommendation-item">
//                 <div className="recommendation-icon success"></div>
//                 <p className="recommendation-text">
//                   Strong performance on advanced skills! Consider mentoring others or contributing to open-source projects.
//                 </p>
//               </div>
//             )}
            
//             <div className="recommendation-item">
//               <div className="recommendation-icon info"></div>
//               <p className="recommendation-text">
//                 Practice with real-world projects to apply your knowledge and gain hands-on experience.
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Action Buttons */}
//         <div className="step-actions">
//           <div className="step-actions-left">
//             <button
//               onClick={() => setShowResults(false)}
//               className="btn-base btn-secondary"
//             >
//               <ArrowLeft className="btn-icon" />
//               Back to Assessment
//             </button>
//           </div>
//           <div className="step-actions-right">
//             <button
//               onClick={() => {
//                 setShowResults(false);
//                 setCurrentStep(4);
//                 setSelectedPrerequisites([]);
//                 setAssessmentResults({});
//                 setAssessmentQuestions({});
//               }}
//               className="btn-base btn-primary"
//             >
//               <RotateCcw className="btn-icon" />
//               Start New Assessment
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   return (
//     <div className="skills-container">
//       <div className="skills-wrapper">
//         {/* Progress Steps */}
//         {!showResults && (
//           <div className="progress-step">
//             <div className="progress-step-container">
//               <div className="progress-step-item">
//                 <div className={`progress-step-circle ${currentStep >= 4 ? 'completed' : 'inactive'}`}>
//                   4
//                 </div>
//                 <span className="progress-step-label">Target Level</span>
//               </div>
//               <div className={`progress-connector ${currentStep >= 5 ? 'active' : ''}`}></div>
//               <div className="progress-step-item">
//                 <div className={`progress-step-circle ${currentStep >= 5 ? 'completed' : 'inactive'}`}>
//                   5
//                 </div>
//                 <span className="progress-step-label">Prerequisites & Assessment</span>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Main Content */}
//         {showResults ? renderResults() : 
//          showAssessment ? renderAssessment() : (
//           currentStep === 4 ? renderStep4() : renderStep5()
//         )}
//       </div>
//     </div>
//   );
// };

// export default Skills;













// import React, { useState, useEffect } from 'react';
// import { 
//   ChevronRight, CheckCircle, AlertCircle, BookOpen, Target, Brain, Check, X, 
//   Clock, Award, TrendingUp, BarChart3, Save, RotateCcw, ArrowLeft, ArrowRight,
//   Star, Zap, Shield, Users, Play, Pause
// } from 'lucide-react';
// import '../assets/style_skills.css';

// const Skills = () => {
//   const [currentStep, setCurrentStep] = useState(4);
//   const [userGoal, setUserGoal] = useState('Data Scientist');
//   const [userCurrentLevel, setUserCurrentLevel] = useState('Mid-Level Data Scientist');
//   const [customLevels, setCustomLevels] = useState([]);
//   const [selectedTargetLevel, setSelectedTargetLevel] = useState('');
//   const [prerequisites, setPrerequisites] = useState([]);
//   const [selectedPrerequisites, setSelectedPrerequisites] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [assessmentQuestions, setAssessmentQuestions] = useState({});
//   const [showAssessment, setShowAssessment] = useState(false);
//   const [currentAssessment, setCurrentAssessment] = useState('');
//   const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
//   const [userAnswers, setUserAnswers] = useState({});
//   const [assessmentResults, setAssessmentResults] = useState({});
//   const [showResults, setShowResults] = useState(false);
//   const [selectedAnswers, setSelectedAnswers] = useState({});
//   const [showExplanations, setShowExplanations] = useState({});
//   const [saveStatus, setSaveStatus] = useState('saved');
//   const [autoSaveEnabled, setAutoSaveEnabled] = useState(true);
//   const [apiSessionId, setApiSessionId] = useState('');

//   // API Base URL
//   const API_BASE_URL = 'http://localhost:8000';

//   // Mock data (enhanced structure)
//   const mockCustomLevels = [
//     {
//       id: 'junior_ds',
//       name: 'Junior Data Scientist',
//       description: 'Entry-level position focusing on data analysis and basic modeling under supervision',
//       experience_years: '0-2 years',
//       icon: <Users className="level-icon" />
//     },
//     {
//       id: 'mid_ds',
//       name: 'Mid-Level Data Scientist',
//       description: 'Independent work on data projects with moderate complexity and some mentoring responsibilities',
//       experience_years: '2-4 years',
//       icon: <Star className="level-icon" />
//     },
//     {
//       id: 'senior_ds',
//       name: 'Senior Data Scientist',
//       description: 'Lead complex projects, mentor teams, and drive strategic data initiatives',
//       experience_years: '4-7 years',
//       icon: <Shield className="level-icon" />
//     },
//     {
//       id: 'lead_ds',
//       name: 'Lead Data Scientist',
//       description: 'Manage multiple projects, lead cross-functional teams, and set technical direction',
//       experience_years: '7-10 years',
//       icon: <Zap className="level-icon" />
//     },
//     {
//       id: 'principal_ds',
//       name: 'Principal Data Scientist',
//       description: 'Strategic leadership, architecture decisions, and organization-wide impact',
//       experience_years: '10+ years',
//       icon: <Award className="level-icon" />
//     }
//   ];

//   // API Service Functions
//   const apiService = {
//     // Generate questions from backend
//     generateAssessmentQuestions: async (prerequisiteIds) => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/api/generate-questions`, {
//           method: 'POST',
//           headers: {
//             'Content-Type': 'application/json',
//           },
//           body: JSON.stringify({
//             prerequisite_ids: prerequisiteIds,
//             questions_per_skill: 3, // 3 questions per difficulty level
//             include_all_levels: true // Get beginner, intermediate, advanced questions
//           })
//         });

//         if (!response.ok) {
//           throw new Error(`API error: ${response.status}`);
//         }

//         const data = await response.json();
//         return data;
//       } catch (error) {
//         console.error('Error generating questions:', error);
//         throw error;
//       }
//     },

//     // Submit assessment and get results
//     submitAssessment: async (sessionId, answers) => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/api/submit-assessment`, {
//           method: 'POST',
//           headers: {
//             'Content-Type': 'application/json',
//           },
//           body: JSON.stringify({
//             test_id: sessionId,
//             answers: answers
//           })
//         });

//         if (!response.ok) {
//           throw new Error(`API error: ${response.status}`);
//         }

//         return await response.json();
//       } catch (error) {
//         console.error('Error submitting assessment:', error);
//         throw error;
//       }
//     },

//     // Create mock test (alternative approach)
//     createMockTest: async (prerequisiteIds) => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/api/create-mock-test`, {
//           method: 'POST',
//           headers: {
//             'Content-Type': 'application/json',
//           },
//           body: JSON.stringify({
//             prerequisite_ids: prerequisiteIds,
//             questions_per_skill: 9, // 3 per difficulty level
//             difficulty_level: null // Mixed difficulties
//           })
//         });

//         if (!response.ok) {
//           throw new Error(`API error: ${response.status}`);
//         }

//         return await response.json();
//       } catch (error) {
//         console.error('Error creating mock test:', error);
//         throw error;
//       }
//     }
//   };

//   // Transform API response to frontend format
//   const transformApiQuestions = (apiResponse) => {
//     const transformed = {};
    
//     if (apiResponse.questions) {
//       // Format for generate-questions endpoint
//       Object.entries(apiResponse.questions).forEach(([prereqId, difficultyQuestions]) => {
//         transformed[prereqId] = {
//           beginner: difficultyQuestions.beginner || [],
//           intermediate: difficultyQuestions.intermediate || [],
//           advanced: difficultyQuestions.advanced || []
//         };
//       });
//     } else if (apiResponse.questions) {
//       // Format for create-mock-test endpoint (mixed questions)
//       const questionsByPrereq = {};
      
//       apiResponse.questions.forEach(question => {
//         const prereqId = question.skill_area;
//         if (!questionsByPrereq[prereqId]) {
//           questionsByPrereq[prereqId] = { beginner: [], intermediate: [], advanced: [] };
//         }
        
//         questionsByPrereq[prereqId][question.difficulty].push(question);
//       });
      
//       return questionsByPrereq;
//     }
    
//     return transformed;
//   };

//   useEffect(() => {
//     setCustomLevels(mockCustomLevels);
//     // In a real app, you'd fetch prerequisites from the API
//     setPrerequisites([
//       {
//         id: 'python',
//         name: 'Python Programming',
//         description: 'Programming fundamentals and data manipulation with Python',
//         importance: 'Critical',
//         related_topics: ['pandas', 'numpy', 'matplotlib', 'scikit-learn'],
//         icon: <Brain className="prerequisite-icon" />
//       },
//       {
//         id: 'statistics',
//         name: 'Statistical Learning',
//         description: 'Statistical concepts, hypothesis testing, and probability theory',
//         importance: 'Critical',
//         related_topics: ['descriptive_stats', 'inferential_stats', 'hypothesis_testing', 'regression'],
//         icon: <BarChart3 className="prerequisite-icon" />
//       },
//       {
//         id: 'machine_learning',
//         name: 'Machine Learning',
//         description: 'Supervised and unsupervised learning algorithms and techniques',
//         importance: 'Critical',
//         related_topics: ['supervised_learning', 'unsupervised_learning', 'model_evaluation', 'feature_engineering'],
//         icon: <Brain className="prerequisite-icon" />
//       },
//       {
//         id: 'data_visualization',
//         name: 'Data Visualization',
//         description: 'Creating meaningful charts, graphs, and dashboards',
//         importance: 'Important',
//         related_topics: ['matplotlib', 'seaborn', 'plotly', 'tableau'],
//         icon: <BarChart3 className="prerequisite-icon" />
//       },
//       {
//         id: 'sql',
//         name: 'SQL & Databases',
//         description: 'Database querying, joins, and data extraction techniques',
//         importance: 'Important',
//         related_topics: ['joins', 'aggregations', 'subqueries', 'database_design'],
//         icon: <Brain className="prerequisite-icon" />
//       }
//     ]);
//   }, []);

//   // Auto-save functionality
//   useEffect(() => {
//     if (autoSaveEnabled && Object.keys(selectedAnswers).length > 0) {
//       setSaveStatus('saving');
//       const timer = setTimeout(() => {
//         setSaveStatus('saved');
//       }, 1000);
//       return () => clearTimeout(timer);
//     }
//   }, [selectedAnswers, autoSaveEnabled]);

//   const showToast = (message, type = 'info') => {
//     console.log(`${type.toUpperCase()}: ${message}`);
//   };

//   const handleSaveProgress = () => {
//     setSaveStatus('saving');
//     setTimeout(() => {
//       setSaveStatus('saved');
//       showToast('Progress saved successfully!', 'success');
//     }, 800);
//   };

//   const handleClearAnswers = () => {
//     setSelectedAnswers({});
//     setShowExplanations({});
//     setSaveStatus('saved');
//     showToast('All answers cleared', 'info');
//   };

//   const handleTargetLevelSelect = (levelId) => {
//     setSelectedTargetLevel(levelId);
//     const currentLevelIndex = mockCustomLevels.findIndex(l => l.name === userCurrentLevel);
//     const targetLevelIndex = mockCustomLevels.findIndex(l => l.id === levelId);

//     if (targetLevelIndex <= currentLevelIndex) {
//       showToast(
//         targetLevelIndex === currentLevelIndex
//           ? 'You are already at this level. Consider aiming higher!'
//           : 'This level is below your current level. Consider a more advanced goal.',
//         'warning'
//       );
//     }
//   };

//   const handlePrerequisiteToggle = (prereqId) => {
//     setSelectedPrerequisites(prev => {
//       const newSelection = prev.includes(prereqId)
//         ? prev.filter(id => id !== prereqId)
//         : [...prev, prereqId];
      
//       const criticalMissing = prerequisites
//         .filter(p => p.importance === 'Critical' && !newSelection.includes(p.id))
//         .map(p => p.name);
      
//       if (criticalMissing.length > 0 && newSelection.length > 0) {
//         showToast(
//           `Consider including critical skills: ${criticalMissing.join(', ')}`,
//           'warning'
//         );
//       }
      
//       return newSelection;
//     });
//   };

//   const generateAssessmentQuestions = async () => {
//     if (selectedPrerequisites.length === 0) {
//       showToast('Please select at least one prerequisite to assess.', 'error');
//       return;
//     }

//     setIsLoading(true);
    
//     try {
//       // Use the API to generate questions
//       const apiResponse = await apiService.generateAssessmentQuestions(selectedPrerequisites);
      
//       // Transform API response to frontend format
//       const transformedQuestions = transformApiQuestions(apiResponse);
      
//       setAssessmentQuestions(transformedQuestions);
//       setApiSessionId(apiResponse.session_id);
      
//       setIsLoading(false);
//       setCurrentStep(5);
//       showToast('AI assessment questions generated successfully!', 'success');
      
//     } catch (error) {
//       setIsLoading(false);
//       showToast('Failed to generate questions. Using fallback questions.', 'error');
      
//       // Fallback to mock questions
//       setTimeout(() => {
//         const fallbackQuestions = {};
//         selectedPrerequisites.forEach(prereqId => {
//           fallbackQuestions[prereqId] = {
//             beginner: [
//               {
//                 id: `${prereqId}_b_1`,
//                 question: `What is a fundamental concept in ${prereqId.replace('_', ' ')}?`,
//                 options: ["Basic Concept A", "Basic Concept B", "Basic Concept C", "Basic Concept D"],
//                 correct: 0,
//                 explanation: `Basic explanation for ${prereqId.replace('_', ' ')}`,
//                 difficulty: "beginner"
//               }
//             ],
//             intermediate: [
//               {
//                 id: `${prereqId}_i_1`,
//                 question: `Which technique is commonly used in ${prereqId.replace('_', ' ')}?`,
//                 options: ["Technique A", "Technique B", "Technique C", "Technique D"],
//                 correct: 1,
//                 explanation: `Intermediate explanation for ${prereqId.replace('_', ' ')}`,
//                 difficulty: "intermediate"
//               }
//             ],
//             advanced: [
//               {
//                 id: `${prereqId}_a_1`,
//                 question: `What is an advanced concept in ${prereqId.replace('_', ' ')}?`,
//                 options: ["Advanced A", "Advanced B", "Advanced C", "Advanced D"],
//                 correct: 2,
//                 explanation: `Advanced explanation for ${prereqId.replace('_', ' ')}`,
//                 difficulty: "advanced"
//               }
//             ]
//           };
//         });
        
//         setAssessmentQuestions(fallbackQuestions);
//         setCurrentStep(5);
//         showToast('Fallback questions loaded', 'info');
//       }, 1000);
//     }
//   };

//   const startAssessment = (prereqId) => {
//     if (!assessmentQuestions[prereqId]) {
//       showToast('No questions available for this skill.', 'error');
//       return;
//     }
//     setCurrentAssessment(prereqId);
//     setCurrentQuestionIndex(0);
//     setShowAssessment(true);
//     setUserAnswers({});
//     setSelectedAnswers({});
//     setShowExplanations({});
//   };

//   const handleAnswerSelect = (questionId, answerIndex) => {
//     setSelectedAnswers(prev => ({
//       ...prev,
//       [questionId]: answerIndex
//     }));
//     setSaveStatus('unsaved');
    
//     setTimeout(() => {
//       setShowExplanations(prev => ({
//         ...prev,
//         [questionId]: true
//       }));
//     }, 500);
//   };

//   const completePrerequisiteAssessment = async () => {
//     const currentQuestions = assessmentQuestions[currentAssessment];
//     const allQuestions = [
//       ...(currentQuestions.beginner || []),
//       ...(currentQuestions.intermediate || []),
//       ...(currentQuestions.advanced || [])
//     ];

//     let correctAnswers = 0;
//     const answerDetails = {};

//     allQuestions.forEach(question => {
//       const userAnswer = selectedAnswers[question.id];
//       const isCorrect = userAnswer === question.correct;
//       if (isCorrect) correctAnswers++;
      
//       answerDetails[question.id] = {
//         questionId: question.id,
//         answer: userAnswer,
//         correct: question.correct,
//         isCorrect,
//         explanation: question.explanation,
//         difficulty: question.difficulty
//       };
//     });

//     const score = (correctAnswers / allQuestions.length) * 100;
//     let level = 'Beginner';
//     if (score >= 80) level = 'Advanced';
//     else if (score >= 60) level = 'Intermediate';

//     const difficultyBreakdown = {
//       beginner: { correct: 0, total: 0 },
//       intermediate: { correct: 0, total: 0 },
//       advanced: { correct: 0, total: 0 }
//     };

//     Object.values(answerDetails).forEach(answer => {
//       if (answer.difficulty && difficultyBreakdown[answer.difficulty]) {
//         difficultyBreakdown[answer.difficulty].total++;
//         if (answer.isCorrect) {
//           difficultyBreakdown[answer.difficulty].correct++;
//         }
//       }
//     });

//     const result = {
//       prerequisite_id: currentAssessment,
//       score: score,
//       level: level,
//       correct_answers: correctAnswers,
//       total_questions: allQuestions.length,
//       difficulty_breakdown: difficultyBreakdown,
//       completed_at: new Date().toISOString(),
//       answers: answerDetails
//     };

//     setAssessmentResults(prev => ({
//       ...prev,
//       [currentAssessment]: result
//     }));

//     // If using API session, submit results to backend
//     if (apiSessionId) {
//       try {
//         await apiService.submitAssessment(apiSessionId, selectedAnswers);
//         showToast('Results saved to server!', 'success');
//       } catch (error) {
//         showToast('Failed to save results to server', 'error');
//       }
//     }

//     showToast(`Assessment Complete! Score: ${score.toFixed(1)}% - Level: ${level}`, 'success');
//     setShowAssessment(false);
//     setSelectedAnswers({});
//     setShowExplanations({});
//   };

//   // Navigation between difficulty levels
//   const navigateToDifficultySection = (difficulty) => {
//     const currentQuestions = assessmentQuestions[currentAssessment];
//     let startIndex = 0;
    
//     if (difficulty === 'intermediate') {
//       startIndex = (currentQuestions.beginner || []).length;
//     } else if (difficulty === 'advanced') {
//       startIndex = (currentQuestions.beginner || []).length + (currentQuestions.intermediate || []).length;
//     }
    
//     setCurrentQuestionIndex(startIndex);
//   };

//   // Get current difficulty section
//   const getCurrentDifficulty = () => {
//     const currentQuestions = assessmentQuestions[currentAssessment];
//     const beginnerCount = (currentQuestions.beginner || []).length;
//     const intermediateCount = (currentQuestions.intermediate || []).length;
    
//     if (currentQuestionIndex < beginnerCount) return 'beginner';
//     if (currentQuestionIndex < beginnerCount + intermediateCount) return 'intermediate';
//     return 'advanced';
//   };

//   // Render Step 4 (Target Level Selection) - Same as before
//   const renderStep4 = () => (
//     <div className="step-container">
//       <div className="step-header">
//         <div className="step-header-icon-wrapper">
//           <Target className="step-header-icon target-icon float-animation" />
//           <h1 className="step-title">Choose Your Target Level</h1>
//         </div>
//         <p className="step-subtitle">
//           Current Level: <span className="current-level-text">{userCurrentLevel}</span>
//           <br />
//           Select your desired level for <span className="goal-text">{userGoal}</span>
//         </p>
//       </div>

//       <div className="step-content">
//         <div className="levels-grid">
//           {customLevels.map((level) => (
//             <div
//               key={level.id}
//               className={`level-card cursor-pointer ${
//                 selectedTargetLevel === level.id ? 'selected' : ''
//               }`}
//               onClick={() => handleTargetLevelSelect(level.id)}
//             >
//               <div className="level-card-header">
//                 <div className="level-card-main-content">
//                   <div className="level-card-icon-wrapper">
//                     {level.icon}
//                   </div>
//                   <div className="level-card-text">
//                     <h3 className="level-card-title">
//                       {level.name}
//                       {selectedTargetLevel === level.id && (
//                         <CheckCircle className="level-selected-icon" />
//                       )}
//                     </h3>
//                     <p className="level-card-description">{level.description}</p>
//                     <p className="level-card-meta">{level.experience_years}</p>
//                   </div>
//                   <ChevronRight className={`level-card-chevron ${
//                     selectedTargetLevel === level.id ? 'rotated' : ''
//                   }`} />
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       <div className="step-actions">
//         <div className="step-actions-left">
//           <button className="btn-base btn-secondary">
//             <ArrowLeft className="btn-icon" />
//             Previous Step
//           </button>
//         </div>
//         <div className="step-actions-right">
//           {selectedTargetLevel && (
//             <button
//               onClick={() => setCurrentStep(5)}
//               className="btn-base btn-primary"
//             >
//               Continue to Prerequisites
//               <ArrowRight className="btn-icon" />
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );

//   // Render Step 5 (Prerequisites) - Same structure but with API integration
//   const renderStep5 = () => (
//   <div className="step-container">
//     <div className="step-header">
//       <div className="step-header-icon-wrapper">
//         <BookOpen className="step-header-icon prerequisites-icon float-animation" />
//         <h1 className="step-title">Select Prerequisites to Assess</h1>
//       </div>
//       <p className="step-subtitle">
//         Choose the skills you want to assess and improve for
//         <span className="selected-level-text">
//           {customLevels.find(l => l.id === selectedTargetLevel)?.name}
//         </span>
//       </p>
//     </div>

//     <div className="step-content">
//       <div className="prerequisites-grid">
//         {prerequisites.map((prereq) => (
//           <div
//             key={prereq.id}
//             className={`prerequisite-card cursor-pointer ${
//               selectedPrerequisites.includes(prereq.id) ? 'selected' : ''
//             }`}
//             onClick={() => handlePrerequisiteToggle(prereq.id)}
//           >
//             <div className="prerequisite-card-content">
//               <div className={`premium-checkbox ${
//                 selectedPrerequisites.includes(prereq.id) ? 'checked' : ''
//               }`}>
//                 {selectedPrerequisites.includes(prereq.id) && (
//                   <Check className="checkbox-check-icon" />
//                 )}
//               </div>
              
//               <div className="prerequisite-card-main">
//                 <div className="prerequisite-card-header">
//                   <div className="prerequisite-icon-wrapper">{prereq.icon}</div>
//                   <h3 className="prerequisite-card-title">{prereq.name}</h3>
//                 </div>
//                 <p className="prerequisite-card-description">{prereq.description}</p>
                
//                 <div className="prerequisite-tags">
//                   {prereq.related_topics?.slice(0, 4).map((topic) => (
//                     <span key={topic} className="prerequisite-tag">
//                       {topic.replace('_', ' ')}
//                     </span>
//                   ))}
//                 </div>
                
//                 {assessmentResults[prereq.id] && (
//                   <div className="assessment-status">
//                     <CheckCircle className="assessment-status-icon" />
//                     <span className="assessment-status-text">
//                       Assessed: {assessmentResults[prereq.id].score.toFixed(1)}% ({assessmentResults[prereq.id].level})
//                     </span>
//                   </div>
//                 )}
//               </div>
              
//               <span className={`importance-badge ${
//                 prereq.importance === 'Critical' ? 'critical' :
//                 prereq.importance === 'Important' ? 'important' : 'normal'
//               }`}>
//                 {prereq.importance}
//               </span>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* === MISSING SECTION STARTS HERE === */}
//       {selectedPrerequisites.length > 0 && (
//         <div className="selected-prerequisites-card">
//           <div className="selected-prerequisites-header">
//             <h4 className="selected-prerequisites-title">
//               Selected Prerequisites ({selectedPrerequisites.length})
//             </h4>
//             <button
//               onClick={() => setSelectedPrerequisites([])}
//               className="clear-all-button micro-bounce"
//             >
//               Clear All
//             </button>
//           </div>
//           <div className="selected-prerequisites-list">
//             {selectedPrerequisites.map(prereqId => {
//               const prereq = prerequisites.find(p => p.id === prereqId);
//               return (
//                 <span key={prereqId} className="selected-prerequisite-tag">
//                   {prereq?.name}
//                   <X 
//                     className="remove-prerequisite-icon"
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       handlePrerequisiteToggle(prereqId);
//                     }}
//                   />
//                 </span>
//               );
//             })}
//           </div>
//         </div>
//       )}

//       {selectedPrerequisites.length > 0 && (
//         <div className="generate-questions-wrapper">
//           <button
//             onClick={generateAssessmentQuestions}
//             disabled={isLoading}
//             className={`btn-base btn-success ${isLoading ? 'disabled' : ''}`}
//           >
//             {isLoading ? (
//               <>
//                 <div className="loading-spinner"></div>
//                 Generating AI Questions...
//               </>
//             ) : (
//               <>
//                 Generate Assessment Questions
//                 <Brain className="btn-icon float-animation" />
//               </>
//             )}
//           </button>
//         </div>
//       )}

//       {Object.keys(assessmentQuestions).length > 0 && (
//         <div className="assessment-ready-card">
//           <h3 className="assessment-ready-title">
//             <Brain className="assessment-ready-icon float-animation" />
//             AI-Generated Assessments Ready
//           </h3>
//           <div className="assessment-items-grid">
//             {selectedPrerequisites.map(prereqId => {
//               const prereq = prerequisites.find(p => p.id === prereqId);
//               const hasResult = assessmentResults[prereqId];
//               const questionsCount = assessmentQuestions[prereqId] ? 
//                 Object.values(assessmentQuestions[prereqId]).flat().length : 0;

//               return (
//                 <div key={prereqId} className="assessment-item-card">
//                   <div className="assessment-item-content">
//                     <div className="assessment-item-header">
//                       <div className="assessment-item-icon-wrapper">{prereq?.icon}</div>
//                       <span className="assessment-item-title">{prereq?.name}</span>
//                       {hasResult && (
//                         <span className="assessment-completed-badge">
//                           Completed
//                         </span>
//                       )}
//                     </div>
//                     <div className="assessment-item-meta">
//                       <span className="assessment-meta-item">
//                         <Clock className="assessment-meta-icon" />
//                         ~{questionsCount * 2} min
//                       </span>
//                       <span className="assessment-meta-item">
//                         <BarChart3 className="assessment-meta-icon" />
//                         {questionsCount} questions
//                       </span>
//                     </div>
//                     {hasResult && (
//                       <div className="assessment-result-text">
//                         Score: {hasResult.score.toFixed(1)}% • Level: {hasResult.level}
//                       </div>
//                     )}
//                   </div>
//                   <button
//                     onClick={() => startAssessment(prereqId)}
//                     className={`btn-base ${hasResult ? 'btn-secondary' : 'btn-primary'}`}
//                   >
//                     {hasResult ? (
//                       <>
//                         <RotateCcw className="btn-icon" />
//                         Retake
//                       </>
//                     ) : (
//                       <>
//                         <Play className="btn-icon" />
//                         Start Assessment
//                       </>
//                     )}
//                   </button>
//                 </div>
//               );
//             })}
//           </div>

//           {Object.keys(assessmentResults).length > 0 && (
//             <div className="assessment-progress-card">
//               <h4 className="assessment-progress-title">Assessment Progress</h4>
//               <div className="assessment-progress-info">
//                 <span className="assessment-progress-text">
//                   Completed: {Object.keys(assessmentResults).length} / {selectedPrerequisites.length}
//                 </span>
//                 <div className="question-progress-bar">
//                   <div 
//                     className="question-progress-fill"
//                     style={{ 
//                       width: `${(Object.keys(assessmentResults).length / selectedPrerequisites.length) * 100}%` 
//                     }}
//                   />
//                 </div>
//               </div>
              
//               {Object.keys(assessmentResults).length === selectedPrerequisites.length && (
//                 <div className="all-assessments-complete">
//                   <div className="completion-content">
//                     <CheckCircle className="completion-icon" />
//                     <p className="completion-title">All Assessments Complete!</p>
//                     <p className="completion-subtitle">
//                       Average Score: {(
//                         Object.values(assessmentResults).reduce((sum, result) => sum + result.score, 0) / 
//                         Object.values(assessmentResults).length
//                       ).toFixed(1)}%
//                     </p>
//                   </div>
//                 </div>
//               )}
//             </div>
//           )}
//         </div>
//       )}
//       {/* === MISSING SECTION ENDS HERE === */}
//     </div>

//     <div className="step-actions">
//       <div className="step-actions-left">
//         <button
//           onClick={() => setCurrentStep(4)}
//           className="btn-base btn-secondary"
//         >
//           <ArrowLeft className="btn-icon" />
//           Back to Level Selection
//         </button>
//       </div>
//       <div className="step-actions-right">
//         {Object.keys(assessmentResults).length === selectedPrerequisites.length && 
//          selectedPrerequisites.length > 0 && (
//           <button
//             onClick={() => setShowResults(true)}
//             className="btn-base btn-success"
//           >
//             View Complete Results
//             <ArrowRight className="btn-icon" />
//           </button>
//         )}
//       </div>
//     </div>
//   </div>
// );
//   // Enhanced Assessment Component with Level-based Navigation
//   const renderAssessment = () => {
//     const currentQuestions = assessmentQuestions[currentAssessment];
//     if (!currentQuestions) return null;

//     const beginnerQuestions = currentQuestions.beginner || [];
//     const intermediateQuestions = currentQuestions.intermediate || [];
//     const advancedQuestions = currentQuestions.advanced || [];
    
//     const allQuestions = [...beginnerQuestions, ...intermediateQuestions, ...advancedQuestions];
//     const currentQuestion = allQuestions[currentQuestionIndex];
//     const prereqName = prerequisites.find(p => p.id === currentAssessment)?.name;
//     const totalAnswered = Object.keys(selectedAnswers).length;

//     const currentDifficulty = getCurrentDifficulty();
//     const beginnerCount = beginnerQuestions.length;
//     const intermediateCount = intermediateQuestions.length;
//     const advancedCount = advancedQuestions.length;

//     return (
//       <div className="question-container">
//         <div className="question-progress">
//           <div className="question-header-wrapper">
//             <h2 className="question-header-title">
//               <Brain className="question-header-icon float-animation" />
//               Assessment: {prereqName}
//             </h2>
//             <div className="question-progress-info">
//               <span className="question-progress-text">
//                 Question {currentQuestionIndex + 1} of {allQuestions.length}
//               </span>
//               <div className={`question-difficulty-badge ${currentDifficulty}`}>
//                 {currentDifficulty} Level
//               </div>
//             </div>
//           </div>
          
//           {/* Difficulty Navigation */}
//           <div className="difficulty-navigation">
//             <button 
//               onClick={() => navigateToDifficultySection('beginner')}
//               className={`difficulty-nav-btn ${currentDifficulty === 'beginner' ? 'active' : ''}`}
//             >
//               Beginner ({beginnerCount})
//             </button>
//             <button 
//               onClick={() => navigateToDifficultySection('intermediate')}
//               className={`difficulty-nav-btn ${currentDifficulty === 'intermediate' ? 'active' : ''}`}
//             >
//               Intermediate ({intermediateCount})
//             </button>
//             <button 
//               onClick={() => navigateToDifficultySection('advanced')}
//               className={`difficulty-nav-btn ${currentDifficulty === 'advanced' ? 'active' : ''}`}
//             >
//               Advanced ({advancedCount})
//             </button>
//           </div>
          
//           <div className="question-progress-bar">
//             <div 
//               className="question-progress-fill"
//               style={{ width: `${((currentQuestionIndex + 1) / allQuestions.length) * 100}%` }}
//             />
//           </div>
//         </div>

//         <div className="question-card">
//           <div className={`question-difficulty-indicator ${currentDifficulty}`}>
//             {currentDifficulty.toUpperCase()} LEVEL
//           </div>
          
//           <div className="question-header">
//             <div className={`question-number ${currentDifficulty}`}>
//               {currentQuestionIndex + 1}
//             </div>
//             <h3 className="question-text">
//               {currentQuestion.question}
//             </h3>
//           </div>
          
//           <div className="answer-options">
//             {currentQuestion.options.map((option, index) => (
//               <div key={index}>
//                 <button
//                   onClick={() => handleAnswerSelect(currentQuestion.id, index)}
//                   className={`answer-option ${
//                     selectedAnswers[currentQuestion.id] === index ? 'selected' : ''
//                   }`}
//                 >
//                   <div className="answer-content">
//                     <div className="answer-letter">
//                       {String.fromCharCode(65 + index)}
//                     </div>
//                     <span className="answer-text">
//                       {option}
//                     </span>
//                   </div>
//                 </button>
                
//                 {showExplanations[currentQuestion.id] && selectedAnswers[currentQuestion.id] === index && (
//                   <div className="answer-explanation show">
//                     <div className="answer-explanation-text">
//                       <strong>Explanation:</strong> {currentQuestion.explanation}
//                     </div>
//                   </div>
//                 )}
//               </div>
//             ))}
//           </div>

//           <div className="save-clear-container">
//             <div className="save-status-wrapper">
//               <div className={`save-status ${saveStatus}`}>
//                 {saveStatus === 'saving' ? (
//                   <>
//                     <div className="loading-spinner save-spinner"></div>
//                     Saving...
//                   </>
//                 ) : saveStatus === 'saved' ? (
//                   <>
//                     <Check className="save-status-icon saved" />
//                     Saved
//                   </>
//                 ) : (
//                   <>
//                     <Clock className="save-status-icon unsaved" />
//                     Unsaved changes
//                   </>
//                 )}
//               </div>
//             </div>
            
//             <div className="save-clear-buttons">
//               <button onClick={handleSaveProgress} className="btn-save">
//                 <Save className="btn-icon" />
//                 Save Progress
//               </button>
//               <button onClick={handleClearAnswers} className="btn-clear">
//                 <RotateCcw className="btn-icon" />
//                 Clear
//               </button>
//             </div>

//             {autoSaveEnabled && (
//               <div className="auto-save-indicator">
//                 <div className="auto-save-dot"></div>
//                 Auto-save enabled
//               </div>
//             )}
//           </div>
//         </div>

//         <div className="step-actions">
//           <div className="step-actions-left">
//             <button
//               onClick={() => setShowAssessment(false)}
//               className="btn-base btn-secondary"
//             >
//               <ArrowLeft className="btn-icon" />
//               Back to Prerequisites
//             </button>
//           </div>
          
//           <div className="step-actions-right">
//             <div className="assessment-navigation">
//               <div className="answers-count">
//                 {totalAnswered} of {allQuestions.length} answered
//               </div>
              
//               {currentQuestionIndex > 0 && (
//                 <button
//                   onClick={() => setCurrentQuestionIndex(prev => prev - 1)}
//                   className="btn-base btn-secondary"
//                 >
//                   <ArrowLeft className="btn-icon" />
//                   Previous
//                 </button>
//               )}
              
//               {currentQuestionIndex < allQuestions.length - 1 ? (
//                 <button
//                   onClick={() => setCurrentQuestionIndex(prev => prev + 1)}
//                   className={`btn-base btn-primary ${!selectedAnswers[currentQuestion.id] ? 'disabled' : ''}`}
//                   disabled={!selectedAnswers[currentQuestion.id]}
//                 >
//                   Next
//                   <ArrowRight className="btn-icon" />
//                 </button>
//               ) : (
//                 <button
//                   onClick={completePrerequisiteAssessment}
//                   disabled={totalAnswered < allQuestions.length}
//                   className={`btn-base btn-success ${totalAnswered < allQuestions.length ? 'disabled' : ''}`}
//                 >
//                   Complete Assessment
//                   <CheckCircle className="btn-icon" />
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   // Results component remains the same
//   const renderResults = () => {
//     // ... (same results component as before)
//   };

//   return (
//     <div className="skills-container">
//       <div className="skills-wrapper">
//         {/* Progress Steps */}
//         {!showResults && (
//           <div className="progress-step">
//             <div className="progress-step-container">
//               <div className="progress-step-item">
//                 <div className={`progress-step-circle ${currentStep >= 4 ? 'completed' : 'inactive'}`}>
//                   4
//                 </div>
//                 <span className="progress-step-label">Target Level</span>
//               </div>
//               <div className={`progress-connector ${currentStep >= 5 ? 'active' : ''}`}></div>
//               <div className="progress-step-item">
//                 <div className={`progress-step-circle ${currentStep >= 5 ? 'completed' : 'inactive'}`}>
//                   5
//                 </div>
//                 <span className="progress-step-label">Prerequisites & Assessment</span>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Main Content */}
//         {showResults ? renderResults() : 
//          showAssessment ? renderAssessment() : (
//           currentStep === 4 ? renderStep4() : renderStep5()
//         )}
//       </div>
//     </div>
//   );
// };

// export default Skills;





import React, { useState, useEffect } from 'react';
import { 
  ChevronRight, CheckCircle, AlertCircle, BookOpen, Target, Brain, Check, X, 
  Clock, Award, TrendingUp, BarChart3, Save, RotateCcw, ArrowLeft, ArrowRight,
  Star, Zap, Shield, Users, Play, Pause, Loader
} from 'lucide-react';
import '../assets/style_skills.css';

const Skills = () => {
  const [currentStep, setCurrentStep] = useState(4);
  const [userGoal, setUserGoal] = useState('Data Scientist');
  const [userCurrentLevel, setUserCurrentLevel] = useState('Mid-Level Data Scientist');
  const [customLevels, setCustomLevels] = useState([]);
  const [selectedTargetLevel, setSelectedTargetLevel] = useState('');
  const [prerequisites, setPrerequisites] = useState([]);
  const [selectedPrerequisites, setSelectedPrerequisites] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [mockTest, setMockTest] = useState(null);
  const [showAssessment, setShowAssessment] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [assessmentResults, setAssessmentResults] = useState(null);
  const [showResults, setShowResults] = useState(false);
  const [error, setError] = useState('');

  const API_BASE_URL = 'http://localhost:8000';

  // Mock data
  const mockCustomLevels = [
    {
      id: 'junior_ds',
      name: 'Junior Data Scientist',
      description: 'Entry-level position focusing on data analysis and basic modeling under supervision',
      experience_years: '0-2 years',
      icon: <Users className="level-icon" />
    },
    {
      id: 'mid_ds',
      name: 'Mid-Level Data Scientist',
      description: 'Independent work on data projects with moderate complexity and some mentoring responsibilities',
      experience_years: '2-4 years',
      icon: <Star className="level-icon" />
    },
    {
      id: 'senior_ds',
      name: 'Senior Data Scientist',
      description: 'Lead complex projects, mentor teams, and drive strategic data initiatives',
      experience_years: '4-7 years',
      icon: <Shield className="level-icon" />
    }
  ];

  const mockPrerequisites = [
    {
      id: 'python',
      name: 'Python Programming',
      description: 'Programming fundamentals and data manipulation with Python',
      importance: 'Critical',
      related_topics: ['pandas', 'numpy', 'matplotlib', 'scikit-learn'],
      icon: <Brain className="prerequisite-icon" />
    },
    {
      id: 'statistics',
      name: 'Statistical Learning',
      description: 'Statistical concepts, hypothesis testing, and probability theory',
      importance: 'Critical',
      related_topics: ['descriptive_stats', 'inferential_stats', 'hypothesis_testing', 'regression'],
      icon: <BarChart3 className="prerequisite-icon" />
    },
    {
      id: 'machine_learning',
      name: 'Machine Learning',
      description: 'Supervised and unsupervised learning algorithms and techniques',
      importance: 'Critical',
      related_topics: ['supervised_learning', 'unsupervised_learning', 'model_evaluation', 'feature_engineering'],
      icon: <Brain className="prerequisite-icon" />
    }
  ];

  // API Service with enhanced error handling
  const apiService = {
    generatePrerequisites: async (goal, targetLevel) => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/generate-prerequisites?goal=${encodeURIComponent(goal)}&target_level=${targetLevel}`);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${await response.text()}`);
        }
        return await response.json();
      } catch (error) {
        console.error('Error fetching prerequisites:', error);
        return mockPrerequisites;
      }
    },

    createMockTest: async (prerequisiteIds, userCurrentLevel, targetLevel) => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/create-mock-test`, {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            prerequisite_ids: prerequisiteIds,
            user_current_level: userCurrentLevel,
            target_level: targetLevel,
            questions_per_skill: 3 // Reduced for better performance
          })
        });
        
        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`HTTP ${response.status}: ${errorText}`);
        }
        
        return await response.json();
      } catch (error) {
        console.error('Error creating mock test:', error);
        throw error;
      }
    },

    submitMockTest: async (testId, answers) => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/submit-mock-test`, {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            test_id: testId,
            answers: answers
          })
        });
        
        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`HTTP ${response.status}: ${errorText}`);
        }
        
        return await response.json();
      } catch (error) {
        console.error('Error submitting test:', error);
        throw error;
      }
    }
  };

  useEffect(() => {
    setCustomLevels(mockCustomLevels);
    setPrerequisites(mockPrerequisites);
  }, []);

  const showToast = (message, type = 'info') => {
    console.log(`${type.toUpperCase()}: ${message}`);
    setError(type === 'error' ? message : '');
  };

  const handleTargetLevelSelect = (levelId) => {
    setSelectedTargetLevel(levelId);
    setError('');
  };

  const handlePrerequisiteToggle = (prereqId) => {
    setSelectedPrerequisites(prev => 
      prev.includes(prereqId) 
        ? prev.filter(id => id !== prereqId)
        : [...prev, prereqId]
    );
    setError('');
  };

  const generateMockTest = async () => {
    if (selectedPrerequisites.length === 0) {
      showToast('Please select at least one prerequisite', 'error');
      return;
    }

    setIsLoading(true);
    setError('');
    
    try {
      const currentLevelId = customLevels.find(l => l.name === userCurrentLevel)?.id || 'junior_ds';
      const targetLevelId = selectedTargetLevel;

      const testData = await apiService.createMockTest(
        selectedPrerequisites,
        currentLevelId,
        targetLevelId
      );

      // Validate test data
      if (!testData.questions || testData.questions.length === 0) {
        throw new Error('No questions were generated. Please try again.');
      }

      // Validate each question has required fields
      const validQuestions = testData.questions.filter(q => 
        q.question && q.options && q.options.length === 4 && q.options.every(opt => opt)
      );

      if (validQuestions.length === 0) {
        throw new Error('Generated questions are invalid. Please try again.');
      }

      setMockTest({
        ...testData,
        questions: validQuestions
      });
      setShowAssessment(true);
      setCurrentQuestionIndex(0);
      setUserAnswers({});
      showToast('AI-generated mock test created successfully!', 'success');
    } catch (error) {
      console.error('Test generation error:', error);
      showToast(error.message || 'Failed to create mock test. Please try again.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnswerSelect = (questionId, answerIndex) => {
    setUserAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }));
  };

  const submitAssessment = async () => {
    if (!mockTest) return;

    setIsLoading(true);
    setError('');
    
    try {
      const results = await apiService.submitMockTest(mockTest.test_id, userAnswers);
      
      if (!results) {
        throw new Error('No results received from server');
      }

      setAssessmentResults(results);
      setShowResults(true);
      setShowAssessment(false);
      showToast('Assessment submitted successfully!', 'success');
    } catch (error) {
      console.error('Submission error:', error);
      showToast(error.message || 'Failed to submit assessment. Please try again.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const renderStep4 = () => (
    <div className="step-container">
      <div className="step-header">
        <div className="step-header-icon-wrapper">
          <Target className="step-header-icon target-icon float-animation" />
          <h1 className="step-title">Choose Your Target Level</h1>
        </div>
        <p className="step-subtitle">
          Current Level: <span className="current-level-text">{userCurrentLevel}</span>
          <br />
          Select your desired level for <span className="goal-text">{userGoal}</span>
        </p>
      </div>

      <div className="step-content">
        <div className="levels-grid">
          {customLevels.map((level) => (
            <div
              key={level.id}
              className={`level-card cursor-pointer ${
                selectedTargetLevel === level.id ? 'selected' : ''
              }`}
              onClick={() => handleTargetLevelSelect(level.id)}
            >
              <div className="level-card-header">
                <div className="level-card-main-content">
                  <div className="level-card-icon-wrapper">{level.icon}</div>
                  <div className="level-card-text">
                    <h3 className="level-card-title">
                      {level.name}
                      {selectedTargetLevel === level.id && <CheckCircle className="level-selected-icon" />}
                    </h3>
                    <p className="level-card-description">{level.description}</p>
                    <p className="level-card-meta">{level.experience_years}</p>
                  </div>
                  <ChevronRight className={`level-card-chevron ${selectedTargetLevel === level.id ? 'rotated' : ''}`} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="step-actions">
        <div className="step-actions-right">
          {selectedTargetLevel && (
            <button onClick={() => setCurrentStep(5)} className="btn-base btn-primary">
              Continue to Prerequisites
              <ArrowRight className="btn-icon" />
            </button>
          )}
        </div>
      </div>
    </div>
  );

  const renderStep5 = () => (
    <div className="step-container">
      <div className="step-header">
        <div className="step-header-icon-wrapper">
          <BookOpen className="step-header-icon prerequisites-icon float-animation" />
          <h1 className="step-title">Select Prerequisites to Assess</h1>
        </div>
        <p className="step-subtitle">
          Choose the skills you want to assess for your target level
        </p>
      </div>

      {error && (
        <div className="error-message">
          <AlertCircle className="error-icon" />
          {error}
        </div>
      )}

      <div className="step-content">
        <div className="prerequisites-grid">
          {prerequisites.map((prereq) => (
            <div
              key={prereq.id}
              className={`prerequisite-card cursor-pointer ${
                selectedPrerequisites.includes(prereq.id) ? 'selected' : ''
              }`}
              onClick={() => handlePrerequisiteToggle(prereq.id)}
            >
              <div className="prerequisite-card-content">
                <div className={`premium-checkbox ${selectedPrerequisites.includes(prereq.id) ? 'checked' : ''}`}>
                  {selectedPrerequisites.includes(prereq.id) && <Check className="checkbox-check-icon" />}
                </div>
                
                <div className="prerequisite-card-main">
                  <div className="prerequisite-card-header">
                    <div className="prerequisite-icon-wrapper">{prereq.icon}</div>
                    <h3 className="prerequisite-card-title">{prereq.name}</h3>
                  </div>
                  <p className="prerequisite-card-description">{prereq.description}</p>
                  
                  <div className="prerequisite-tags">
                    {prereq.related_topics?.slice(0, 3).map((topic) => (
                      <span key={topic} className="prerequisite-tag">{topic.replace('_', ' ')}</span>
                    ))}
                  </div>
                </div>
                
                <span className={`importance-badge ${prereq.importance.toLowerCase()}`}>
                  {prereq.importance}
                </span>
              </div>
            </div>
          ))}
        </div>

        {selectedPrerequisites.length > 0 && (
          <div className="selected-prerequisites-card">
            <div className="selected-prerequisites-header">
              <h4>Selected Prerequisites ({selectedPrerequisites.length})</h4>
              <button onClick={() => setSelectedPrerequisites([])} className="clear-all-button">
                Clear All
              </button>
            </div>
            <div className="selected-prerequisites-list">
              {selectedPrerequisites.map(prereqId => {
                const prereq = prerequisites.find(p => p.id === prereqId);
                return (
                  <span key={prereqId} className="selected-prerequisite-tag">
                    {prereq?.name}
                    <X onClick={() => handlePrerequisiteToggle(prereqId)} />
                  </span>
                );
              })}
            </div>
          </div>
        )}

        {selectedPrerequisites.length > 0 && (
          <div className="generate-test-wrapper">
            <button
              onClick={generateMockTest}
              disabled={isLoading}
              className={`btn-base btn-success ${isLoading ? 'disabled' : ''}`}
            >
              {isLoading ? (
                <>
                  <Loader className="btn-icon spinning" />
                  Generating AI Assessment...
                </>
              ) : (
                <>
                  Generate AI Assessment
                  <Brain className="btn-icon" />
                </>
              )}
            </button>
            <p className="test-description">
              AI will generate adaptive questions based on your current level and target level
            </p>
          </div>
        )}
      </div>

      <div className="step-actions">
        <button onClick={() => setCurrentStep(4)} className="btn-base btn-secondary">
          <ArrowLeft className="btn-icon" />
          Back to Level Selection
        </button>
      </div>
    </div>
  );

  const renderAssessment = () => {
    if (!mockTest || !mockTest.questions) return null;

    const currentQuestion = mockTest.questions[currentQuestionIndex];
    
    if (!currentQuestion) {
      return (
        <div className="assessment-container">
          <div className="error-message">
            <AlertCircle className="error-icon" />
            No questions available. Please go back and try again.
          </div>
          <button
            onClick={() => setShowAssessment(false)}
            className="btn-base btn-secondary"
          >
            <ArrowLeft className="btn-icon" />
            Back to Prerequisites
          </button>
        </div>
      );
    }

    const totalQuestions = mockTest.questions.length;
    const answeredCount = Object.keys(userAnswers).length;

    return (
      <div className="assessment-container">
        <div className="assessment-header">
          <h2>AI-Generated Assessment</h2>
          <div className="assessment-progress">
            <span>Question {currentQuestionIndex + 1} of {totalQuestions}</span>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="question-card">
          <div className={`difficulty-badge ${currentQuestion.difficulty}`}>
            {currentQuestion.difficulty?.toUpperCase() || 'BEGINNER'}
          </div>
          
          <h3 className="question-text">{currentQuestion.question || 'Question not available'}</h3>
          
          <div className="answer-options">
            {currentQuestion.options && currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(currentQuestion.id, index)}
                className={`answer-option ${
                  userAnswers[currentQuestion.id] === index ? 'selected' : ''
                }`}
              >
                <span className="option-letter">{String.fromCharCode(65 + index)}</span>
                <span className="option-text">{option || `Option ${index + 1}`}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="assessment-actions">
          <button
            onClick={() => setShowAssessment(false)}
            className="btn-base btn-secondary"
          >
            <ArrowLeft className="btn-icon" />
            Back to Prerequisites
          </button>

          <div className="navigation-buttons">
            {currentQuestionIndex > 0 && (
              <button
                onClick={() => setCurrentQuestionIndex(prev => prev - 1)}
                className="btn-base btn-secondary"
              >
                <ArrowLeft className="btn-icon" />
                Previous
              </button>
            )}
            
            {currentQuestionIndex < totalQuestions - 1 ? (
              <button
                onClick={() => setCurrentQuestionIndex(prev => prev + 1)}
                className="btn-base btn-primary"
              >
                Next
                <ArrowRight className="btn-icon" />
              </button>
            ) : (
              <button
                onClick={submitAssessment}
                disabled={answeredCount < totalQuestions || isLoading}
                className={`btn-base btn-success ${answeredCount < totalQuestions || isLoading ? 'disabled' : ''}`}
              >
                {isLoading ? <Loader className="spinning" /> : <CheckCircle className="btn-icon" />}
                Submit Assessment
              </button>
            )}
          </div>
        </div>

        {error && (
          <div className="error-message">
            <AlertCircle className="error-icon" />
            {error}
          </div>
        )}
      </div>
    );
  };

  const renderResults = () => {
    if (!assessmentResults) return null;

    return (
      <div className="results-container">
        <div className="results-header">
          <h2>Assessment Results</h2>
          <div className="overall-score">
            <div className="score-circle">
              <span className="score-value">{assessmentResults.overall_score?.toFixed(1) || '0.0'}%</span>
              <span className="score-label">Overall</span>
            </div>
            <div className="score-details">
              <p>Level: <strong>{assessmentResults.overall_level || 'Beginner'}</strong></p>
              <p>Correct: {assessmentResults.total_correct || 0}/{assessmentResults.total_questions || 0}</p>
            </div>
          </div>
        </div>

        <div className="skill-results">
          <h3>Skill Breakdown</h3>
          {assessmentResults.skill_results && Object.entries(assessmentResults.skill_results).map(([skillId, result]) => (
            <div key={skillId} className="skill-result-card">
              <div className="skill-header">
                <h4>{skillId.replace('_', ' ').toUpperCase()}</h4>
                <span className={`skill-score ${result.score >= 80 ? 'excellent' : result.score >= 60 ? 'good' : 'poor'}`}>
                  {result.score?.toFixed(1) || '0.0'}% ({result.level || 'Beginner'})
                </span>
              </div>
              <div className="skill-progress">
                <div 
                  className="skill-progress-fill" 
                  style={{ width: `${result.score || 0}%` }}
                />
              </div>
              <div className="recommendations">
                <h5>Recommendations:</h5>
                <ul>
                  {result.recommendations?.map((rec, index) => (
                    <li key={index}>{rec}</li>
                  )) || <li>No specific recommendations available.</li>}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {assessmentResults.next_steps && (
          <div className="next-steps">
            <h4>Next Steps</h4>
            <ul>
              {assessmentResults.next_steps.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="results-actions">
          <button
            onClick={() => {
              setShowResults(false);
              setCurrentStep(4);
              setAssessmentResults(null);
              setMockTest(null);
              setError('');
            }}
            className="btn-base btn-primary"
          >
            <RotateCcw className="btn-icon" />
            Start New Assessment
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="skills-container">
      <div className="skills-wrapper">
        {!showResults && !showAssessment && (
          <div className="progress-step">
            <div className="progress-step-container">
              <div className="progress-step-item">
                <div className={`progress-step-circle ${currentStep >= 4 ? 'completed' : 'inactive'}`}>4</div>
                <span>Target Level</span>
              </div>
              <div className={`progress-connector ${currentStep >= 5 ? 'active' : ''}`}></div>
              <div className="progress-step-item">
                <div className={`progress-step-circle ${currentStep >= 5 ? 'completed' : 'inactive'}`}>5</div>
                <span>Assessment</span>
              </div>
            </div>
          </div>
        )}

        {showResults ? renderResults() : 
         showAssessment ? renderAssessment() : 
         currentStep === 4 ? renderStep4() : renderStep5()}
      </div>
    </div>
  );
};

export default Skills;










