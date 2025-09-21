// import React, { useState, useEffect } from 'react';
// import { ChevronRight, CheckCircle, AlertCircle, BookOpen, Target, Brain, Check, X, Clock, Award, TrendingUp, BarChart3 } from 'lucide-react';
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

//   // Mock data (enhanced structure)
//   const mockCustomLevels = [
//     {
//       id: 'junior',
//       name: 'Junior Data Scientist',
//       description: 'Entry-level position focusing on data analysis and basic modeling under supervision',
//       experience_years: '0-2 years'
//     },
//     {
//       id: 'mid',
//       name: 'Mid-Level Data Scientist',
//       description: 'Independent work on data projects with moderate complexity and some mentoring responsibilities',
//       experience_years: '2-4 years'
//     },
//     {
//       id: 'senior',
//       name: 'Senior Data Scientist',
//       description: 'Lead complex projects, mentor teams, and drive strategic data initiatives',
//       experience_years: '4-7 years'
//     },
//     {
//       id: 'lead',
//       name: 'Lead Data Scientist',
//       description: 'Manage multiple projects, lead cross-functional teams, and set technical direction',
//       experience_years: '7-10 years'
//     },
//     {
//       id: 'principal',
//       name: 'Principal Data Scientist',
//       description: 'Strategic leadership, architecture decisions, and organization-wide impact',
//       experience_years: '10+ years'
//     }
//   ];

//   const mockPrerequisites = [
//     {
//       id: 'python',
//       name: 'Python Programming',
//       description: 'Programming fundamentals and data manipulation with Python',
//       importance: 'Critical',
//       related_topics: ['pandas', 'numpy', 'matplotlib', 'scikit-learn']
//     },
//     {
//       id: 'statistics',
//       name: 'Statistical Learning',
//       description: 'Statistical concepts, hypothesis testing, and probability theory',
//       importance: 'Critical',
//       related_topics: ['descriptive_stats', 'inferential_stats', 'hypothesis_testing', 'regression']
//     },
//     {
//       id: 'machine_learning',
//       name: 'Machine Learning',
//       description: 'Supervised and unsupervised learning algorithms and techniques',
//       importance: 'Critical',
//       related_topics: ['supervised_learning', 'unsupervised_learning', 'model_evaluation', 'feature_engineering']
//     },
//     {
//       id: 'data_visualization',
//       name: 'Data Visualization',
//       description: 'Creating meaningful charts, graphs, and dashboards',
//       importance: 'Important',
//       related_topics: ['matplotlib', 'seaborn', 'plotly', 'tableau']
//     },
//     {
//       id: 'sql',
//       name: 'SQL & Databases',
//       description: 'Database querying, joins, and data extraction techniques',
//       importance: 'Important',
//       related_topics: ['joins', 'aggregations', 'subqueries', 'database_design']
//     },
//     {
//       id: 'deep_learning',
//       name: 'Deep Learning',
//       description: 'Neural networks, CNNs, RNNs, and modern deep learning frameworks',
//       importance: 'Advanced',
//       related_topics: ['neural_networks', 'cnn', 'rnn', 'transformers', 'tensorflow', 'pytorch']
//     },
//     {
//       id: 'mlops',
//       name: 'MLOps & Deployment',
//       description: 'Model deployment, monitoring, and production workflows',
//       importance: 'Advanced',
//       related_topics: ['model_deployment', 'monitoring', 'ci_cd', 'containerization']
//     },
//     {
//       id: 'business_acumen',
//       name: 'Business Acumen',
//       description: 'Understanding business context and translating data insights to business value',
//       importance: 'Important',
//       related_topics: ['business_metrics', 'roi_analysis', 'stakeholder_management', 'communication']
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
//         },
//         {
//           id: 'py_b_3',
//           question: "How do you add an item to the end of a list?",
//           options: ["list.add(item)", "list.append(item)", "list.insert(item)", "list.push(item)"],
//           correct: 1,
//           explanation: "The append() method adds an item to the end of a list",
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
//         },
//         {
//           id: 'py_i_2',
//           question: "Which pandas method is used to handle missing values?",
//           options: ["dropna()", "fillna()", "isna()", "All of the above"],
//           correct: 3,
//           explanation: "All three methods are used for handling missing values in pandas",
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
//         },
//         {
//           id: 'ml_b_2',
//           question: "Which of these is a classification algorithm?",
//           options: ["Linear Regression", "Decision Trees", "K-Means", "PCA"],
//           correct: 1,
//           explanation: "Decision Trees can be used for classification tasks",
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
//     },
//     statistics: {
//       beginner: [
//         {
//           id: 'st_b_1',
//           question: "What does the mean represent?",
//           options: ["Most frequent value", "Middle value", "Average value", "Range of values"],
//           correct: 2,
//           explanation: "The mean is the average value of a dataset",
//           difficulty: "beginner"
//         }
//       ],
//       intermediate: [
//         {
//           id: 'st_i_1',
//           question: "What is a p-value?",
//           options: [
//             "Probability of making an error",
//             "Probability of observing results given null hypothesis is true",
//             "Probability that null hypothesis is true",
//             "Probability of success"
//           ],
//           correct: 1,
//           explanation: "P-value is the probability of observing the results if the null hypothesis were true",
//           difficulty: "intermediate"
//         }
//       ],
//       advanced: [
//         {
//           id: 'st_a_1',
//           question: "What does the Central Limit Theorem state?",
//           options: [
//             "All distributions are normal",
//             "Sample means approach normal distribution as sample size increases",
//             "Variance equals standard deviation squared",
//             "Correlation implies causation"
//           ],
//           correct: 1,
//           explanation: "CLT states that sample means will be approximately normally distributed for large sample sizes",
//           difficulty: "advanced"
//         }
//       ]
//     }
//   };

//   useEffect(() => {
//     setCustomLevels(mockCustomLevels);
//     setPrerequisites(mockPrerequisites);
//   }, []);

//   // Toast notification function (simplified)
//   const showToast = (message, type = 'info') => {
//     console.log(`${type.toUpperCase()}: ${message}`);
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

//     // Filter prerequisites based on target level
//     let filteredPrereqs = [...mockPrerequisites];
//     if (levelId === 'junior') {
//       filteredPrereqs = filteredPrereqs.filter(p => p.importance !== 'Advanced');
//     } else if (levelId === 'mid') {
//       filteredPrereqs = filteredPrereqs.filter(p => p.id !== 'mlops');
//     }
//     setPrerequisites(filteredPrereqs);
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
      
//       // Check for critical prerequisites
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
//       // Real API call (uncomment when ready)
//       /*
//       const response = await fetch('http://localhost:8000/api/generate-questions', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           prerequisite_ids: selectedPrerequisites,
//           questions_per_skill: 5,
//           include_all_levels: true
//         })
//       });
//       const data = await response.json();
//       setAssessmentQuestions(data.questions);
//       */
      
//       // Mock implementation
//       setTimeout(() => {
//         const questions = {};
//         selectedPrerequisites.forEach(prereqId => {
//           if (mockAssessmentQuestions[prereqId]) {
//             questions[prereqId] = mockAssessmentQuestions[prereqId];
//           } else {
//             questions[prereqId] = {
//               beginner: [{
//                 id: `${prereqId}_b_1`,
//                 question: `What is a fundamental concept in ${prereqId.replace('_', ' ')}?`,
//                 options: ["Basic Concept A", "Basic Concept B", "Basic Concept C", "Basic Concept D"],
//                 correct: 0,
//                 explanation: `Basic explanation for ${prereqId.replace('_', ' ')}`,
//                 difficulty: "beginner"
//               }],
//               intermediate: [{
//                 id: `${prereqId}_i_1`,
//                 question: `Which technique is commonly used in ${prereqId.replace('_', ' ')}?`,
//                 options: ["Technique A", "Technique B", "Technique C", "Technique D"],
//                 correct: 1,
//                 explanation: `Intermediate explanation for ${prereqId.replace('_', ' ')}`,
//                 difficulty: "intermediate"
//               }],
//               advanced: [{
//                 id: `${prereqId}_a_1`,
//                 question: `What is an advanced concept in ${prereqId.replace('_', ' ')}?`,
//                 options: ["Advanced A", "Advanced B", "Advanced C", "Advanced D"],
//                 correct: 2,
//                 explanation: `Advanced explanation for ${prereqId.replace('_', ' ')}`,
//                 difficulty: "advanced"
//               }]
//             };
//           }
//         });
        
//         setAssessmentQuestions(questions);
//         setIsLoading(false);
//         setCurrentStep(5);
//         showToast('AI assessment questions generated successfully!', 'success');
//       }, 2000);
//     } catch (error) {
//       setIsLoading(false);
//       showToast('Error generating questions. Please try again.', 'error');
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
//   };

//   const handleAnswerSelect = (answerIndex) => {
//     const currentQuestions = assessmentQuestions[currentAssessment];
//     const allQuestions = [
//       ...currentQuestions.beginner,
//       ...currentQuestions.intermediate,
//       ...currentQuestions.advanced
//     ];
//     const currentQuestion = allQuestions[currentQuestionIndex];

//     const newAnswer = {
//       questionId: currentQuestion.id,
//       answer: answerIndex,
//       correct: currentQuestion.correct,
//       isCorrect: answerIndex === currentQuestion.correct,
//       explanation: currentQuestion.explanation,
//       difficulty: currentQuestion.difficulty
//     };

//     setUserAnswers(prev => ({
//       ...prev,
//       [currentQuestion.id]: newAnswer
//     }));

//     if (currentQuestionIndex < allQuestions.length - 1) {
//       setTimeout(() => {
//         setCurrentQuestionIndex(prev => prev + 1);
//       }, 500);
//     } else {
//       setTimeout(() => {
//         completePrerequisiteAssessment(newAnswer);
//       }, 500);
//     }
//   };

//   const completePrerequisiteAssessment = (lastAnswer) => {
//     const currentQuestions = assessmentQuestions[currentAssessment];
//     const allQuestions = [
//       ...currentQuestions.beginner,
//       ...currentQuestions.intermediate,
//       ...currentQuestions.advanced
//     ];

//     const allAnswers = { ...userAnswers, [lastAnswer.questionId]: lastAnswer };
//     const correctAnswers = Object.values(allAnswers).filter(a => a.isCorrect).length;
//     const totalQuestions = allQuestions.length;
//     const score = (correctAnswers / totalQuestions) * 100;

//     let level = 'Beginner';
//     if (score >= 80) level = 'Advanced';
//     else if (score >= 60) level = 'Intermediate';

//     // Calculate difficulty breakdown
//     const difficultyBreakdown = {
//       beginner: { correct: 0, total: 0 },
//       intermediate: { correct: 0, total: 0 },
//       advanced: { correct: 0, total: 0 }
//     };

//     Object.values(allAnswers).forEach(answer => {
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
//       total_questions: totalQuestions,
//       difficulty_breakdown: difficultyBreakdown,
//       completed_at: new Date().toISOString(),
//       answers: allAnswers
//     };

//     setAssessmentResults(prev => ({
//       ...prev,
//       [currentAssessment]: result
//     }));

//     showToast(`Assessment Complete! Score: ${score.toFixed(1)}% - Level: ${level}`, 'success');
//     setShowAssessment(false);
//     setUserAnswers({});
//   };

//   const renderStep4 = () => (
//     <div className="space-y-6">
//       <div className="text-center mb-8">
//         <div className="flex items-center justify-center mb-4">
//           <Target className="float-animation w-8 h-8 text-blue-600 mr-2" />
//           <h2 className="text-2xl font-bold">Choose Your Target Level</h2>
//         </div>
//         <p className="text-gray-600">
//           Current Level: <span className="font-semibold text-blue-600">{userCurrentLevel}</span> → 
//           Select your desired level for <span className="font-semibold">{userGoal}</span>
//         </p>
//       </div>

//       <div className="grid gap-4 max-w-4xl mx-auto">
//         {customLevels.map((level) => (
//           <div
//             key={level.id}
//             className={`level-card p-6 border-2 rounded-lg cursor-pointer transition-all duration-200 micro-bounce ${
//               selectedTargetLevel === level.id
//                 ? 'selected border-blue-500 bg-blue-50 shadow-lg'
//                 : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
//             }`}
//             onClick={() => handleTargetLevelSelect(level.id)}
//           >
//             <div className="flex items-start justify-between">
//               <div className="flex-1">
//                 <h3 className="text-xl font-semibold mb-2 flex items-center">
//                   {level.name}
//                   {selectedTargetLevel === level.id && (
//                     <CheckCircle className="w-5 h-5 text-blue-500 ml-2" />
//                   )}
//                 </h3>
//                 <p className="text-gray-600 mb-2">{level.description}</p>
//                 <p className="text-sm text-gray-500">{level.experience_years}</p>
//               </div>
//               <ChevronRight className={`micro-rotate w-6 h-6 text-gray-400 transition-transform ${
//                 selectedTargetLevel === level.id ? 'rotate-90' : ''
//               }`} />
//             </div>
//           </div>
//         ))}
//       </div>

//       {selectedTargetLevel && (
//         <div className="text-center mt-8">
//           <button
//             onClick={() => setCurrentStep(5)}
//             className="btn-primary bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center mx-auto micro-bounce"
//           >
//             Continue to Prerequisites
//             <ChevronRight className="w-5 h-5 ml-2" />
//           </button>
//         </div>
//       )}
//     </div>
//   );

//   const renderStep5 = () => (
//     <div className="space-y-6">
//       <div className="text-center mb-8">
//         <div className="flex items-center justify-center mb-4">
//           <BookOpen className="float-animation w-8 h-8 text-green-600 mr-2" />
//           <h2 className="text-2xl font-bold">Select Prerequisites to Assess</h2>
//         </div>
//         <p className="text-gray-600">
//           Choose the skills you want to assess and improve for 
//           <span className="font-semibold text-green-600 ml-1">
//             {customLevels.find(l => l.id === selectedTargetLevel)?.name}
//           </span>
//         </p>
//       </div>

//       <div className="grid gap-4 max-w-4xl mx-auto">
//         {prerequisites.map((prereq) => (
//           <div
//             key={prereq.id}
//             className={`prerequisite-card p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 micro-bounce ${
//               selectedPrerequisites.includes(prereq.id)
//                 ? 'selected border-green-500 bg-green-50 shadow-md'
//                 : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
//             }`}
//             onClick={() => handlePrerequisiteToggle(prereq.id)}
//           >
//             <div className="flex items-start justify-between">
//               <div className="flex items-start space-x-4">
//                 <div className={`custom-checkbox w-6 h-6 border-2 rounded-md flex items-center justify-center mt-1 transition-all ${
//                   selectedPrerequisites.includes(prereq.id)
//                     ? 'checked border-green-500 bg-green-500 shadow-sm'
//                     : 'border-gray-300 hover:border-green-300'
//                 }`}>
//                   {selectedPrerequisites.includes(prereq.id) && (
//                     <Check className="w-4 h-4 text-white stroke-[3]" />
//                   )}
//                 </div>
                
//                 <div className="flex-1">
//                   <h3 className="font-semibold text-lg mb-1">{prereq.name}</h3>
//                   <p className="text-sm text-gray-600 mb-2">{prereq.description}</p>
                  
//                   <div className="flex flex-wrap gap-1 mb-2">
//                     {prereq.related_topics?.slice(0, 4).map((topic) => (
//                       <span
//                         key={topic}
//                         className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full"
//                       >
//                         {topic.replace('_', ' ')}
//                       </span>
//                     ))}
//                   </div>
                  
//                   {assessmentResults[prereq.id] && (
//                     <div className="flex items-center space-x-2 mt-2">
//                       <CheckCircle className="w-4 h-4 text-green-500" />
//                       <span className="text-sm text-green-600 font-medium">
//                         Assessed: {assessmentResults[prereq.id].score.toFixed(1)}% ({assessmentResults[prereq.id].level})
//                       </span>
//                     </div>
//                   )}
//                 </div>
//               </div>
              
//               <span className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
//                 prereq.importance === 'Critical' ? 'badge-critical bg-red-100 text-red-800' :
//                 prereq.importance === 'Important' ? 'badge-important bg-yellow-100 text-yellow-800' :
//                 'badge-advanced bg-blue-100 text-blue-800'
//               }`}>
//                 {prereq.importance}
//               </span>
//             </div>
//           </div>
//         ))}
//       </div>

//       {selectedPrerequisites.length > 0 && (
//         <div className="glass-card bg-blue-50 p-4 rounded-lg max-w-4xl mx-auto">
//           <div className="flex items-center justify-between mb-2">
//             <h4 className="font-medium text-blue-800">Selected Prerequisites ({selectedPrerequisites.length})</h4>
//             <button
//               onClick={() => setSelectedPrerequisites([])}
//               className="text-blue-600 hover:text-blue-800 text-sm micro-bounce"
//             >
//               Clear All
//             </button>
//           </div>
//           <div className="flex flex-wrap gap-2">
//             {selectedPrerequisites.map(prereqId => {
//               const prereq = prerequisites.find(p => p.id === prereqId);
//               return (
//                 <span key={prereqId} className="inline-flex items-center gap-1 bg-white px-3 py-1 rounded-full text-sm">
//                   {prereq?.name}
//                   <X 
//                     className="w-3 h-3 cursor-pointer hover:text-red-500 micro-rotate"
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
//         <div className="text-center mt-8">
//           <button
//             onClick={generateAssessmentQuestions}
//             disabled={isLoading}
//             className="btn-success bg-green-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center mx-auto disabled:bg-gray-400 micro-bounce"
//           >
//             {isLoading ? (
//               <>
//                 <div className="loading-spinner animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
//                 Generating AI Questions...
//               </>
//             ) : (
//               <>
//                 Generate Assessment Questions
//                 <Brain className="w-5 h-5 ml-2 float-animation" />
//               </>
//             )}
//           </button>
//         </div>
//       )}

//       {Object.keys(assessmentQuestions).length > 0 && (
//         <div className="glass-card mt-8 p-6 bg-blue-50 rounded-lg max-w-4xl mx-auto">
//           <h3 className="text-lg font-semibold mb-4 flex items-center">
//             <Brain className="w-5 h-5 mr-2 text-blue-600 float-animation" />
//             AI-Generated Assessments Ready
//           </h3>
//           <div className="grid gap-3">
//             {selectedPrerequisites.map(prereqId => {
//               const prereq = prerequisites.find(p => p.id === prereqId);
//               const hasResult = assessmentResults[prereqId];
//               const questionsCount = assessmentQuestions[prereqId] ? 
//                 Object.values(assessmentQuestions[prereqId]).flat().length : 0;

//               return (
//                 <div key={prereqId} className="flex items-center justify-between p-4 bg-white rounded-lg border">
//                   <div className="flex-1">
//                     <div className="flex items-center space-x-2 mb-1">
//                       <span className="font-medium">{prereq?.name}</span>
//                       {hasResult && (
//                         <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
//                           Completed
//                         </span>
//                       )}
//                     </div>
//                     <div className="text-sm text-gray-500 flex items-center space-x-3">
//                       <span className="flex items-center">
//                         <Clock className="w-3 h-3 mr-1" />
//                         ~{questionsCount * 2} min
//                       </span>
//                       <span>{questionsCount} questions</span>
//                     </div>
//                     {hasResult && (
//                       <div className="text-sm text-green-600 mt-1">
//                         Score: {hasResult.score.toFixed(1)}% • Level: {hasResult.level}
//                       </div>
//                     )}
//                   </div>
//                   <button
//                     onClick={() => startAssessment(prereqId)}
//                     className={`px-4 py-2 rounded-lg transition-colors text-sm font-medium micro-bounce ${
//                       hasResult
//                         ? 'bg-gray-100 text-gray-600 hover:bg-gray-200'
//                         : 'btn-primary bg-blue-600 text-white hover:bg-blue-700'
//                     }`}
//                   >
//                     {hasResult ? 'Retake' : 'Start Assessment'}
//                   </button>
//                 </div>
//               );
//             })}
//           </div>

//           {Object.keys(assessmentResults).length > 0 && (
//             <div className="mt-6 p-4 bg-green-50 rounded-lg">
//               <h4 className="font-medium text-green-800 mb-2">Assessment Progress</h4>
//               <div className="flex items-center space-x-4">
//                 <span className="text-sm text-green-600">
//                   Completed: {Object.keys(assessmentResults).length} / {selectedPrerequisites.length}
//                 </span>
//                 <div className="progress-bar flex-1 bg-green-200 rounded-full h-2">
//                   <div 
//                     className="progress-fill bg-green-600 h-2 rounded-full transition-all duration-300"
//                     style={{ 
//                       width: `${(Object.keys(assessmentResults).length / selectedPrerequisites.length) * 100}%` 
//                     }}
//                   />
//                 </div>
//               </div>
              
//               {Object.keys(assessmentResults).length === selectedPrerequisites.length && (
//                 <div className="mt-4 p-3 bg-white rounded border">
//                   <div className="text-center">
//                     <CheckCircle className="w-6 h-6 text-green-500 mx-auto mb-2" />
//                     <p className="font-medium text-green-800">All Assessments Complete!</p>
//                     <p className="text-sm text-gray-600 mt-1">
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

//     return (
//       <div className="max-w-3xl mx-auto">
//         <div className="mb-8">
//           <div className="flex items-center justify-between mb-4">
//             <h2 className="text-2xl font-bold flex items-center">
//               <Brain className="w-6 h-6 mr-2 text-blue-600 float-animation" />
//               Assessment: {prereqName}
//             </h2>
//             <div className="text-right">
//               <span className="text-sm text-gray-500">
//                 Question {currentQuestionIndex + 1} of {allQuestions.length}
//               </span>
//               <div className="text-xs text-blue-600 mt-1 capitalize">
//                 {currentQuestion.difficulty} Level
//               </div>
//             </div>
//           </div>
          
//           <div className="progress-bar w-full bg-gray-200 rounded-full h-3 mb-6">
//             <div 
//               className="progress-fill bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-500 ease-out"
//               style={{ width: `${((currentQuestionIndex + 1) / allQuestions.length) * 100}%` }}
//             >
//               <div className="h-full bg-white bg-opacity-30 rounded-full animate-pulse"></div>
//             </div>
//           </div>
//         </div>

//         <div className="question-card bg-white p-8 rounded-xl border-2 border-gray-100 shadow-lg">
//           <div className="mb-6">
//             <div className="flex items-start space-x-3 mb-4">
//               <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-semibold text-sm ${
//                 currentQuestion.difficulty === 'beginner' ? 'skill-level-beginner bg-green-500' :
//                 currentQuestion.difficulty === 'intermediate' ? 'skill-level-intermediate bg-yellow-500' :
//                 'skill-level-advanced bg-red-500'
//               }`}>
//                 {currentQuestionIndex + 1}
//               </div>
//               <h3 className="text-xl font-semibold text-gray-800 leading-relaxed">
//                 {currentQuestion.question}
//               </h3>
//             </div>
//           </div>
          
//           <div className="space-y-3">
//             {currentQuestion.options.map((option, index) => (
//               <button
//                 key={index}
//                 onClick={() => handleAnswerSelect(index)}
//                 className="answer-option w-full p-4 text-left border-2 border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 group micro-bounce"
//               >
//                 <div className="flex items-center space-x-3">
//                   <div className="w-6 h-6 rounded-full border-2 border-gray-300 flex items-center justify-center group-hover:border-blue-400 transition-colors">
//                     <span className="text-sm font-semibold text-gray-600 group-hover:text-blue-600">
//                       {String.fromCharCode(65 + index)}
//                     </span>
//                   </div>
//                   <span className="text-gray-700 group-hover:text-gray-900">
//                     {option}
//                   </span>
//                 </div>
//               </button>
//             ))}
//           </div>
//         </div>

//         <div className="mt-6 flex justify-between items-center">
//           <button
//             onClick={() => setShowAssessment(false)}
//             className="text-gray-500 hover:text-gray-700 transition-colors flex items-center micro-bounce"
//           >
//             ← Back to Prerequisites
//           </button>
          
//           <div className="text-sm text-gray-500">
//             {Object.keys(userAnswers).length} of {allQuestions.length} answered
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
//       <div className="max-w-4xl mx-auto space-y-8">
//         <div className="text-center mb-8">
//           <div className="flex items-center justify-center mb-4">
//             <Award className="w-8 h-8 text-purple-600 mr-2 float-animation" />
//             <h2 className="text-3xl font-bold">Assessment Results</h2>
//           </div>
//           <p className="text-gray-600">
//             Complete analysis of your skills for <span className="font-semibold text-purple-600">{userGoal}</span>
//           </p>
//         </div>

//         {/* Overall Score Card */}
//         <div className="results-card bg-gradient-to-r from-purple-50 to-blue-50 p-8 rounded-xl border border-purple-200">
//           <div className="text-center">
//             <div className="score-display text-5xl font-bold text-purple-600 mb-2">
//               {overallScore.toFixed(1)}%
//             </div>
//             <div className="text-xl font-medium text-gray-700 mb-4">Overall Score</div>
//             <div className="flex justify-center space-x-6 text-sm">
//               <div className="text-center">
//                 <div className="font-semibold text-gray-800">{totalAssessments}</div>
//                 <div className="text-gray-600">Skills Assessed</div>
//               </div>
//               <div className="text-center">
//                 <div className="font-semibold text-green-600">{skillLevels.Advanced}</div>
//                 <div className="text-gray-600">Advanced</div>
//               </div>
//               <div className="text-center">
//                 <div className="font-semibold text-yellow-600">{skillLevels.Intermediate}</div>
//                 <div className="text-gray-600">Intermediate</div>
//               </div>
//               <div className="text-center">
//                 <div className="font-semibold text-red-600">{skillLevels.Beginner}</div>
//                 <div className="text-gray-600">Beginner</div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Individual Skill Results */}
//         <div className="space-y-4">
//           <h3 className="text-xl font-semibold flex items-center">
//             <BarChart3 className="w-5 h-5 mr-2 text-blue-600" />
//             Detailed Skill Analysis
//           </h3>
          
//           {Object.entries(assessmentResults).map(([prereqId, result]) => {
//             const prereq = prerequisites.find(p => p.id === prereqId);
//             return (
//               <div key={prereqId} className={`results-card bg-white p-6 rounded-lg border border-gray-200 shadow-sm ${
//                 result.level === 'Advanced' ? 'skill-level-advanced' :
//                 result.level === 'Intermediate' ? 'skill-level-intermediate' :
//                 'skill-level-beginner'
//               }`}>
//                 <div className="flex items-center justify-between mb-4">
//                   <div>
//                     <h4 className="text-lg font-semibold">{prereq?.name}</h4>
//                     <p className="text-sm text-gray-600">{prereq?.description}</p>
//                   </div>
//                   <div className="text-right">
//                     <div className="text-2xl font-bold text-blue-600">{result.score.toFixed(1)}%</div>
//                     <div className={`text-sm font-medium px-2 py-1 rounded-full ${
//                       result.level === 'Advanced' ? 'badge-advanced bg-green-100 text-green-800' :
//                       result.level === 'Intermediate' ? 'badge-important bg-yellow-100 text-yellow-800' :
//                       'badge-critical bg-red-100 text-red-800'
//                     }`}>
//                       {result.level}
//                     </div>
//                   </div>
//                 </div>
                
//                 {/* Progress Bar */}
//                 <div className="progress-bar w-full bg-gray-200 rounded-full h-3 mb-4">
//                   <div 
//                     className={`progress-fill h-3 rounded-full transition-all duration-500 ${
//                       result.score >= 80 ? 'bg-green-500' :
//                       result.score >= 60 ? 'bg-yellow-500' :
//                       'bg-red-500'
//                     }`}
//                     style={{ width: `${result.score}%` }}
//                   />
//                 </div>

//                 {/* Difficulty Breakdown */}
//                 <div className="grid grid-cols-3 gap-4 mb-4">
//                   {Object.entries(result.difficulty_breakdown || {}).map(([difficulty, stats]) => {
//                     const percentage = stats.total > 0 ? (stats.correct / stats.total) * 100 : 0;
//                     return (
//                       <div key={difficulty} className="text-center">
//                         <div className={`text-sm font-medium capitalize mb-1 ${
//                           difficulty === 'beginner' ? 'text-green-600' :
//                           difficulty === 'intermediate' ? 'text-yellow-600' :
//                           'text-red-600'
//                         }`}>
//                           {difficulty}
//                         </div>
//                         <div className="text-lg font-semibold">{percentage.toFixed(0)}%</div>
//                         <div className="text-xs text-gray-500">{stats.correct}/{stats.total}</div>
//                       </div>
//                     );
//                   })}
//                 </div>

//                 <div className="text-sm text-gray-500">
//                   Completed: {result.correct_answers}/{result.total_questions} questions correct
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//         {/* Recommendations */}
//         <div className="glass-card bg-blue-50 p-6 rounded-lg border border-blue-200">
//           <h3 className="text-lg font-semibold text-blue-800 mb-4 flex items-center">
//             <TrendingUp className="w-5 h-5 mr-2" />
//             Next Steps & Recommendations
//           </h3>
          
//           <div className="space-y-3">
//             {overallScore < 60 && (
//               <div className="flex items-start space-x-3">
//                 <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
//                 <p className="text-sm text-gray-700">
//                   Focus on strengthening fundamental concepts in your weaker areas before moving to advanced topics.
//                 </p>
//               </div>
//             )}
            
//             {skillLevels.Beginner > 0 && (
//               <div className="flex items-start space-x-3">
//                 <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
//                 <p className="text-sm text-gray-700">
//                   Consider taking structured courses or tutorials for skills where you scored at beginner level.
//                 </p>
//               </div>
//             )}
            
//             {skillLevels.Advanced > 0 && (
//               <div className="flex items-start space-x-3">
//                 <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
//                 <p className="text-sm text-gray-700">
//                   Strong performance on advanced skills! Consider mentoring others or contributing to open-source projects.
//                 </p>
//               </div>
//             )}
            
//             <div className="flex items-start space-x-3">
//               <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
//               <p className="text-sm text-gray-700">
//                 Practice with real-world projects to apply your knowledge and gain hands-on experience.
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Action Buttons */}
//         <div className="flex justify-center space-x-4">
//           <button
//             onClick={() => setShowResults(false)}
//             className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors micro-bounce"
//           >
//             Back to Assessment
//           </button>
//           <button
//             onClick={() => {
//               setShowResults(false);
//               setCurrentStep(4);
//               setSelectedPrerequisites([]);
//               setAssessmentResults({});
//               setAssessmentQuestions({});
//             }}
//             className="btn-primary px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors micro-bounce"
//           >
//             Start New Assessment
//           </button>
//         </div>
//       </div>
//     );
//   };

//   return (
//     <div className="skills-container min-h-screen bg-gray-50 p-4">
//       <div className="max-w-6xl mx-auto">
//         {/* Progress Steps */}
//         {!showResults && (
//           <div className="progress-step mb-12">
//             <div className="flex items-center justify-center space-x-4">
//               <div className="flex items-center">
//                 <div className="progress-step-circle w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
//                   4
//                 </div>
//                 <span className="ml-3 font-medium text-gray-700">Target Level</span>
//               </div>
//               <div className={`progress-connector w-16 h-1 rounded ${currentStep >= 5 ? 'active bg-blue-600' : 'bg-gray-300'}`}></div>
//               <div className="flex items-center">
//                 <div className={`progress-step-circle w-10 h-10 ${currentStep >= 5 ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-600'} rounded-full flex items-center justify-center font-bold text-lg`}>
//                   5
//                 </div>
//                 <span className="ml-3 font-medium text-gray-700">Prerequisites & Assessment</span>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Main Content */}
//         {showResults ? renderResults() : 
//          showAssessment ? renderAssessment() : (
//           currentStep === 4 ? renderStep4() : renderStep5()
//         )}

//         {/* Navigation */}
//         {currentStep === 5 && !showAssessment && !showResults && (
//           <div className="flex justify-between mt-12 max-w-4xl mx-auto">
//             <button
//               onClick={() => setCurrentStep(4)}
//               className="text-gray-600 hover:text-gray-800 transition-colors flex items-center px-4 py-2 rounded-lg hover:bg-white micro-bounce"
//             >
//               ← Back to Level Selection
//             </button>
            
//             {Object.keys(assessmentResults).length === selectedPrerequisites.length && 
//              selectedPrerequisites.length > 0 && (
//               <button
//                 onClick={() => setShowResults(true)}
//                 className="btn-success bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center micro-bounce"
//               >
//                 View Complete Results
//                 <ChevronRight className="w-4 h-4 ml-2" />
//               </button>
//             )}
//           </div>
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
  Star, Zap, Shield, Users, Play, Pause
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
  const [assessmentQuestions, setAssessmentQuestions] = useState({});
  const [showAssessment, setShowAssessment] = useState(false);
  const [currentAssessment, setCurrentAssessment] = useState('');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [assessmentResults, setAssessmentResults] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showExplanations, setShowExplanations] = useState({});
  const [saveStatus, setSaveStatus] = useState('saved'); // 'saved', 'saving', 'unsaved'
  const [autoSaveEnabled, setAutoSaveEnabled] = useState(true);

  // Mock data (enhanced structure)
  const mockCustomLevels = [
    {
      id: 'junior',
      name: 'Junior Data Scientist',
      description: 'Entry-level position focusing on data analysis and basic modeling under supervision',
      experience_years: '0-2 years',
      icon: <Users className="w-5 h-5" />
    },
    {
      id: 'mid',
      name: 'Mid-Level Data Scientist',
      description: 'Independent work on data projects with moderate complexity and some mentoring responsibilities',
      experience_years: '2-4 years',
      icon: <Star className="w-5 h-5" />
    },
    {
      id: 'senior',
      name: 'Senior Data Scientist',
      description: 'Lead complex projects, mentor teams, and drive strategic data initiatives',
      experience_years: '4-7 years',
      icon: <Shield className="w-5 h-5" />
    },
    {
      id: 'lead',
      name: 'Lead Data Scientist',
      description: 'Manage multiple projects, lead cross-functional teams, and set technical direction',
      experience_years: '7-10 years',
      icon: <Zap className="w-5 h-5" />
    },
    {
      id: 'principal',
      name: 'Principal Data Scientist',
      description: 'Strategic leadership, architecture decisions, and organization-wide impact',
      experience_years: '10+ years',
      icon: <Award className="w-5 h-5" />
    }
  ];

  const mockPrerequisites = [
    {
      id: 'python',
      name: 'Python Programming',
      description: 'Programming fundamentals and data manipulation with Python',
      importance: 'Critical',
      related_topics: ['pandas', 'numpy', 'matplotlib', 'scikit-learn'],
      icon: <Brain className="w-5 h-5" />
    },
    {
      id: 'statistics',
      name: 'Statistical Learning',
      description: 'Statistical concepts, hypothesis testing, and probability theory',
      importance: 'Critical',
      related_topics: ['descriptive_stats', 'inferential_stats', 'hypothesis_testing', 'regression'],
      icon: <BarChart3 className="w-5 h-5" />
    },
    {
      id: 'machine_learning',
      name: 'Machine Learning',
      description: 'Supervised and unsupervised learning algorithms and techniques',
      importance: 'Critical',
      related_topics: ['supervised_learning', 'unsupervised_learning', 'model_evaluation', 'feature_engineering'],
      icon: <Brain className="w-5 h-5" />
    },
    {
      id: 'data_visualization',
      name: 'Data Visualization',
      description: 'Creating meaningful charts, graphs, and dashboards',
      importance: 'Important',
      related_topics: ['matplotlib', 'seaborn', 'plotly', 'tableau'],
      icon: <BarChart3 className="w-5 h-5" />
    },
    {
      id: 'sql',
      name: 'SQL & Databases',
      description: 'Database querying, joins, and data extraction techniques',
      importance: 'Important',
      related_topics: ['joins', 'aggregations', 'subqueries', 'database_design'],
      icon: <Brain className="w-5 h-5" />
    }
  ];

  const mockAssessmentQuestions = {
    python: {
      beginner: [
        {
          id: 'py_b_1',
          question: "What is the correct way to create a list in Python?",
          options: ["my_list = []", "my_list = ()", "my_list = {}", "my_list = <>"],
          correct: 0,
          explanation: "Lists in Python are created using square brackets []",
          difficulty: "beginner"
        },
        {
          id: 'py_b_2',
          question: "Which function is used to get the length of a list?",
          options: ["size()", "length()", "len()", "count()"],
          correct: 2,
          explanation: "len() is the built-in function to get the length of sequences in Python",
          difficulty: "beginner"
        }
      ],
      intermediate: [
        {
          id: 'py_i_1',
          question: "What does list comprehension [x**2 for x in range(5)] produce?",
          options: ["[0, 1, 4, 9, 16]", "[1, 2, 3, 4, 5]", "[0, 1, 2, 3, 4]", "[2, 4, 6, 8, 10]"],
          correct: 0,
          explanation: "List comprehension squares each number from 0 to 4",
          difficulty: "intermediate"
        }
      ],
      advanced: [
        {
          id: 'py_a_1',
          question: "What is the time complexity of dictionary lookup in Python?",
          options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
          correct: 0,
          explanation: "Dictionary lookup in Python is O(1) average case due to hash table implementation",
          difficulty: "advanced"
        }
      ]
    },
    machine_learning: {
      beginner: [
        {
          id: 'ml_b_1',
          question: "What is supervised learning?",
          options: [
            "Learning without labeled data",
            "Learning with labeled input-output pairs",
            "Learning through trial and error",
            "Learning from clustering"
          ],
          correct: 1,
          explanation: "Supervised learning uses labeled data to train models to predict outputs for new inputs",
          difficulty: "beginner"
        }
      ],
      intermediate: [
        {
          id: 'ml_i_1',
          question: "What is the purpose of cross-validation?",
          options: [
            "To increase training speed",
            "To reduce overfitting and assess model performance",
            "To clean the data",
            "To select features"
          ],
          correct: 1,
          explanation: "Cross-validation helps assess how well a model generalizes to unseen data",
          difficulty: "intermediate"
        }
      ],
      advanced: [
        {
          id: 'ml_a_1',
          question: "Which regularization technique adds the sum of absolute values of parameters?",
          options: ["L1 (Lasso)", "L2 (Ridge)", "Elastic Net", "Dropout"],
          correct: 0,
          explanation: "L1 regularization (Lasso) adds the sum of absolute values of parameters to the loss function",
          difficulty: "advanced"
        }
      ]
    }
  };

  useEffect(() => {
    setCustomLevels(mockCustomLevels);
    setPrerequisites(mockPrerequisites);
  }, []);

  // Auto-save functionality
  useEffect(() => {
    if (autoSaveEnabled && Object.keys(selectedAnswers).length > 0) {
      setSaveStatus('saving');
      const timer = setTimeout(() => {
        // Simulate auto-save
        setSaveStatus('saved');
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [selectedAnswers, autoSaveEnabled]);

  // Toast notification function
  const showToast = (message, type = 'info') => {
    console.log(`${type.toUpperCase()}: ${message}`);
  };

  const handleSaveProgress = () => {
    setSaveStatus('saving');
    // Simulate save operation
    setTimeout(() => {
      setSaveStatus('saved');
      showToast('Progress saved successfully!', 'success');
    }, 800);
  };

  const handleClearAnswers = () => {
    setSelectedAnswers({});
    setShowExplanations({});
    setSaveStatus('saved');
    showToast('All answers cleared', 'info');
  };

  const handleTargetLevelSelect = (levelId) => {
    setSelectedTargetLevel(levelId);
    const currentLevelIndex = mockCustomLevels.findIndex(l => l.name === userCurrentLevel);
    const targetLevelIndex = mockCustomLevels.findIndex(l => l.id === levelId);

    if (targetLevelIndex <= currentLevelIndex) {
      showToast(
        targetLevelIndex === currentLevelIndex
          ? 'You are already at this level. Consider aiming higher!'
          : 'This level is below your current level. Consider a more advanced goal.',
        'warning'
      );
    }

    setPrerequisites(mockPrerequisites);
    setSelectedPrerequisites([]);
    setAssessmentQuestions({});
    setAssessmentResults({});
    setShowAssessment(false);
    setShowResults(false);
  };

  const handlePrerequisiteToggle = (prereqId) => {
    setSelectedPrerequisites(prev => {
      const newSelection = prev.includes(prereqId)
        ? prev.filter(id => id !== prereqId)
        : [...prev, prereqId];
      
      const criticalMissing = prerequisites
        .filter(p => p.importance === 'Critical' && !newSelection.includes(p.id))
        .map(p => p.name);
      
      if (criticalMissing.length > 0 && newSelection.length > 0) {
        showToast(
          `Consider including critical skills: ${criticalMissing.join(', ')}`,
          'warning'
        );
      }
      
      return newSelection;
    });
  };

  const generateAssessmentQuestions = async () => {
    if (selectedPrerequisites.length === 0) {
      showToast('Please select at least one prerequisite to assess.', 'error');
      return;
    }

    setIsLoading(true);
    
    setTimeout(() => {
      const questions = {};
      selectedPrerequisites.forEach(prereqId => {
        if (mockAssessmentQuestions[prereqId]) {
          questions[prereqId] = mockAssessmentQuestions[prereqId];
        } else {
          questions[prereqId] = {
            beginner: [{
              id: `${prereqId}_b_1`,
              question: `What is a fundamental concept in ${prereqId.replace('_', ' ')}?`,
              options: ["Basic Concept A", "Basic Concept B", "Basic Concept C", "Basic Concept D"],
              correct: 0,
              explanation: `Basic explanation for ${prereqId.replace('_', ' ')}`,
              difficulty: "beginner"
            }],
            intermediate: [{
              id: `${prereqId}_i_1`,
              question: `Which technique is commonly used in ${prereqId.replace('_', ' ')}?`,
              options: ["Technique A", "Technique B", "Technique C", "Technique D"],
              correct: 1,
              explanation: `Intermediate explanation for ${prereqId.replace('_', ' ')}`,
              difficulty: "intermediate"
            }],
            advanced: [{
              id: `${prereqId}_a_1`,
              question: `What is an advanced concept in ${prereqId.replace('_', ' ')}?`,
              options: ["Advanced A", "Advanced B", "Advanced C", "Advanced D"],
              correct: 2,
              explanation: `Advanced explanation for ${prereqId.replace('_', ' ')}`,
              difficulty: "advanced"
            }]
          };
        }
      });
      
      setAssessmentQuestions(questions);
      setIsLoading(false);
      setCurrentStep(5);
      showToast('AI assessment questions generated successfully!', 'success');
    }, 2000);
  };

  const startAssessment = (prereqId) => {
    if (!assessmentQuestions[prereqId]) {
      showToast('No questions available for this skill.', 'error');
      return;
    }
    setCurrentAssessment(prereqId);
    setCurrentQuestionIndex(0);
    setShowAssessment(true);
    setUserAnswers({});
    setSelectedAnswers({});
    setShowExplanations({});
  };

  const handleAnswerSelect = (questionId, answerIndex) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }));
    setSaveStatus('unsaved');
    
    // Show explanation after selection
    setTimeout(() => {
      setShowExplanations(prev => ({
        ...prev,
        [questionId]: true
      }));
    }, 500);
  };

  const completePrerequisiteAssessment = () => {
    const currentQuestions = assessmentQuestions[currentAssessment];
    const allQuestions = [
      ...currentQuestions.beginner,
      ...currentQuestions.intermediate,
      ...currentQuestions.advanced
    ];

    let correctAnswers = 0;
    const answerDetails = {};

    allQuestions.forEach(question => {
      const userAnswer = selectedAnswers[question.id];
      const isCorrect = userAnswer === question.correct;
      if (isCorrect) correctAnswers++;
      
      answerDetails[question.id] = {
        questionId: question.id,
        answer: userAnswer,
        correct: question.correct,
        isCorrect,
        explanation: question.explanation,
        difficulty: question.difficulty
      };
    });

    const score = (correctAnswers / allQuestions.length) * 100;
    let level = 'Beginner';
    if (score >= 80) level = 'Advanced';
    else if (score >= 60) level = 'Intermediate';

    const difficultyBreakdown = {
      beginner: { correct: 0, total: 0 },
      intermediate: { correct: 0, total: 0 },
      advanced: { correct: 0, total: 0 }
    };

    Object.values(answerDetails).forEach(answer => {
      difficultyBreakdown[answer.difficulty].total++;
      if (answer.isCorrect) {
        difficultyBreakdown[answer.difficulty].correct++;
      }
    });

    const result = {
      prerequisite_id: currentAssessment,
      score: score,
      level: level,
      correct_answers: correctAnswers,
      total_questions: allQuestions.length,
      difficulty_breakdown: difficultyBreakdown,
      completed_at: new Date().toISOString(),
      answers: answerDetails
    };

    setAssessmentResults(prev => ({
      ...prev,
      [currentAssessment]: result
    }));

    showToast(`Assessment Complete! Score: ${score.toFixed(1)}% - Level: ${level}`, 'success');
    setShowAssessment(false);
    setSelectedAnswers({});
    setShowExplanations({});
  };

  const renderStep4 = () => (
    <div className="step-container">
      <div className="step-header">
        <div className="flex items-center justify-center mb-6">
          <Target className="w-10 h-10 text-blue-600 mr-4 float-animation" />
          <h1 className="step-title">Choose Your Target Level</h1>
        </div>
        <p className="step-subtitle">
          Current Level: <span className="font-bold text-blue-600">{userCurrentLevel}</span>
          <br />
          Select your desired level for <span className="font-bold text-purple-600">{userGoal}</span>
        </p>
      </div>

      <div className="step-content">
        <div className="grid gap-6 max-w-5xl mx-auto">
          {customLevels.map((level) => (
            <div
              key={level.id}
              className={`level-card cursor-pointer transition-all duration-300 ${
                selectedTargetLevel === level.id ? 'selected' : ''
              }`}
              onClick={() => handleTargetLevelSelect(level.id)}
            >
              <div className="level-card-header">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-100 rounded-xl">
                    {level.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="level-card-title flex items-center gap-3">
                      {level.name}
                      {selectedTargetLevel === level.id && (
                        <CheckCircle className="w-6 h-6 text-blue-500" />
                      )}
                    </h3>
                    <p className="level-card-description">{level.description}</p>
                    <p className="level-card-meta">{level.experience_years}</p>
                  </div>
                  <ChevronRight className={`w-6 h-6 text-gray-400 transition-transform duration-300 ${
                    selectedTargetLevel === level.id ? 'rotate-90' : ''
                  }`} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="step-actions">
        <div className="step-actions-left">
          <button className="btn-base btn-secondary">
            <ArrowLeft className="w-4 h-4" />
            Previous Step
          </button>
        </div>
        <div className="step-actions-right">
          {selectedTargetLevel && (
            <button
              onClick={() => setCurrentStep(5)}
              className="btn-base btn-primary"
            >
              Continue to Prerequisites
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );

  const renderStep5 = () => (
    <div className="step-container">
      <div className="step-header">
        <div className="flex items-center justify-center mb-6">
          <BookOpen className="w-10 h-10 text-green-600 mr-4 float-animation" />
          <h1 className="step-title">Select Prerequisites to Assess</h1>
        </div>
        <p className="step-subtitle">
          Choose the skills you want to assess and improve for
          <span className="font-bold text-green-600 ml-2">
            {customLevels.find(l => l.id === selectedTargetLevel)?.name}
          </span>
        </p>
      </div>

      <div className="step-content">
        <div className="grid gap-4 max-w-5xl mx-auto mb-8">
          {prerequisites.map((prereq) => (
            <div
              key={prereq.id}
              className={`prerequisite-card cursor-pointer ${
                selectedPrerequisites.includes(prereq.id) ? 'selected' : ''
              }`}
              onClick={() => handlePrerequisiteToggle(prereq.id)}
            >
              <div className="prerequisite-card-content">
                <div className={`premium-checkbox ${
                  selectedPrerequisites.includes(prereq.id) ? 'checked' : ''
                }`}>
                  {selectedPrerequisites.includes(prereq.id) && (
                    <Check className="w-4 h-4 text-white stroke-[3] relative z-10" />
                  )}
                </div>
                
                <div className="prerequisite-card-main">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="text-gray-600">{prereq.icon}</div>
                    <h3 className="prerequisite-card-title">{prereq.name}</h3>
                  </div>
                  <p className="prerequisite-card-description">{prereq.description}</p>
                  
                  <div className="prerequisite-tags">
                    {prereq.related_topics?.slice(0, 4).map((topic) => (
                      <span key={topic} className="prerequisite-tag">
                        {topic.replace('_', ' ')}
                      </span>
                    ))}
                  </div>
                  
                  {assessmentResults[prereq.id] && (
                    <div className="assessment-status">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="assessment-status-text">
                        Assessed: {assessmentResults[prereq.id].score.toFixed(1)}% ({assessmentResults[prereq.id].level})
                      </span>
                    </div>
                  )}
                </div>
                
                <span className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap ${
                  prereq.importance === 'Critical' ? 'bg-red-100 text-red-800 border border-red-300' :
                  prereq.importance === 'Important' ? 'bg-yellow-100 text-yellow-800 border border-yellow-300' :
                  'bg-blue-100 text-blue-800 border border-blue-300'
                }`}>
                  {prereq.importance}
                </span>
              </div>
            </div>
          ))}
        </div>

        {selectedPrerequisites.length > 0 && (
          <div className="premium-card bg-blue-50 p-6 max-w-5xl mx-auto mb-8">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold text-blue-800 text-lg">
                Selected Prerequisites ({selectedPrerequisites.length})
              </h4>
              <button
                onClick={() => setSelectedPrerequisites([])}
                className="text-blue-600 hover:text-blue-800 font-medium micro-bounce"
              >
                Clear All
              </button>
            </div>
            <div className="flex flex-wrap gap-3">
              {selectedPrerequisites.map(prereqId => {
                const prereq = prerequisites.find(p => p.id === prereqId);
                return (
                  <span key={prereqId} className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-blue-200 shadow-sm">
                    {prereq?.name}
                    <X 
                      className="w-4 h-4 cursor-pointer hover:text-red-500 transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePrerequisiteToggle(prereqId);
                      }}
                    />
                  </span>
                );
              })}
            </div>
          </div>
        )}

        {selectedPrerequisites.length > 0 && (
          <div className="text-center">
            <button
              onClick={generateAssessmentQuestions}
              disabled={isLoading}
              className="btn-base btn-success disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <div className="loading-spinner w-5 h-5 mr-2"></div>
                  Generating AI Questions...
                </>
              ) : (
                <>
                  Generate Assessment Questions
                  <Brain className="w-5 h-5 float-animation" />
                </>
              )}
            </button>
          </div>
        )}

        {Object.keys(assessmentQuestions).length > 0 && (
          <div className="premium-card elevated mt-8 p-8 bg-gradient-to-r from-blue-50 to-green-50 max-w-5xl mx-auto">
            <h3 className="text-2xl font-bold mb-6 flex items-center text-gray-800">
              <Brain className="w-6 h-6 mr-3 text-blue-600 float-animation" />
              AI-Generated Assessments Ready
            </h3>
            <div className="grid gap-4">
              {selectedPrerequisites.map(prereqId => {
                const prereq = prerequisites.find(p => p.id === prereqId);
                const hasResult = assessmentResults[prereqId];
                const questionsCount = assessmentQuestions[prereqId] ? 
                  Object.values(assessmentQuestions[prereqId]).flat().length : 0;

                return (
                  <div key={prereqId} className="flex items-center justify-between p-6 bg-white rounded-2xl border border-gray-200 shadow-sm">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="text-gray-600">{prereq?.icon}</div>
                        <span className="font-bold text-lg text-gray-800">{prereq?.name}</span>
                        {hasResult && (
                          <span className="text-xs bg-green-100 text-green-800 px-3 py-1 rounded-full border border-green-300 font-semibold">
                            Completed
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-gray-600 flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          ~{questionsCount * 2} min
                        </span>
                        <span className="flex items-center gap-1">
                          <BarChart3 className="w-4 h-4" />
                          {questionsCount} questions
                        </span>
                      </div>
                      {hasResult && (
                        <div className="text-sm font-semibold text-green-600 mt-2">
                          Score: {hasResult.score.toFixed(1)}% • Level: {hasResult.level}
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => startAssessment(prereqId)}
                      className={`btn-base ${hasResult ? 'btn-secondary' : 'btn-primary'}`}
                    >
                      {hasResult ? (
                        <>
                          <RotateCcw className="w-4 h-4" />
                          Retake
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4" />
                          Start Assessment
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>

            {Object.keys(assessmentResults).length > 0 && (
              <div className="mt-8 p-6 bg-green-50 rounded-2xl border border-green-200">
                <h4 className="font-bold text-green-800 mb-4 text-lg">Assessment Progress</h4>
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-sm font-semibold text-green-600">
                    Completed: {Object.keys(assessmentResults).length} / {selectedPrerequisites.length}
                  </span>
                  <div className="flex-1 question-progress-bar">
                    <div 
                      className="question-progress-fill"
                      style={{ 
                        width: `${(Object.keys(assessmentResults).length / selectedPrerequisites.length) * 100}%` 
                      }}
                    />
                  </div>
                </div>
                
                {Object.keys(assessmentResults).length === selectedPrerequisites.length && (
                  <div className="p-4 bg-white rounded-xl border border-green-300">
                    <div className="text-center">
                      <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-3" />
                      <p className="font-bold text-green-800 text-lg">All Assessments Complete!</p>
                      <p className="text-sm text-gray-600 mt-2">
                        Average Score: {(
                          Object.values(assessmentResults).reduce((sum, result) => sum + result.score, 0) / 
                          Object.values(assessmentResults).length
                        ).toFixed(1)}%
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="step-actions">
        <div className="step-actions-left">
          <button
            onClick={() => setCurrentStep(4)}
            className="btn-base btn-secondary"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Level Selection
          </button>
        </div>
        <div className="step-actions-right">
          {Object.keys(assessmentResults).length === selectedPrerequisites.length && 
           selectedPrerequisites.length > 0 && (
            <button
              onClick={() => setShowResults(true)}
              className="btn-base btn-success"
            >
              View Complete Results
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );

  const renderAssessment = () => {
    const currentQuestions = assessmentQuestions[currentAssessment];
    if (!currentQuestions) return null;

    const allQuestions = [
      ...currentQuestions.beginner,
      ...currentQuestions.intermediate,
      ...currentQuestions.advanced
    ];
    
    const currentQuestion = allQuestions[currentQuestionIndex];
    const prereqName = prerequisites.find(p => p.id === currentAssessment)?.name;
    const totalAnswered = Object.keys(selectedAnswers).length;

    return (
      <div className="question-container">
        <div className="question-progress">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold flex items-center text-gray-800">
              <Brain className="w-6 h-6 mr-3 text-blue-600 float-animation" />
              Assessment: {prereqName}
            </h2>
            <div className="text-right">
              <span className="text-sm font-semibold text-gray-600">
                Question {currentQuestionIndex + 1} of {allQuestions.length}
              </span>
              <div className={`text-xs font-bold mt-1 px-2 py-1 rounded-full capitalize ${
                currentQuestion.difficulty === 'beginner' ? 'question-difficulty beginner' :
                currentQuestion.difficulty === 'intermediate' ? 'question-difficulty intermediate' :
                'question-difficulty advanced'
              }`}>
                {currentQuestion.difficulty} Level
              </div>
            </div>
          </div>
          
          <div className="question-progress-bar">
            <div 
              className="question-progress-fill"
              style={{ width: `${((currentQuestionIndex + 1) / allQuestions.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="question-card">
          <div className={`question-difficulty ${currentQuestion.difficulty}`}>
            {currentQuestion.difficulty}
          </div>
          
          <div className="question-header">
            <div className={`question-number ${currentQuestion.difficulty}`}>
              {currentQuestionIndex + 1}
            </div>
            <h3 className="question-text">
              {currentQuestion.question}
            </h3>
          </div>
          
          <div className="answer-options">
            {currentQuestion.options.map((option, index) => (
              <div key={index}>
                <button
                  onClick={() => handleAnswerSelect(currentQuestion.id, index)}
                  className={`answer-option w-full ${
                    selectedAnswers[currentQuestion.id] === index ? 'selected' : ''
                  }`}
                >
                  <div className="answer-content">
                    <div className="answer-letter">
                      {String.fromCharCode(65 + index)}
                    </div>
                    <span className="answer-text">
                      {option}
                    </span>
                  </div>
                </button>
                
                {showExplanations[currentQuestion.id] && selectedAnswers[currentQuestion.id] === index && (
                  <div className="answer-explanation show">
                    <div className="answer-explanation-text">
                      <strong>Explanation:</strong> {currentQuestion.explanation}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="save-clear-container">
            <div className="save-status">
              <div className={`save-status ${saveStatus}`}>
                {saveStatus === 'saving' ? (
                  <>
                    <div className="loading-spinner w-4 h-4 mr-2"></div>
                    Saving...
                  </>
                ) : saveStatus === 'saved' ? (
                  <>
                    <Check className="w-4 h-4 mr-2 text-green-500" />
                    Saved
                  </>
                ) : (
                  <>
                    <Clock className="w-4 h-4 mr-2 text-yellow-500" />
                    Unsaved changes
                  </>
                )}
              </div>
            </div>
            
            <div className="flex gap-3">
              <button onClick={handleSaveProgress} className="btn-save">
                <Save className="w-4 h-4" />
                Save Progress
              </button>
              <button onClick={handleClearAnswers} className="btn-clear">
                <RotateCcw className="w-4 h-4" />
                Clear
              </button>
            </div>

            {autoSaveEnabled && (
              <div className="auto-save-indicator">
                <div className="auto-save-dot"></div>
                Auto-save enabled
              </div>
            )}
          </div>
        </div>

        <div className="step-actions">
          <div className="step-actions-left">
            <button
              onClick={() => setShowAssessment(false)}
              className="btn-base btn-secondary"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Prerequisites
            </button>
          </div>
          
          <div className="step-actions-right">
            <div className="flex items-center gap-4">
              <div className="text-sm text-gray-600 font-medium">
                {totalAnswered} of {allQuestions.length} answered
              </div>
              
              {currentQuestionIndex > 0 && (
                <button
                  onClick={() => setCurrentQuestionIndex(prev => prev - 1)}
                  className="btn-base btn-secondary"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Previous
                </button>
              )}
              
              {currentQuestionIndex < allQuestions.length - 1 ? (
                <button
                  onClick={() => setCurrentQuestionIndex(prev => prev + 1)}
                  className="btn-base btn-primary"
                  disabled={!selectedAnswers[currentQuestion.id]}
                >
                  Next
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={completePrerequisiteAssessment}
                  disabled={totalAnswered < allQuestions.length}
                  className="btn-base btn-success disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Complete Assessment
                  <CheckCircle className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderResults = () => {
    const totalAssessments = Object.keys(assessmentResults).length;
    const overallScore = totalAssessments > 0 ? 
      Object.values(assessmentResults).reduce((sum, result) => sum + result.score, 0) / totalAssessments : 0;
    
    const skillLevels = {
      'Beginner': Object.values(assessmentResults).filter(r => r.level === 'Beginner').length,
      'Intermediate': Object.values(assessmentResults).filter(r => r.level === 'Intermediate').length,
      'Advanced': Object.values(assessmentResults).filter(r => r.level === 'Advanced').length
    };

    return (
      <div className="results-container">
        <div className="results-hero">
          <div className="flex items-center justify-center mb-6">
            <Award className="w-12 h-12 text-purple-600 mr-4 float-animation" />
            <h1 className="step-title">Assessment Results</h1>
          </div>
          <p className="step-subtitle">
            Complete analysis of your skills for <span className="font-bold text-purple-600">{userGoal}</span>
          </p>
        </div>

        {/* Overall Score Card */}
        <div className="overall-score-card">
          <div className="text-center">
            <div className="overall-score-display">
              {overallScore.toFixed(1)}%
            </div>
            <div className="text-xl font-bold text-gray-700 mb-6">Overall Score</div>
            
            <div className="score-stats">
              <div className="score-stat">
                <div className="score-stat-value">{totalAssessments}</div>
                <div className="score-stat-label">Skills Assessed</div>
              </div>
              <div className="score-stat">
                <div className="score-stat-value advanced">{skillLevels.Advanced}</div>
                <div className="score-stat-label">Advanced</div>
              </div>
              <div className="score-stat">
                <div className="score-stat-value intermediate">{skillLevels.Intermediate}</div>
                <div className="score-stat-label">Intermediate</div>
              </div>
              <div className="score-stat">
                <div className="score-stat-value beginner">{skillLevels.Beginner}</div>
                <div className="score-stat-label">Beginner</div>
              </div>
            </div>
          </div>
        </div>

        {/* Individual Skill Results */}
        <div className="skill-analysis-grid">
          <h3 className="text-2xl font-bold flex items-center mb-6 text-gray-800">
            <BarChart3 className="w-6 h-6 mr-3 text-blue-600" />
            Detailed Skill Analysis
          </h3>
          
          {Object.entries(assessmentResults).map(([prereqId, result]) => {
            const prereq = prerequisites.find(p => p.id === prereqId);
            return (
              <div key={prereqId} className={`skill-analysis-card ${result.level.toLowerCase()}`}>
                <div className="skill-analysis-header">
                  <div className="skill-analysis-info">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="text-gray-600">{prereq?.icon}</div>
                      <h4 className="skill-analysis-title">{prereq?.name}</h4>
                    </div>
                    <p className="skill-analysis-description">{prereq?.description}</p>
                  </div>
                  <div className="skill-analysis-score">
                    <div className="skill-score-value">{result.score.toFixed(1)}%</div>
                    <div className={`skill-level-badge ${result.level.toLowerCase()}`}>
                      {result.level}
                    </div>
                  </div>
                </div>
                
                {/* Progress Bar */}
                <div className="skill-progress-section">
                  <div className="skill-progress-bar">
                    <div 
                      className={`skill-progress-fill ${result.level.toLowerCase()}`}
                      style={{ width: `${result.score}%` }}
                    />
                  </div>
                </div>

                {/* Difficulty Breakdown */}
                <div className="difficulty-breakdown">
                  {Object.entries(result.difficulty_breakdown || {}).map(([difficulty, stats]) => {
                    const percentage = stats.total > 0 ? (stats.correct / stats.total) * 100 : 0;
                    return (
                      <div key={difficulty} className="difficulty-stat">
                        <div className={`difficulty-stat-label ${difficulty}`}>
                          {difficulty}
                        </div>
                        <div className="difficulty-stat-value">{percentage.toFixed(0)}%</div>
                        <div className="difficulty-stat-fraction">{stats.correct}/{stats.total}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Recommendations */}
        <div className="recommendations-card">
          <div className="recommendations-header">
            <TrendingUp className="w-6 h-6 text-blue-600" />
            <h3 className="recommendations-title">Next Steps & Recommendations</h3>
          </div>
          
          <div className="recommendations-list">
            {overallScore < 60 && (
              <div className="recommendation-item">
                <div className="recommendation-icon critical"></div>
                <p className="recommendation-text">
                  Focus on strengthening fundamental concepts in your weaker areas before moving to advanced topics.
                </p>
              </div>
            )}
            
            {skillLevels.Beginner > 0 && (
              <div className="recommendation-item">
                <div className="recommendation-icon important"></div>
                <p className="recommendation-text">
                  Consider taking structured courses or tutorials for skills where you scored at beginner level.
                </p>
              </div>
            )}
            
            {skillLevels.Advanced > 0 && (
              <div className="recommendation-item">
                <div className="recommendation-icon success"></div>
                <p className="recommendation-text">
                  Strong performance on advanced skills! Consider mentoring others or contributing to open-source projects.
                </p>
              </div>
            )}
            
            <div className="recommendation-item">
              <div className="recommendation-icon info"></div>
              <p className="recommendation-text">
                Practice with real-world projects to apply your knowledge and gain hands-on experience.
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="step-actions">
          <div className="step-actions-left">
            <button
              onClick={() => setShowResults(false)}
              className="btn-base btn-secondary"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Assessment
            </button>
          </div>
          <div className="step-actions-right">
            <button
              onClick={() => {
                setShowResults(false);
                setCurrentStep(4);
                setSelectedPrerequisites([]);
                setAssessmentResults({});
                setAssessmentQuestions({});
              }}
              className="btn-base btn-primary"
            >
              <RotateCcw className="w-4 h-4" />
              Start New Assessment
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="skills-container">
      <div className="max-w-7xl mx-auto">
        {/* Progress Steps */}
        {!showResults && (
          <div className="progress-step">
            <div className="progress-step-container">
              <div className="flex items-center">
                <div className={`progress-step-circle ${currentStep >= 4 ? 'completed' : 'inactive'}`}>
                  4
                </div>
                <span className="progress-step-label">Target Level</span>
              </div>
              <div className={`progress-connector ${currentStep >= 5 ? 'active' : ''}`}></div>
              <div className="flex items-center">
                <div className={`progress-step-circle ${currentStep >= 5 ? 'completed' : 'inactive'}`}>
                  5
                </div>
                <span className="progress-step-label">Prerequisites & Assessment</span>
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        {showResults ? renderResults() : 
         showAssessment ? renderAssessment() : (
          currentStep === 4 ? renderStep4() : renderStep5()
        )}
      </div>
    </div>
  );
};

export default Skills;










