
// import React, { useState, useEffect } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';
// import { 
//   ChevronRight, CheckCircle, AlertCircle, BookOpen, Target, Brain, Check, X, 
//   Clock, Award, TrendingUp, BarChart3, Save, RotateCcw, ArrowLeft, ArrowRight,
//   Star, Zap, Shield, Users, Loader, AlertTriangle, GitBranch, Cpu, Database,
//   Code, Calculator, LineChart, Settings, Layers, FileStack, Play, Download,
//   Filter
// } from 'lucide-react';
// import { toast } from 'react-toastify';
// import '../assets/style_skills.css';

// const Skills = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
  
//   const { 
//     userGoal: passedGoal, 
//     userCurrentLevel: passedLevel, 
//     customLevels: passedLevels, 
//     assessmentScore,
//     sessionId
//   } = location.state || {};
  
//   // Workflow state management
//   const [currentStep, setCurrentStep] = useState(1);
//   const [userGoal, setUserGoal] = useState(passedGoal || '');
//   const [userCurrentLevel, setUserCurrentLevel] = useState(passedLevel || '');
  
//   // Skills selection state
//   const [availableSkills, setAvailableSkills] = useState([]);
//   const [selectedSkills, setSelectedSkills] = useState([]);
//   const [skillStack, setSkillStack] = useState([]);
  
//   // Level selection state
//   const [customLevels, setCustomLevels] = useState([]);
//   const [selectedTargetLevel, setSelectedTargetLevel] = useState('');
  
//   // Topics selection state
//   const [targetTopics, setTargetTopics] = useState([]);
//   const [selectedTargetTopics, setSelectedTargetTopics] = useState([]);
//   const [topicStack, setTopicStack] = useState([]);
//   const [topicFilter, setTopicFilter] = useState('all'); // 'all', 'beginner', 'moderate', 'advanced'
  
//   // Assessment state
//   const [mockTest, setMockTest] = useState(null);
//   const [showAssessment, setShowAssessment] = useState(false);
//   const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
//   const [userAnswers, setUserAnswers] = useState({});
//   const [testStartTime, setTestStartTime] = useState(null);
//   const [testType, setTestType] = useState('');
  
//   // Results state
//   const [assessmentResults, setAssessmentResults] = useState(null);
//   const [showResults, setShowResults] = useState(false);
//   const [skillsAssessmentCompleted, setSkillsAssessmentCompleted] = useState(false);
  
//   // UI state
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState('');

//   const API_BASE_URL = 'http://localhost:8000';

//   // ============================================================================
//   // WORKFLOW STEP 1: INITIALIZATION & SKILLS SELECTION
//   // ============================================================================

//   useEffect(() => {
//     if (sessionId && passedGoal && passedLevel && passedLevels) {
//       // We have data from initial assessment, proceed to skills selection
//       setUserGoal(passedGoal);
//       setUserCurrentLevel(passedLevel);
//       setCustomLevels(passedLevels);
//       fetchAvailableSkills();
//     } else {
//       // Redirect if no session data
//       navigate('/', { replace: true });
//     }
//   }, [sessionId, passedGoal, passedLevel, passedLevels, navigate]);

//   // STEP 1: Fetch available skills
//   const fetchAvailableSkills = async () => {
//     setIsLoading(true);
//     setError('');
//     try {
//       const response = await fetch(`${API_BASE_URL}/api/get-skills/${sessionId}`);
//       if (!response.ok) throw new Error('Failed to fetch skills');
      
//       const data = await response.json();
//       setAvailableSkills(data.skills || []);
      
//       if (data.skills && data.skills.length > 0) {
//         showToast(`Loaded ${data.skills.length} skills for ${userGoal}`, 'success');
//       }
//     } catch (error) {
//       console.error('Error fetching skills:', error);
//       setError('Failed to load skills. Please try again.');
//       showToast('Failed to load skills', 'error');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // STEP 1: Handle skill selection
//   const handleSkillToggle = (skillId) => {
//     setSelectedSkills(prev => 
//       prev.includes(skillId) 
//         ? prev.filter(id => id !== skillId)
//         : [...prev, skillId]
//     );
//   };


//   //navigate to roadmap page 
//   const handleRoadmap = async()=>{
//     navigate("/roadmap")
//   }


//   // STEP 1: Generate skills mock test
//   const generateSkillsTest = async () => {
//     if (selectedSkills.length === 0) {
//       showToast('Please select at least one skill', 'error');
//       return;
//     }

//     setIsLoading(true);
//     setError('');
    
//     try {
//       // Store selected skills and calculate skill stack
//       const allSkillIds = availableSkills.map(skill => skill.id);
//       const remainingSkills = allSkillIds.filter(id => !selectedSkills.includes(id));
//       setSkillStack(remainingSkills);

//       // Generate test
//       const response = await fetch(`${API_BASE_URL}/api/generate-skills-mock-test`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           session_id: sessionId,
//           selected_skills: selectedSkills,
//           total_questions: selectedSkills.length * 5 // 5 questions per skill
//         })
//       });

//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.detail || 'Failed to create test');
//       }

//       const testData = await response.json();

//       if (!testData.questions || testData.questions.length === 0) {
//         throw new Error('No questions were generated');
//       }

//       setMockTest(testData);
//       setShowAssessment(true);
//       setCurrentQuestionIndex(0);
//       setUserAnswers({});
//       setTestStartTime(Date.now());
//       setTestType('skills');
      
//       showToast(`Skills test ready! ${testData.total_questions} questions`, 'success');
//     } catch (error) {
//       console.error('Test generation error:', error);
//       setError(error.message);
//       showToast(error.message, 'error');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // ============================================================================
//   // WORKFLOW STEP 2: TARGET LEVEL SELECTION (AFTER SKILLS ASSESSMENT)
//   // ============================================================================

//   // STEP 2: Handle target level selection
//   const handleTargetLevelSelect = (levelName) => {
//     const currentLevelIndex = customLevels.findIndex(level => level === userCurrentLevel);
//     const selectedLevelIndex = customLevels.findIndex(level => level === levelName);
    
//     if (selectedLevelIndex <= currentLevelIndex) {
//       showToast('Please select a target level higher than your current level', 'error');
//       return;
//     }
    
//     setSelectedTargetLevel(levelName);
//     showToast(`Target level set to: ${levelName}`, 'success');
//   };

//   // ============================================================================
//   // WORKFLOW STEP 3: TOPICS SELECTION (MODIFIED: ALL LEVELS)
//   // ============================================================================

//   // STEP 3: Fetch topics for ALL levels
//   const fetchAllLevelsTopics = async () => {
//     setIsLoading(true);
//     setError('');
//     try {
//       // MODIFIED: Call endpoint without target_level parameter to get all levels
//       const response = await fetch(
//         `${API_BASE_URL}/api/get-level-topics/${sessionId}`
//       );
      
//       if (!response.ok) throw new Error('Failed to fetch topics');
      
//       const data = await response.json();
//       setTargetTopics(data.topics || []);
      
//       if (data.topics && data.topics.length > 0) {
//         showToast(`Loaded ${data.topics.length} topics from all levels`, 'success');
//       }
//     } catch (error) {
//       console.error('Error fetching topics:', error);
//       setError('Failed to load topics. Please try again.');
//       showToast('Failed to load topics', 'error');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // STEP 3: Handle topic selection
//   const handleTopicToggle = (topicId) => {
//     setSelectedTargetTopics(prev => 
//       prev.includes(topicId) 
//         ? prev.filter(id => id !== topicId)
//         : [...prev, topicId]
//     );
//   };

//   // STEP 3: Filter topics by level
//   const getFilteredTopics = () => {
//     if (topicFilter === 'all') {
//       return targetTopics;
//     }
    
//     const levelMap = {
//       'beginner': 'Beginner Level',
//       'moderate': 'Moderate Level', 
//       'advanced': 'Advanced Level'
//     };
    
//     return targetTopics.filter(topic => topic.level === levelMap[topicFilter]);
//   };

//   // STEP 3: Get level badge color
//   const getLevelBadgeColor = (level) => {
//     switch (level) {
//       case 'Beginner Level': return 'level-beginner';
//       case 'Moderate Level': return 'level-moderate';
//       case 'Advanced Level': return 'level-advanced';
//       default: return 'level-beginner';
//     }
//   };

//   // STEP 3: Generate topics mock test
//   const generateTopicsTest = async () => {
//     if (selectedTargetTopics.length === 0) {
//       showToast('Please select at least one topic', 'error');
//       return;
//     }

//     setIsLoading(true);
//     setError('');
    
//     try {
//       // Store selected topics and calculate topic stack
//       const allTopicIds = targetTopics.map(topic => topic.id);
//       const remainingTopics = allTopicIds.filter(id => !selectedTargetTopics.includes(id));
//       setTopicStack(remainingTopics);

//       // Generate test
//       const response = await fetch(`${API_BASE_URL}/api/generate-topics-mock-test`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           session_id: sessionId,
//           selected_topics: selectedTargetTopics,
//           total_questions: selectedTargetTopics.length * 5 // 5 questions per topic
//         })
//       });

//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.detail || 'Failed to create test');
//       }

//       const testData = await response.json();

//       if (!testData.questions || testData.questions.length === 0) {
//         throw new Error('No questions were generated');
//       }

//       setMockTest(testData);
//       setShowAssessment(true);
//       setCurrentQuestionIndex(0);
//       setUserAnswers({});
//       setTestStartTime(Date.now());
//       setTestType('topics');
      
//       showToast(`Topics test ready! ${testData.total_questions} questions`, 'success');
//     } catch (error) {
//       console.error('Test generation error:', error);
//       setError(error.message);
//       showToast(error.message, 'error');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // ============================================================================
//   // WORKFLOW STEP 4: ASSESSMENT & RESULTS
//   // ============================================================================

//   // STEP 4: Handle answer selection
//   const handleAnswerSelect = (questionId, answerIndex) => {
//     setUserAnswers(prev => ({
//       ...prev,
//       [questionId]: answerIndex
//     }));
//   };

//   // STEP 4: Submit assessment
//   const submitAssessment = async () => {
//     if (!mockTest) return;

//     const answeredCount = Object.keys(userAnswers).length;
//     if (answeredCount < mockTest.total_questions) {
//       showToast(`Please answer all questions (${answeredCount}/${mockTest.total_questions} answered)`, 'error');
//       return;
//     }

//     setIsLoading(true);
    
//     try {
//       const timeTaken = testStartTime ? Math.floor((Date.now() - testStartTime) / 1000) : 0;
      
//       const response = await fetch(`${API_BASE_URL}/api/submit-mock-test`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           test_id: mockTest.test_id,
//           answers: userAnswers,
//           time_taken_seconds: timeTaken
//         })
//       });

//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.detail || 'Failed to submit');
//       }

//       const results = await response.json();
      
//       setAssessmentResults(results);
//       setShowResults(true);
//       setShowAssessment(false);
      
//       // Mark skills assessment as completed if this was a skills test
//       if (testType === 'skills') {
//         setSkillsAssessmentCompleted(true);
//       }
      
//       showToast(`Assessment complete! Score: ${results.overall_score}%`, 'success');
//     } catch (error) {
//       console.error('Submission error:', error);
//       showToast(error.message, 'error');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // ============================================================================
//   // HELPER FUNCTIONS
//   // ============================================================================

//   const showToast = (message, type = 'info') => {
//     const options = { autoClose: 3000 };
//     if (type === 'success') toast.success(message, options);
//     else if (type === 'error') toast.error(message, options);
//     else if (type === 'warning') toast.warning(message, options);
//     else toast.info(message, options);
//   };

//   const getSkillIcon = (skillName) => {
//     const iconMap = {
//       'python': <Code className="skill-icon" />,
//       'r': <BarChart3 className="skill-icon" />,
//       'sql': <Database className="skill-icon" />,
//       'git': <GitBranch className="skill-icon" />,
//       'statistics': <Calculator className="skill-icon" />,
//       'calculus': <LineChart className="skill-icon" />,
//       'machine learning': <Cpu className="skill-icon" />,
//       'deep learning': <Brain className="skill-icon" />,
//       'data cleaning': <Settings className="skill-icon" />,
//       'pandas': <Database className="skill-icon" />,
//       'numpy': <Cpu className="skill-icon" />,
//       'tensorflow': <Brain className="skill-icon" />
//     };

//     const lowerName = skillName.toLowerCase();
//     for (const [key, icon] of Object.entries(iconMap)) {
//       if (lowerName.includes(key)) {
//         return icon;
//       }
//     }
//     return <BookOpen className="skill-icon" />;
//   };

//   const handleResetWorkflow = () => {
//     setCurrentStep(1);
//     setSelectedSkills([]);
//     setSelectedTargetTopics([]);
//     setSkillStack([]);
//     setTopicStack([]);
//     setMockTest(null);
//     setShowAssessment(false);
//     setShowResults(false);
//     setAssessmentResults(null);
//     setUserAnswers({});
//     setSkillsAssessmentCompleted(false);
//     setError('');
//     showToast('Workflow reset. Starting fresh!', 'info');
//   };

//   // ============================================================================
//   // RENDER FUNCTIONS - STEP 1: SKILLS SELECTION
//   // ============================================================================

//   const renderStep1 = () => (
//     <div className="step-container">
//       <div className="step-header">
//         <div className="step-header-icon-wrapper">
//           <Brain className="step-header-icon skills-icon" />
//           <h1 className="step-title">Select Your Strong Skills</h1>
//         </div>
//         <p className="step-subtitle">
//           Choose the skills where you feel most confident. We'll create a comprehensive assessment 
//           for these skills, and the remaining skills will be added to your learning stack for future development.
//         </p>
//       </div>

//       {error && (
//         <div className="error-message">
//           <AlertCircle className="error-icon" />
//           {error}
//         </div>
//       )}

//       <div className="step-content">
//         {isLoading && availableSkills.length === 0 ? (
//           <div className="loading-state">
//             <Loader className="spinning" />
//             <p>Loading available skills...</p>
//           </div>
//         ) : availableSkills.length === 0 ? (
//           <div className="empty-state">
//             <AlertCircle className="empty-icon" />
//             <h3>No Skills Available</h3>
//             <p>Unable to load skills for your goal. Please try again.</p>
//             <button onClick={fetchAvailableSkills} className="btn-base btn-primary">
//               Retry Loading Skills
//             </button>
//           </div>
//         ) : (
//           <>
//             <div className="skills-grid">
//               {availableSkills.map((skill) => (
//                 <div
//                   key={skill.id}
//                   className={`skill-card ${selectedSkills.includes(skill.id) ? 'selected' : ''}`}
//                   onClick={() => handleSkillToggle(skill.id)}
//                 >
//                   <div className="skill-card-content">
//                     <div className={`premium-checkbox ${selectedSkills.includes(skill.id) ? 'checked' : ''}`}>
//                       {selectedSkills.includes(skill.id) && <Check className="checkbox-check-icon" />}
//                     </div>
                    
//                     <div className="skill-card-main">
//                       <div className="skill-card-header">
//                         <div className="skill-icon-wrapper">{getSkillIcon(skill.name)}</div>
//                         <h3 className="skill-card-title">{skill.name}</h3>
//                       </div>
//                       <p className="skill-card-description">{skill.description}</p>
                      
//                       <div className="skill-tags">
//                         <span className="category-tag">{skill.category}</span>
//                         <span className="difficulty-tag">{skill.difficulty}</span>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {selectedSkills.length > 0 && (
//               <>
//                 <div className="selected-skills-card">
//                   <div className="selected-skills-header">
//                     <h4>Selected Skills ({selectedSkills.length})</h4>
//                     <button onClick={() => setSelectedSkills([])} className="clear-all-button">
//                       Clear All
//                     </button>
//                   </div>
//                   <div className="selected-skills-list">
//                     {selectedSkills.map(skillId => {
//                       const skill = availableSkills.find(s => s.id === skillId);
//                       return (
//                         <span key={skillId} className="selected-skill-tag">
//                           {skill?.name}
//                           <X onClick={(e) => { e.stopPropagation(); handleSkillToggle(skillId); }} />
//                         </span>
//                       );
//                     })}
//                   </div>
//                 </div>

//                 <div className="stack-info-card">
//                   <div className="stack-info-header">
//                     <Layers className="stack-icon" />
//                     <h4>Learning Stack Preview</h4>
//                   </div>
//                   <p className="stack-info-text">
//                     {availableSkills.length - selectedSkills.length} skills will be added to your learning stack 
//                     for structured future learning and micro-assessments.
//                   </p>
//                 </div>

//                 <div className="generate-test-wrapper">
//                   <button
//                     onClick={generateSkillsTest}
//                     disabled={isLoading}
//                     className={`btn-base btn-success ${isLoading ? 'disabled' : ''}`}
//                   >
//                     {isLoading ? (
//                       <>
//                         <Loader className="btn-icon spinning" />
//                         Generating Skills Assessment...
//                       </>
//                     ) : (
//                       <>
//                         <Play className="btn-icon" />
//                         Generate Skills Assessment
//                       </>
//                     )}
//                   </button>
//                   <p className="test-description">
//                     Approximately 5 questions per skill • {selectedSkills.length * 5} total questions estimated
//                   </p>
//                 </div>
//               </>
//             )}
//           </>
//         )}
//       </div>

//       <div className="step-actions">
//         <button onClick={() => navigate('/')} className="btn-base btn-secondary">
//           <ArrowLeft className="btn-icon" />
//           Back to Assessment
//         </button>
//       </div>
//     </div>
//   );

//   // ============================================================================
//   // RENDER FUNCTIONS - STEP 2: TARGET LEVEL SELECTION
//   // ============================================================================

//   const renderStep2 = () => (
//     <div className="step-container">
//       <div className="step-header">
//         <div className="step-header-icon-wrapper">
//           <Target className="step-header-icon target-icon" />
//           <h1 className="step-title">Choose Your Target Level</h1>
//         </div>
//         <p className="step-subtitle">
//           Current Level: <span className="current-level-text">{userCurrentLevel}</span>
//           {assessmentScore && <span className="muted"> (Score: {assessmentScore}/100)</span>}
//           <br />
//           Select your desired advancement level for <span className="goal-text">{userGoal}</span>
//         </p>
//       </div>

//       <div className="step-content">
//         <div className="levels-display">
//           <div className="levels-path">
//             {customLevels.map((level, index) => {
//               const currentLevelIndex = customLevels.findIndex(l => l === userCurrentLevel);
//               const isDisabled = index <= currentLevelIndex;
//               const isCurrent = level === userCurrentLevel;
//               const isSelected = selectedTargetLevel === level;
              
//               return (
//                 <div
//                   key={level}
//                   className={`level-path-item ${
//                     isSelected ? 'selected' : ''
//                   } ${isDisabled ? 'disabled' : ''} ${isCurrent ? 'current-level' : ''}`}
//                   onClick={() => !isDisabled && handleTargetLevelSelect(level)}
//                   title={isDisabled ? 'Select a higher level to advance' : ''}
//                 >
//                   <div className="level-path-content">
//                     <div className="level-path-icon">
//                       {index === 0 ? <Users className="level-icon" /> :
//                        index === 1 ? <Star className="level-icon" /> :
//                        index === 2 ? <Shield className="level-icon" /> :
//                        <Award className="level-icon" />}
//                     </div>
//                     <div className="level-path-info">
//                       <h3 className="level-path-title">
//                         {level}
//                         {isCurrent && <span className="current-badge">Current</span>}
//                       </h3>
//                       <p className="level-path-description">
//                         {index === 0 ? 'Entry-level position focusing on foundational skills' :
//                          index === 1 ? 'Independent work with moderate complexity' :
//                          index === 2 ? 'Lead complex projects and mentor teams' :
//                          'Expert-level leadership and strategy'}
//                       </p>
//                       <p className="level-path-meta">
//                         {index === 0 ? '0-2 years' :
//                          index === 1 ? '2-4 years' :
//                          index === 2 ? '4-7 years' : '7+ years'}
//                       </p>
//                     </div>
//                     {isSelected && <CheckCircle className="level-selected-icon" />}
//                     {isDisabled && !isCurrent && <X className="level-disabled-icon" />}
//                   </div>
//                   {index < customLevels.length - 1 && (
//                     <div className={`level-connector ${isSelected ? 'active' : ''}`} />
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </div>

//       <div className="step-actions">
//         <button onClick={() => {
//           setShowResults(false);
//           setCurrentStep(1);
//         }} className="btn-base btn-secondary">
//           <ArrowLeft className="btn-icon" />
//           Back to Results
//         </button>
//         {selectedTargetLevel && (
//           <button onClick={() => {
//             setCurrentStep(3);
//             fetchAllLevelsTopics(); // MODIFIED: Fetch all levels topics
//           }} className="btn-base btn-primary">
//             Continue to Topics
//             <ArrowRight className="btn-icon" />
//           </button>
//         )}
//       </div>
//     </div>
//   );

//   // ============================================================================
//   // RENDER FUNCTIONS - STEP 3: TOPICS SELECTION (MODIFIED: ALL LEVELS)
//   // ============================================================================

//   const renderStep3 = () => {
//     const filteredTopics = getFilteredTopics();
//     const topicsByLevel = {
//       'Beginner Level': filteredTopics.filter(t => t.level === 'Beginner Level'),
//       'Moderate Level': filteredTopics.filter(t => t.level === 'Moderate Level'),
//       'Advanced Level': filteredTopics.filter(t => t.level === 'Advanced Level')
//     };

//     return (
//       <div className="step-container">
//         <div className="step-header">
//           <div className="step-header-icon-wrapper">
//             <BookOpen className="step-header-icon topics-icon" />
//             <h1 className="step-title">Select Topics from All Levels</h1>
//           </div>
//           <p className="step-subtitle">
//             Choose topics you're confident in from <strong>all career levels</strong>. 
//             We'll generate a customized assessment for these topics. Remaining topics will be added 
//             to your learning stack for structured future learning.
//           </p>
//         </div>

//         {error && (
//           <div className="error-message">
//             <AlertCircle className="error-icon" />
//             {error}
//           </div>
//         )}

//         <div className="step-content">
//           {isLoading && targetTopics.length === 0 ? (
//             <div className="loading-state">
//               <Loader className="spinning" />
//               <p>Loading topics from all levels...</p>
//             </div>
//           ) : targetTopics.length === 0 ? (
//             <div className="empty-state">
//               <BookOpen className="empty-icon" />
//               <h3>No Topics Available</h3>
//               <p>Topics could not be loaded. Please try again.</p>
//               <button onClick={fetchAllLevelsTopics} className="btn-base btn-primary">
//                 Retry Loading Topics
//               </button>
//             </div>
//           ) : (
//             <>
//               {/* MODIFIED: Level Filter */}
//               <div className="topics-filter-section">
//                 <div className="filter-header">
//                   <Filter className="filter-icon" />
//                   <h3>Filter by Level</h3>
//                 </div>
//                 <div className="filter-options">
//                   <button
//                     className={`filter-option ${topicFilter === 'all' ? 'active' : ''}`}
//                     onClick={() => setTopicFilter('all')}
//                   >
//                     All Levels
//                   </button>
//                   <button
//                     className={`filter-option ${topicFilter === 'beginner' ? 'active' : ''}`}
//                     onClick={() => setTopicFilter('beginner')}
//                   >
//                     Beginner
//                   </button>
//                   <button
//                     className={`filter-option ${topicFilter === 'moderate' ? 'active' : ''}`}
//                     onClick={() => setTopicFilter('moderate')}
//                   >
//                     Moderate
//                   </button>
//                   <button
//                     className={`filter-option ${topicFilter === 'advanced' ? 'active' : ''}`}
//                     onClick={() => setTopicFilter('advanced')}
//                   >
//                     Advanced
//                   </button>
//                 </div>
//                 <div className="filter-stats">
//                   Showing {filteredTopics.length} of {targetTopics.length} topics
//                 </div>
//               </div>

//               {/* MODIFIED: Topics organized by level */}
//               {topicFilter === 'all' ? (
//                 // Show all levels organized
//                 Object.entries(topicsByLevel).map(([level, topics]) => 
//                   topics.length > 0 && (
//                     <div key={level} className="topics-level-section">
//                       <h3 className="topics-level-title">
//                         <span className={`level-badge ${getLevelBadgeColor(level)}`}>
//                           {level}
//                         </span>
//                         <span className="topics-count">({topics.length} topics)</span>
//                       </h3>
//                       <div className="topics-grid">
//                         {topics.map((topic) => (
//                           <TopicCard 
//                             key={topic.id} 
//                             topic={topic} 
//                             isSelected={selectedTargetTopics.includes(topic.id)}
//                             onToggle={handleTopicToggle}
//                           />
//                         ))}
//                       </div>
//                     </div>
//                   )
//                 )
//               ) : (
//                 // Show filtered topics
//                 <div className="topics-section">
//                   <div className="topics-grid">
//                     {filteredTopics.map((topic) => (
//                       <TopicCard 
//                         key={topic.id} 
//                         topic={topic} 
//                         isSelected={selectedTargetTopics.includes(topic.id)}
//                         onToggle={handleTopicToggle}
//                       />
//                     ))}
//                   </div>
//                 </div>
//               )}

//               {selectedTargetTopics.length > 0 && (
//                 <>
//                   <div className="selected-topics-card">
//                     <div className="selected-topics-header">
//                       <h4>Selected Topics ({selectedTargetTopics.length})</h4>
//                       <button onClick={() => setSelectedTargetTopics([])} className="clear-all-button">
//                         Clear All
//                       </button>
//                     </div>
//                     <div className="selected-topics-list">
//                       {selectedTargetTopics.map(topicId => {
//                         const topic = targetTopics.find(t => t.id === topicId);
//                         return (
//                           <span key={topicId} className="selected-topic-tag">
//                             <span className={`level-indicator ${getLevelBadgeColor(topic?.level)}`}></span>
//                             {topic?.name}
//                             <X onClick={(e) => { e.stopPropagation(); handleTopicToggle(topicId); }} />
//                           </span>
//                         );
//                       })}
//                     </div>
//                   </div>

//                   <div className="stack-info-card">
//                     <div className="stack-info-header">
//                       <FileStack className="stack-icon" />
//                       <h4>Learning Stack Preview</h4>
//                     </div>
//                     <p className="stack-info-text">
//                       {targetTopics.length - selectedTargetTopics.length} topics will be added to your 
//                       learning stack for structured future learning with spaced repetition.
//                     </p>
//                   </div>

//                   <div className="generate-test-wrapper">
//                     <button
//                       onClick={generateTopicsTest}
//                       disabled={isLoading}
//                       className={`btn-base btn-success ${isLoading ? 'disabled' : ''}`}
//                     >
//                       {isLoading ? (
//                         <>
//                           <Loader className="btn-icon spinning" />
//                           Generating Topics Assessment...
//                         </>
//                       ) : (
//                         <>
//                           <Play className="btn-icon" />
//                           Generate Topics Assessment
//                         </>
//                       )}
//                     </button>
//                     <p className="test-description">
//                       Approximately 5 questions per topic • {selectedTargetTopics.length * 5} total questions estimated
//                     </p>
//                   </div>
//                 </>
//               )}
//             </>
//           )}
//         </div>

//         <div className="step-actions">
//           <button onClick={() => setCurrentStep(2)} className="btn-base btn-secondary">
//             <ArrowLeft className="btn-icon" />
//             Back to Level Selection
//           </button>
//         </div>
//       </div>
//     );
//   };

//   // MODIFIED: Separate TopicCard component for better organization
//   const TopicCard = ({ topic, isSelected, onToggle }) => (
//     <div
//       className={`topic-card ${isSelected ? 'selected' : ''}`}
//       onClick={() => onToggle(topic.id)}
//     >
//       <div className="topic-card-content">
//         <div className={`premium-checkbox ${isSelected ? 'checked' : ''}`}>
//           {isSelected && <Check className="checkbox-check-icon" />}
//         </div>
        
//         <div className="topic-card-main">
//           <div className="topic-card-header">
//             <h3 className="topic-card-title">{topic.name}</h3>
//             <span className={`topic-level-badge ${getLevelBadgeColor(topic.level)}`}>
//               {topic.level.replace(' Level', '')}
//             </span>
//           </div>
//           <p className="topic-card-description">{topic.description}</p>
          
//           {topic.subtopics && topic.subtopics.length > 0 && (
//             <div className="subtopics-section">
//               <h4 className="subtopics-title">Key Areas:</h4>
//               <div className="subtopics-list">
//                 {topic.subtopics.slice(0, 3).map((subtopic, index) => (
//                   <div key={index} className="subtopic-item">
//                     <span className="subtopic-bullet">•</span>
//                     <span className="subtopic-text">{subtopic.split('-')[0]?.trim()}</span>
//                   </div>
//                 ))}
//                 {topic.subtopics.length > 3 && (
//                   <div className="subtopic-more">
//                     +{topic.subtopics.length - 3} more areas
//                   </div>
//                 )}
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );

//   const renderAssessment = () => {
//     if (!mockTest || !mockTest.questions) return null;

//     const currentQuestion = mockTest.questions[currentQuestionIndex];
//     const totalQuestions = mockTest.questions.length;
//     const answeredCount = Object.keys(userAnswers).length;
//     const progressPercent = ((currentQuestionIndex + 1) / totalQuestions) * 100;

//     return (
//       <div className="assessment-container">
//         <div className="assessment-header">
//           <h2>
//             {testType === 'skills' ? 'Skills Assessment' : 'Topics Assessment'} for {userGoal}
//           </h2>
//           <div className="assessment-progress">
//             <div className="progress-stats">
//               <span>Question {currentQuestionIndex + 1} of {totalQuestions}</span>
//               <span className="muted">Answered: {answeredCount}/{totalQuestions}</span>
//             </div>
//             <div className="progress-bar">
//               <div 
//                 className="progress-fill" 
//                 style={{ width: `${progressPercent}%` }}
//               />
//             </div>
//           </div>
//         </div>

//         <div className="question-card">
//           <div className="question-header-row">
//             <div className={`difficulty-badge ${currentQuestion.difficulty || 'medium'}`}>
//               {(currentQuestion.difficulty || 'MEDIUM').toUpperCase()}
//             </div>
//             {testType === 'skills' && currentQuestion.skill_name && (
//               <div className="skill-badge">
//                 <Brain className="badge-icon" />
//                 {currentQuestion.skill_name}
//               </div>
//             )}
//             {testType === 'topics' && currentQuestion.topic_name && (
//               <div className="topic-badge">
//                 <BookOpen className="badge-icon" />
//                 {currentQuestion.topic_name}
//                 {currentQuestion.topic_level && (
//                   <span className="topic-level-mini">
//                     ({currentQuestion.topic_level.replace(' Level', '')})
//                   </span>
//                 )}
//               </div>
//             )}
//           </div>
          
//           <h3 className="question-text">
//             {currentQuestion.question || currentQuestion.text || 'Question not available'}
//           </h3>
          
//           <div className="answer-options">
//             {currentQuestion.options && currentQuestion.options.map((option, index) => (
//               <button
//                 key={index}
//                 onClick={() => handleAnswerSelect(currentQuestion.id, index)}
//                 className={`answer-option ${
//                   userAnswers[currentQuestion.id] === index ? 'selected' : ''
//                 }`}
//               >
//                 <span className="option-letter">{String.fromCharCode(65 + index)}</span>
//                 <span className="option-text">{option}</span>
//               </button>
//             ))}
//           </div>
//         </div>

//         <div className="assessment-actions">
//           <button
//             onClick={() => {
//               setShowAssessment(false);
//               setMockTest(null);
//               setUserAnswers({});
//             }}
//             className="btn-base btn-secondary"
//           >
//             <ArrowLeft className="btn-icon" />
//             Exit Assessment
//           </button>

//           <div className="navigation-buttons">
//             {currentQuestionIndex > 0 && (
//               <button
//                 onClick={() => setCurrentQuestionIndex(prev => prev - 1)}
//                 className="btn-base btn-secondary"
//               >
//                 <ArrowLeft className="btn-icon" />
//                 Previous
//               </button>
//             )}
            
//             {currentQuestionIndex < totalQuestions - 1 ? (
//               <button
//                 onClick={() => setCurrentQuestionIndex(prev => prev + 1)}
//                 className="btn-base btn-primary"
//               >
//                 Next
//                 <ArrowRight className="btn-icon" />
//               </button>
//             ) : (
//               <button
//                 onClick={submitAssessment}
//                 disabled={answeredCount < totalQuestions || isLoading}
//                 className={`btn-base btn-success ${answeredCount < totalQuestions || isLoading ? 'disabled' : ''}`}
//               >
//                 {isLoading ? (
//                   <>
//                     <Loader className="btn-icon spinning" />
//                     Submitting...
//                   </>
//                 ) : (
//                   <>
//                     <CheckCircle className="btn-icon" />
//                     Submit Assessment ({answeredCount}/{totalQuestions})
//                   </>
//                 )}
//               </button>
//             )}
//           </div>
//         </div>
//       </div>
//     );
//   };

//   const renderResults = () => {
//     if (!assessmentResults) return null;

//     const isSkillsTest = testType === 'skills';
//     const goodItems = isSkillsTest ? assessmentResults.good_skills : assessmentResults.good_topics;
//     const needsImprovementItems = isSkillsTest ? assessmentResults.needs_improvement_skills : assessmentResults.needs_improvement_topics;

//     return (
//       <div className="results-container">
//         <div className="results-header">
//           <h2>
//             {isSkillsTest ? 'Skills Assessment' : 'Topics Assessment'} Results
//           </h2>
//           <p className="muted">
//             {userCurrentLevel} → {isSkillsTest ? 'Next Level' : selectedTargetLevel} | Goal: {userGoal}
//           </p>
//         </div>

//         <div className="results-grid">
//           <div className="stat-card">
//             <div className="stat-icon">📊</div>
//             <div className="stat-body">
//               <div className={`score-big ${
//                 assessmentResults.overall_score >= 85 ? 'score-high' :
//                 assessmentResults.overall_score >= 70 ? 'score-good' :
//                 assessmentResults.overall_score >= 50 ? 'score-warn' : 'score-low'
//               }`}>
//                 {assessmentResults.overall_score?.toFixed(1)}
//                 <span className="score-small">%</span>
//               </div>
//               <div className="progress">
//                 <div 
//                   className={`progress-bar ${
//                     assessmentResults.overall_score >= 85 ? 'score-high' :
//                     assessmentResults.overall_score >= 70 ? 'score-good' :
//                     assessmentResults.overall_score >= 50 ? 'score-warn' : 'score-low'
//                   }`}
//                   style={{ width: `${assessmentResults.overall_score}%` }}
//                 >
//                   <span className="progress-text">
//                     {assessmentResults.total_correct}/{assessmentResults.total_questions}
//                   </span>
//                 </div>
//               </div>
//               <p className="muted">Overall Performance</p>
//             </div>
//           </div>

//           <div className="stat-card">
//             <div className="stat-icon">⏱️</div>
//             <div className="stat-body">
//               <div className="level-title">{assessmentResults.time_taken_display}</div>
//               <p className="muted small">Time taken to complete assessment</p>
//             </div>
//           </div>

//           <div className="stat-card">
//             <div className="stat-icon">🎯</div>
//             <div className="stat-body">
//               <div className={`level-badge ${assessmentResults.overall_level}`}>
//                 {assessmentResults.overall_level?.toUpperCase()}
//               </div>
//               <p className="muted small">Readiness Level</p>
//             </div>
//           </div>
//         </div>

//         <div className="readiness-assessment">
//           {assessmentResults.overall_score >= 85 ? (
//             <div className="readiness-card excellent">
//               <CheckCircle className="readiness-icon" />
//               <h3>Excellent Performance!</h3>
//               <p>You demonstrate strong proficiency. {isSkillsTest ? 'Ready to select your target level.' : `Ready to advance to ${selectedTargetLevel}.`}</p>
//             </div>
//           ) : assessmentResults.overall_score >= 70 ? (
//             <div className="readiness-card good">
//               <TrendingUp className="readiness-icon" />
//               <h3>Good Progress</h3>
//               <p>Solid foundation with some areas to strengthen {isSkillsTest ? 'before selecting your target level.' : `before advancing to ${selectedTargetLevel}.`}</p>
//             </div>
//           ) : assessmentResults.overall_score >= 50 ? (
//             <div className="readiness-card moderate">
//               <BookOpen className="readiness-icon" />
//               <h3>Moderate Understanding</h3>
//               <p>More preparation needed {isSkillsTest ? 'before selecting your target level.' : `before attempting ${selectedTargetLevel}.`}</p>
//             </div>
//           ) : (
//             <div className="readiness-card needs-work">
//               <AlertCircle className="readiness-icon" />
//               <h3>Foundational Work Needed</h3>
//               <p>Focus on building core skills {isSkillsTest ? 'before selecting your target level.' : `before advancing to ${selectedTargetLevel}.`}</p>
//             </div>
//           )}
//         </div>

//         {goodItems && goodItems.length > 0 && (
//           <div className="good-items-card">
//             <div className="good-items-header">
//               <CheckCircle className="good-items-icon" />
//               <h3>Strong {isSkillsTest ? 'Skills' : 'Topics'} ✨</h3>
//             </div>
//             <p className="good-items-description">
//               Excellent proficiency demonstrated in:
//             </p>
//             <div className="good-items-list">
//               {goodItems.map((item, index) => (
//                 <span key={index} className="good-item-tag">
//                   <Check className="tag-icon" />
//                   {item}
//                 </span>
//               ))}
//             </div>
//           </div>
//         )}

//         {needsImprovementItems && needsImprovementItems.length > 0 && (
//           <div className="needs-improvement-card">
//             <div className="needs-improvement-header">
//               <AlertCircle className="needs-improvement-icon" />
//               <h3>Areas for Improvement</h3>
//             </div>
//             <p className="needs-improvement-description">
//               Focus your learning on these {isSkillsTest ? 'skills' : 'topics'}:
//             </p>
//             <div className="needs-improvement-list">
//               {needsImprovementItems.map((item, index) => (
//                 <span key={index} className="needs-improvement-tag">
//                   <Target className="tag-icon" />
//                   {item}
//                 </span>
//               ))}
//             </div>
//           </div>
//         )}

//         {(skillStack.length > 0 || topicStack.length > 0) && (
//           <div className="learning-stack-card">
//             <h3>📚 Your Learning Stack</h3>
//             <p className="stack-description">
//               Based on your selections, these items have been added to your learning stack for future micro-tests and spaced repetition:
//             </p>
            
//             {skillStack.length > 0 && (
//               <div className="stack-section">
//                 <h4><Layers className="inline-icon" /> Skills for Future Learning ({skillStack.length})</h4>
//                 <div className="stack-list">
//                   {skillStack.map((skillId, index) => {
//                     const skill = availableSkills.find(s => s.id === skillId);
//                     return skill ? (
//                       <span key={skillId} className="stack-item">
//                         {skill.name}
//                       </span>
//                     ) : null;
//                   })}
//                 </div>
//               </div>
//             )}

//             {topicStack.length > 0 && (
//               <div className="stack-section">
//                 <h4><FileStack className="inline-icon" /> Topics for Future Learning ({topicStack.length})</h4>
//                 <div className="stack-list">
//                   {topicStack.map((topicId, index) => {
//                     const topic = targetTopics.find(t => t.id === topicId);
//                     return topic ? (
//                       <span key={topicId} className="stack-item">
//                         <span className={`level-indicator ${getLevelBadgeColor(topic.level)}`}></span>
//                         {topic.name}
//                       </span>
//                     ) : null;
//                   })}
//                 </div>
//               </div>
//             )}

//             <div className="stack-next-steps">
//               <h4>Next Steps for Learning Stack</h4>
//               <ul>
//                 <li>Weekly micro-tests on 2-3 skills/topics from your stack</li>
//                 <li>Spaced repetition sessions to reinforce learning</li>
//                 <li>Progress tracking and adaptive difficulty adjustment</li>
//                 <li>Real-world project suggestions based on your stack</li>
//               </ul>
//             </div>
//           </div>
//         )}

//         {assessmentResults.next_steps && assessmentResults.next_steps.length > 0 && (
//           <div className="next-steps-card">
//             <h3>📋 Recommended Next Steps</h3>
//             <ul className="next-steps-list">
//               {assessmentResults.next_steps.map((step, index) => (
//                 <li key={index}>
//                   <span className="step-number">{index + 1}</span>
//                   <span className="step-text">{step}</span>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         )}

//         {/* Target Level Selection Button - Only shown after Skills Assessment */}
//         {isSkillsTest && (
//           <div className="target-level-cta-card">
//             <div className="target-level-cta-content">
//               <Target className="cta-icon" />
//               <div className="cta-text">
//                 <h3>Ready to Select Your Target Level?</h3>
//                 <p>Based on your skills assessment results, you can now choose your target advancement level.</p>
//               </div>
//               <button
//                 onClick={() => {
//                   setShowResults(false);
//                   setCurrentStep(2);
//                 }}
//                 className="btn-base btn-primary"
//               >
//                 Select Target Level
//                 <ArrowRight className="btn-icon" />
//               </button>
//             </div>
//           </div>
//         )}

//         <div className="results-actions">
//           <button onClick={() => navigate('/')} className="btn-base btn-secondary">
//             <ArrowLeft className="btn-icon" />
//             New Assessment
//           </button>
          
//           {!isSkillsTest && (
//             <button onClick={handleResetWorkflow} className="btn-base btn-primary">
//               <RotateCcw className="btn-icon" />
//               Try Different Path
//             </button>
//           )}
          
//           <button onClick={() => window.print()} className="btn-base btn-success">
//             <Download className="btn-icon" />
//             Save Results
//           </button>

//           <button onClick={handleRoadmap} className="btn-base btn-primary">
              
//               Roadmap
//             </button>

          
//         </div>
//       </div>
//     );
//   };

//   // ============================================================================
//   // MAIN RENDER
//   // ============================================================================

//   return (
//     <div className="skills-container">
//       <div className="skills-wrapper">
//         {!showResults && !showAssessment && (
//           <div className="progress-step">
//             <div className="progress-step-container">
//               <div className="progress-step-item">
//                 <div className={`progress-step-circle ${currentStep >= 1 ? 'completed' : 'inactive'}`}>1</div>
//                 <span>Skills</span>
//               </div>
//               <div className={`progress-connector ${currentStep >= 2 ? 'active' : ''}`}></div>
//               <div className="progress-step-item">
//                 <div className={`progress-step-circle ${currentStep >= 2 ? 'completed' : 'inactive'}`}>2</div>
//                 <span>Target Level</span>
//               </div>
//               <div className={`progress-connector ${currentStep >= 3 ? 'active' : ''}`}></div>
//               <div className="progress-step-item">
//                 <div className={`progress-step-circle ${currentStep >= 3 ? 'completed' : 'inactive'}`}>3</div>
//                 <span>Topics</span>
//               </div>
//             </div>
//           </div>
//         )}

//         {showResults ? renderResults() : 
//          showAssessment ? renderAssessment() : 
//          currentStep === 1 ? renderStep1() : 
//          currentStep === 2 ? renderStep2() : renderStep3()}
//       </div>
//     </div>
//   );
// };

// export default Skills;






//new one
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  ChevronRight, CheckCircle, AlertCircle, BookOpen, Target, Brain, Check, X, 
  Clock, Award, TrendingUp, BarChart3, Save, RotateCcw, ArrowLeft, ArrowRight,
  Star, Zap, Shield, Users, Loader, AlertTriangle, GitBranch, Cpu, Database,
  Code, Calculator, LineChart, Settings, Layers, FileStack, Play, Download,
  Filter, Map
} from 'lucide-react';
import { toast } from 'react-toastify';
import '../assets/style_skills.css';

const Skills = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const { 
    userGoal: passedGoal, 
    userCurrentLevel: passedLevel, 
    customLevels: passedLevels, 
    assessmentScore,
    sessionId
  } = location.state || {};
  
  // Workflow state management
  const [currentStep, setCurrentStep] = useState(1);
  const [userGoal, setUserGoal] = useState(passedGoal || '');
  const [userCurrentLevel, setUserCurrentLevel] = useState(passedLevel || '');
  
  // Skills selection state
  const [availableSkills, setAvailableSkills] = useState([]);
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [skillStack, setSkillStack] = useState([]);
  
  // Level selection state
  const [customLevels, setCustomLevels] = useState([]);
  const [selectedTargetLevel, setSelectedTargetLevel] = useState('');
  
  // Topics selection state
  const [targetTopics, setTargetTopics] = useState([]);
  const [selectedTargetTopics, setSelectedTargetTopics] = useState([]);
  const [topicStack, setTopicStack] = useState([]);
  const [topicFilter, setTopicFilter] = useState('all'); // 'all', 'beginner', 'moderate', 'advanced'
  
  // Assessment state
  const [mockTest, setMockTest] = useState(null);
  const [showAssessment, setShowAssessment] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [testStartTime, setTestStartTime] = useState(null);
  const [testType, setTestType] = useState('');
  
  // Results state
  const [assessmentResults, setAssessmentResults] = useState(null);
  const [showResults, setShowResults] = useState(false);
  const [skillsAssessmentCompleted, setSkillsAssessmentCompleted] = useState(false);
  
  // UI state
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const API_BASE_URL = 'http://localhost:8000';

  // ============================================================================
  // WORKFLOW STEP 1: INITIALIZATION & SKILLS SELECTION
  // ============================================================================

  useEffect(() => {
    if (sessionId && passedGoal && passedLevel && passedLevels) {
      // We have data from initial assessment, proceed to skills selection
      setUserGoal(passedGoal);
      setUserCurrentLevel(passedLevel);
      setCustomLevels(passedLevels);
      fetchAvailableSkills();
    } else {
      // Redirect if no session data
      navigate('/', { replace: true });
    }
  }, [sessionId, passedGoal, passedLevel, passedLevels, navigate]);

  // STEP 1: Fetch available skills
  const fetchAvailableSkills = async () => {
    setIsLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_BASE_URL}/api/get-skills/${sessionId}`);
      if (!response.ok) throw new Error('Failed to fetch skills');
      
      const data = await response.json();
      setAvailableSkills(data.skills || []);
      
      if (data.skills && data.skills.length > 0) {
        showToast(`Loaded ${data.skills.length} skills for ${userGoal}`, 'success');
      }
    } catch (error) {
      console.error('Error fetching skills:', error);
      setError('Failed to load skills. Please try again.');
      showToast('Failed to load skills', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  // STEP 1: Handle skill selection
  const handleSkillToggle = (skillId) => {
    setSelectedSkills(prev => 
      prev.includes(skillId) 
        ? prev.filter(id => id !== skillId)
        : [...prev, skillId]
    );
  };

  // STEP 1: Generate skills mock test
  const generateSkillsTest = async () => {
    if (selectedSkills.length === 0) {
      showToast('Please select at least one skill', 'error');
      return;
    }

    setIsLoading(true);
    setError('');
    
    try {
      // Store selected skills and calculate skill stack
      const allSkillIds = availableSkills.map(skill => skill.id);
      const remainingSkills = allSkillIds.filter(id => !selectedSkills.includes(id));
      setSkillStack(remainingSkills);

      // Generate test
      const response = await fetch(`${API_BASE_URL}/api/generate-skills-mock-test`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          session_id: sessionId,
          selected_skills: selectedSkills,
          total_questions: selectedSkills.length * 5 // 5 questions per skill
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to create test');
      }

      const testData = await response.json();

      if (!testData.questions || testData.questions.length === 0) {
        throw new Error('No questions were generated');
      }

      setMockTest(testData);
      setShowAssessment(true);
      setCurrentQuestionIndex(0);
      setUserAnswers({});
      setTestStartTime(Date.now());
      setTestType('skills');
      
      showToast(`Skills test ready! ${testData.total_questions} questions`, 'success');
    } catch (error) {
      console.error('Test generation error:', error);
      setError(error.message);
      showToast(error.message, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  // ============================================================================
  // WORKFLOW STEP 2: TARGET LEVEL SELECTION (AFTER SKILLS ASSESSMENT)
  // ============================================================================

  // STEP 2: Handle target level selection
  const handleTargetLevelSelect = (levelName) => {
    const currentLevelIndex = customLevels.findIndex(level => level === userCurrentLevel);
    const selectedLevelIndex = customLevels.findIndex(level => level === levelName);
    
    if (selectedLevelIndex <= currentLevelIndex) {
      showToast('Please select a target level higher than your current level', 'error');
      return;
    }
    
    setSelectedTargetLevel(levelName);
    showToast(`Target level set to: ${levelName}`, 'success');
  };

  // ============================================================================
  // WORKFLOW STEP 3: TOPICS SELECTION (MODIFIED: ALL LEVELS)
  // ============================================================================

  // STEP 3: Fetch topics for ALL levels
  const fetchAllLevelsTopics = async () => {
    setIsLoading(true);
    setError('');
    try {
      // MODIFIED: Call endpoint without target_level parameter to get all levels
      const response = await fetch(
        `${API_BASE_URL}/api/get-level-topics/${sessionId}`
      );
      
      if (!response.ok) throw new Error('Failed to fetch topics');
      
      const data = await response.json();
      setTargetTopics(data.topics || []);
      
      if (data.topics && data.topics.length > 0) {
        showToast(`Loaded ${data.topics.length} topics from all levels`, 'success');
      }
    } catch (error) {
      console.error('Error fetching topics:', error);
      setError('Failed to load topics. Please try again.');
      showToast('Failed to load topics', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  // STEP 3: Handle topic selection
  const handleTopicToggle = (topicId) => {
    setSelectedTargetTopics(prev => 
      prev.includes(topicId) 
        ? prev.filter(id => id !== topicId)
        : [...prev, topicId]
    );
  };

  // STEP 3: Filter topics by level
  const getFilteredTopics = () => {
    if (topicFilter === 'all') {
      return targetTopics;
    }
    
    const levelMap = {
      'beginner': 'Beginner Level',
      'moderate': 'Moderate Level', 
      'advanced': 'Advanced Level'
    };
    
    return targetTopics.filter(topic => topic.level === levelMap[topicFilter]);
  };

  // STEP 3: Get level badge color
  const getLevelBadgeColor = (level) => {
    switch (level) {
      case 'Beginner Level': return 'level-beginner';
      case 'Moderate Level': return 'level-moderate';
      case 'Advanced Level': return 'level-advanced';
      default: return 'level-beginner';
    }
  };

  // STEP 3: Generate topics mock test
  const generateTopicsTest = async () => {
    if (selectedTargetTopics.length === 0) {
      showToast('Please select at least one topic', 'error');
      return;
    }

    setIsLoading(true);
    setError('');
    
    try {
      // Store selected topics and calculate topic stack
      const allTopicIds = targetTopics.map(topic => topic.id);
      const remainingTopics = allTopicIds.filter(id => !selectedTargetTopics.includes(id));
      setTopicStack(remainingTopics);

      // Generate test
      const response = await fetch(`${API_BASE_URL}/api/generate-topics-mock-test`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          session_id: sessionId,
          selected_topics: selectedTargetTopics,
          total_questions: selectedTargetTopics.length * 5 // 5 questions per topic
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to create test');
      }

      const testData = await response.json();

      if (!testData.questions || testData.questions.length === 0) {
        throw new Error('No questions were generated');
      }

      setMockTest(testData);
      setShowAssessment(true);
      setCurrentQuestionIndex(0);
      setUserAnswers({});
      setTestStartTime(Date.now());
      setTestType('topics');
      
      showToast(`Topics test ready! ${testData.total_questions} questions`, 'success');
    } catch (error) {
      console.error('Test generation error:', error);
      setError(error.message);
      showToast(error.message, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  // ============================================================================
  // WORKFLOW STEP 4: ASSESSMENT & RESULTS
  // ============================================================================

  // STEP 4: Handle answer selection
  const handleAnswerSelect = (questionId, answerIndex) => {
    setUserAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }));
  };

  // STEP 4: Submit assessment
  const submitAssessment = async () => {
    if (!mockTest) return;

    const answeredCount = Object.keys(userAnswers).length;
    if (answeredCount < mockTest.total_questions) {
      showToast(`Please answer all questions (${answeredCount}/${mockTest.total_questions} answered)`, 'error');
      return;
    }

    setIsLoading(true);
    
    try {
      const timeTaken = testStartTime ? Math.floor((Date.now() - testStartTime) / 1000) : 0;
      
      const response = await fetch(`${API_BASE_URL}/api/submit-mock-test`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          test_id: mockTest.test_id,
          answers: userAnswers,
          time_taken_seconds: timeTaken
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to submit');
      }

      const results = await response.json();
      
      setAssessmentResults(results);
      setShowResults(true);
      setShowAssessment(false);
      
      // Mark skills assessment as completed if this was a skills test
      if (testType === 'skills') {
        setSkillsAssessmentCompleted(true);
      }
      
      showToast(`Assessment complete! Score: ${results.overall_score}%`, 'success');
    } catch (error) {
      console.error('Submission error:', error);
      showToast(error.message, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  // ============================================================================
  // HELPER FUNCTIONS
  // ============================================================================

  const showToast = (message, type = 'info') => {
    const options = { autoClose: 3000 };
    if (type === 'success') toast.success(message, options);
    else if (type === 'error') toast.error(message, options);
    else if (type === 'warning') toast.warning(message, options);
    else toast.info(message, options);
  };

  const getSkillIcon = (skillName) => {
    const iconMap = {
      'python': <Code className="skill-icon" />,
      'r': <BarChart3 className="skill-icon" />,
      'sql': <Database className="skill-icon" />,
      'git': <GitBranch className="skill-icon" />,
      'statistics': <Calculator className="skill-icon" />,
      'calculus': <LineChart className="skill-icon" />,
      'machine learning': <Cpu className="skill-icon" />,
      'deep learning': <Brain className="skill-icon" />,
      'data cleaning': <Settings className="skill-icon" />,
      'pandas': <Database className="skill-icon" />,
      'numpy': <Cpu className="skill-icon" />,
      'tensorflow': <Brain className="skill-icon" />
    };

    const lowerName = skillName.toLowerCase();
    for (const [key, icon] of Object.entries(iconMap)) {
      if (lowerName.includes(key)) {
        return icon;
      }
    }
    return <BookOpen className="skill-icon" />;
  };

  const handleResetWorkflow = () => {
    setCurrentStep(1);
    setSelectedSkills([]);
    setSelectedTargetTopics([]);
    setSkillStack([]);
    setTopicStack([]);
    setMockTest(null);
    setShowAssessment(false);
    setShowResults(false);
    setAssessmentResults(null);
    setUserAnswers({});
    setSkillsAssessmentCompleted(false);
    setError('');
    showToast('Workflow reset. Starting fresh!', 'info');
  };

  // ============================================================================
  // ROADMAP NAVIGATION
  // ============================================================================

  const handleRoadmapNavigation = () => {
    if (!assessmentResults) {
      showToast('No assessment results available', 'error');
      return;
    }

    // Prepare data for roadmap generation
    const roadmapData = {
      assessmentResults,
      userGoal,
      userCurrentLevel,
      selectedTargetLevel,
      sessionId,
      weakSkills: assessmentResults.needs_improvement_skills || [],
      weakTopics: assessmentResults.needs_improvement_topics || [],
      strongAreas: assessmentResults.good_skills || assessmentResults.good_topics || []
    };

    navigate('/gen_roadmap', { state: roadmapData });
  };

  // ============================================================================
  // RENDER FUNCTIONS - STEP 1: SKILLS SELECTION
  // ============================================================================

  const renderStep1 = () => (
    <div className="step-container">
      <div className="step-header">
        <div className="step-header-icon-wrapper">
          <Brain className="step-header-icon skills-icon" />
          <h1 className="step-title">Select Your Strong Skills</h1>
        </div>
        <p className="step-subtitle">
          Choose the skills where you feel most confident. We'll create a comprehensive assessment 
          for these skills, and the remaining skills will be added to your learning stack for future development.
        </p>
      </div>

      {error && (
        <div className="error-message">
          <AlertCircle className="error-icon" />
          {error}
        </div>
      )}

      <div className="step-content">
        {isLoading && availableSkills.length === 0 ? (
          <div className="loading-state">
            <Loader className="spinning" />
            <p>Loading available skills...</p>
          </div>
        ) : availableSkills.length === 0 ? (
          <div className="empty-state">
            <AlertCircle className="empty-icon" />
            <h3>No Skills Available</h3>
            <p>Unable to load skills for your goal. Please try again.</p>
            <button onClick={fetchAvailableSkills} className="btn-base btn-primary">
              Retry Loading Skills
            </button>
          </div>
        ) : (
          <>
            <div className="skills-grid">
              {availableSkills.map((skill) => (
                <div
                  key={skill.id}
                  className={`skill-card ${selectedSkills.includes(skill.id) ? 'selected' : ''}`}
                  onClick={() => handleSkillToggle(skill.id)}
                >
                  <div className="skill-card-content">
                    <div className={`premium-checkbox ${selectedSkills.includes(skill.id) ? 'checked' : ''}`}>
                      {selectedSkills.includes(skill.id) && <Check className="checkbox-check-icon" />}
                    </div>
                    
                    <div className="skill-card-main">
                      <div className="skill-card-header">
                        <div className="skill-icon-wrapper">{getSkillIcon(skill.name)}</div>
                        <h3 className="skill-card-title">{skill.name}</h3>
                      </div>
                      <p className="skill-card-description">{skill.description}</p>
                      
                      <div className="skill-tags">
                        <span className="category-tag">{skill.category}</span>
                        <span className="difficulty-tag">{skill.difficulty}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {selectedSkills.length > 0 && (
              <>
                <div className="selected-skills-card">
                  <div className="selected-skills-header">
                    <h4>Selected Skills ({selectedSkills.length})</h4>
                    <button onClick={() => setSelectedSkills([])} className="clear-all-button">
                      Clear All
                    </button>
                  </div>
                  <div className="selected-skills-list">
                    {selectedSkills.map(skillId => {
                      const skill = availableSkills.find(s => s.id === skillId);
                      return (
                        <span key={skillId} className="selected-skill-tag">
                          {skill?.name}
                          <X onClick={(e) => { e.stopPropagation(); handleSkillToggle(skillId); }} />
                        </span>
                      );
                    })}
                  </div>
                </div>

                <div className="stack-info-card">
                  <div className="stack-info-header">
                    <Layers className="stack-icon" />
                    <h4>Learning Stack Preview</h4>
                  </div>
                  <p className="stack-info-text">
                    {availableSkills.length - selectedSkills.length} skills will be added to your learning stack 
                    for structured future learning and micro-assessments.
                  </p>
                </div>

                <div className="generate-test-wrapper">
                  <button
                    onClick={generateSkillsTest}
                    disabled={isLoading}
                    className={`btn-base btn-success ${isLoading ? 'disabled' : ''}`}
                  >
                    {isLoading ? (
                      <>
                        <Loader className="btn-icon spinning" />
                        Generating Skills Assessment...
                      </>
                    ) : (
                      <>
                        <Play className="btn-icon" />
                        Generate Skills Assessment
                      </>
                    )}
                  </button>
                  <p className="test-description">
                    Approximately 5 questions per skill • {selectedSkills.length * 5} total questions estimated
                  </p>
                </div>
              </>
            )}
          </>
        )}
      </div>

      <div className="step-actions">
        <button onClick={() => navigate('/')} className="btn-base btn-secondary">
          <ArrowLeft className="btn-icon" />
          Back to Assessment
        </button>
      </div>
    </div>
  );

  // ============================================================================
  // RENDER FUNCTIONS - STEP 2: TARGET LEVEL SELECTION
  // ============================================================================

  const renderStep2 = () => (
    <div className="step-container">
      <div className="step-header">
        <div className="step-header-icon-wrapper">
          <Target className="step-header-icon target-icon" />
          <h1 className="step-title">Choose Your Target Level</h1>
        </div>
        <p className="step-subtitle">
          Current Level: <span className="current-level-text">{userCurrentLevel}</span>
          {assessmentScore && <span className="muted"> (Score: {assessmentScore}/100)</span>}
          <br />
          Select your desired advancement level for <span className="goal-text">{userGoal}</span>
        </p>
      </div>

      <div className="step-content">
        <div className="levels-display">
          <div className="levels-path">
            {customLevels.map((level, index) => {
              const currentLevelIndex = customLevels.findIndex(l => l === userCurrentLevel);
              const isDisabled = index <= currentLevelIndex;
              const isCurrent = level === userCurrentLevel;
              const isSelected = selectedTargetLevel === level;
              
              return (
                <div
                  key={level}
                  className={`level-path-item ${
                    isSelected ? 'selected' : ''
                  } ${isDisabled ? 'disabled' : ''} ${isCurrent ? 'current-level' : ''}`}
                  onClick={() => !isDisabled && handleTargetLevelSelect(level)}
                  title={isDisabled ? 'Select a higher level to advance' : ''}
                >
                  <div className="level-path-content">
                    <div className="level-path-icon">
                      {index === 0 ? <Users className="level-icon" /> :
                       index === 1 ? <Star className="level-icon" /> :
                       index === 2 ? <Shield className="level-icon" /> :
                       <Award className="level-icon" />}
                    </div>
                    <div className="level-path-info">
                      <h3 className="level-path-title">
                        {level}
                        {isCurrent && <span className="current-badge">Current</span>}
                      </h3>
                      <p className="level-path-description">
                        {index === 0 ? 'Entry-level position focusing on foundational skills' :
                         index === 1 ? 'Independent work with moderate complexity' :
                         index === 2 ? 'Lead complex projects and mentor teams' :
                         'Expert-level leadership and strategy'}
                      </p>
                      <p className="level-path-meta">
                        {index === 0 ? '0-2 years' :
                         index === 1 ? '2-4 years' :
                         index === 2 ? '4-7 years' : '7+ years'}
                      </p>
                    </div>
                    {isSelected && <CheckCircle className="level-selected-icon" />}
                    {isDisabled && !isCurrent && <X className="level-disabled-icon" />}
                  </div>
                  {index < customLevels.length - 1 && (
                    <div className={`level-connector ${isSelected ? 'active' : ''}`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="step-actions">
        <button onClick={() => {
          setShowResults(false);
          setCurrentStep(1);
        }} className="btn-base btn-secondary">
          <ArrowLeft className="btn-icon" />
          Back to Results
        </button>
        {selectedTargetLevel && (
          <button onClick={() => {
            setCurrentStep(3);
            fetchAllLevelsTopics(); // MODIFIED: Fetch all levels topics
          }} className="btn-base btn-primary">
            Continue to Topics
            <ArrowRight className="btn-icon" />
          </button>
        )}
      </div>
    </div>
  );

  // ============================================================================
  // RENDER FUNCTIONS - STEP 3: TOPICS SELECTION (MODIFIED: ALL LEVELS)
  // ============================================================================

  const renderStep3 = () => {
    const filteredTopics = getFilteredTopics();
    const topicsByLevel = {
      'Beginner Level': filteredTopics.filter(t => t.level === 'Beginner Level'),
      'Moderate Level': filteredTopics.filter(t => t.level === 'Moderate Level'),
      'Advanced Level': filteredTopics.filter(t => t.level === 'Advanced Level')
    };

    return (
      <div className="step-container">
        <div className="step-header">
          <div className="step-header-icon-wrapper">
            <BookOpen className="step-header-icon topics-icon" />
            <h1 className="step-title">Select Topics from All Levels</h1>
          </div>
          <p className="step-subtitle">
            Choose topics you're confident in from <strong>all career levels</strong>. 
            We'll generate a customized assessment for these topics. Remaining topics will be added 
            to your learning stack for structured future learning.
          </p>
        </div>

        {error && (
          <div className="error-message">
            <AlertCircle className="error-icon" />
            {error}
          </div>
        )}

        <div className="step-content">
          {isLoading && targetTopics.length === 0 ? (
            <div className="loading-state">
              <Loader className="spinning" />
              <p>Loading topics from all levels...</p>
            </div>
          ) : targetTopics.length === 0 ? (
            <div className="empty-state">
              <BookOpen className="empty-icon" />
              <h3>No Topics Available</h3>
              <p>Topics could not be loaded. Please try again.</p>
              <button onClick={fetchAllLevelsTopics} className="btn-base btn-primary">
                Retry Loading Topics
              </button>
            </div>
          ) : (
            <>
              {/* Level Filter */}
              <div className="topics-filter-section">
                <div className="filter-header">
                  <Filter className="filter-icon" />
                  <h3>Filter by Level</h3>
                </div>
                <div className="filter-options">
                  <button
                    className={`filter-option ${topicFilter === 'all' ? 'active' : ''}`}
                    onClick={() => setTopicFilter('all')}
                  >
                    All Levels
                  </button>
                  <button
                    className={`filter-option ${topicFilter === 'beginner' ? 'active' : ''}`}
                    onClick={() => setTopicFilter('beginner')}
                  >
                    Beginner
                  </button>
                  <button
                    className={`filter-option ${topicFilter === 'moderate' ? 'active' : ''}`}
                    onClick={() => setTopicFilter('moderate')}
                  >
                    Moderate
                  </button>
                  <button
                    className={`filter-option ${topicFilter === 'advanced' ? 'active' : ''}`}
                    onClick={() => setTopicFilter('advanced')}
                  >
                    Advanced
                  </button>
                </div>
                <div className="filter-stats">
                  Showing {filteredTopics.length} of {targetTopics.length} topics
                </div>
              </div>

              {/* Topics organized by level - IMPROVED HEADINGS */}
              {topicFilter === 'all' ? (
                // Show all levels organized with improved headings
                Object.entries(topicsByLevel).map(([level, topics]) => 
                  topics.length > 0 && (
                    <div key={level} className="topics-level-section">
                      <div className="topics-level-title">
                        <span className={`level-badge ${getLevelBadgeColor(level)}`}>
                          {level.replace(' Level', '')}
                        </span>
                        <span className="topics-count">{topics.length} {topics.length === 1 ? 'Topic' : 'Topics'}</span>
                      </div>
                      <div className="topics-grid">
                        {topics.map((topic) => (
                          <TopicCard 
                            key={topic.id} 
                            topic={topic} 
                            isSelected={selectedTargetTopics.includes(topic.id)}
                            onToggle={handleTopicToggle}
                          />
                        ))}
                      </div>
                    </div>
                  )
                )
              ) : (
                // Show filtered topics
                <div className="topics-section">
                  <div className="topics-grid">
                    {filteredTopics.map((topic) => (
                      <TopicCard 
                        key={topic.id} 
                        topic={topic} 
                        isSelected={selectedTargetTopics.includes(topic.id)}
                        onToggle={handleTopicToggle}
                      />
                    ))}
                  </div>
                </div>
              )}

              {selectedTargetTopics.length > 0 && (
                <>
                  <div className="selected-topics-card">
                    <div className="selected-topics-header">
                      <h4>Selected Topics ({selectedTargetTopics.length})</h4>
                      <button onClick={() => setSelectedTargetTopics([])} className="clear-all-button">
                        Clear All
                      </button>
                    </div>
                    <div className="selected-topics-list">
                      {selectedTargetTopics.map(topicId => {
                        const topic = targetTopics.find(t => t.id === topicId);
                        return (
                          <span key={topicId} className="selected-topic-tag">
                            <span className={`level-indicator ${getLevelBadgeColor(topic?.level)}`}></span>
                            {topic?.name}
                            <X onClick={(e) => { e.stopPropagation(); handleTopicToggle(topicId); }} />
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  <div className="stack-info-card">
                    <div className="stack-info-header">
                      <FileStack className="stack-icon" />
                      <h4>Learning Stack Preview</h4>
                    </div>
                    <p className="stack-info-text">
                      {targetTopics.length - selectedTargetTopics.length} topics will be added to your 
                      learning stack for structured future learning with spaced repetition.
                    </p>
                  </div>

                  <div className="generate-test-wrapper">
                    <button
                      onClick={generateTopicsTest}
                      disabled={isLoading}
                      className={`btn-base btn-success ${isLoading ? 'disabled' : ''}`}
                    >
                      {isLoading ? (
                        <>
                          <Loader className="btn-icon spinning" />
                          Generating Topics Assessment...
                        </>
                      ) : (
                        <>
                          <Play className="btn-icon" />
                          Generate Topics Assessment
                        </>
                      )}
                    </button>
                    <p className="test-description">
                      Approximately 5 questions per topic • {selectedTargetTopics.length * 5} total questions estimated
                    </p>
                  </div>
                </>
              )}
            </>
          )}
        </div>

        <div className="step-actions">
          <button onClick={() => setCurrentStep(2)} className="btn-base btn-secondary">
            <ArrowLeft className="btn-icon" />
            Back to Level Selection
          </button>
        </div>
      </div>
    );
  };

  // Updated TopicCard component with improved level badge styling
  const TopicCard = ({ topic, isSelected, onToggle }) => (
    <div
      className={`topic-card ${isSelected ? 'selected' : ''}`}
      onClick={() => onToggle(topic.id)}
    >
      <div className="topic-card-content">
        <div className={`premium-checkbox ${isSelected ? 'checked' : ''}`}>
          {isSelected && <Check className="checkbox-check-icon" />}
        </div>
        
        <div className="topic-card-main">
          <div className="topic-card-header">
            <h3 className="topic-card-title">{topic.name}</h3>
            <span className={`topic-level-badge ${getLevelBadgeColor(topic.level)}`}>
              {topic.level.replace(' Level', '')}
            </span>
          </div>
          <p className="topic-card-description">{topic.description}</p>
          
          {topic.subtopics && topic.subtopics.length > 0 && (
            <div className="subtopics-section">
              <h4 className="subtopics-title">Key Areas:</h4>
              <div className="subtopics-list">
                {topic.subtopics.slice(0, 3).map((subtopic, index) => (
                  <div key={index} className="subtopic-item">
                    <span className="subtopic-bullet">•</span>
                    <span className="subtopic-text">{subtopic.split('-')[0]?.trim()}</span>
                  </div>
                ))}
                {topic.subtopics.length > 3 && (
                  <div className="subtopic-more">
                    +{topic.subtopics.length - 3} more areas
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderAssessment = () => {
  if (!mockTest || !mockTest.questions) return null;

  const currentQuestion = mockTest.questions[currentQuestionIndex];
  const totalQuestions = mockTest.questions.length;
  const answeredCount = Object.keys(userAnswers).length;
  const progressPercent = ((currentQuestionIndex + 1) / totalQuestions) * 100;

  // Get question status for tracking
  const getQuestionStatus = (index) => {
    const questionId = mockTest.questions[index].id;
    if (index === currentQuestionIndex) return 'current';
    if (userAnswers[questionId] !== undefined) return 'answered';
    return 'unanswered';
  };

  return (
    <div className="assessment-container">
      <div className="assessment-header">
        <h2>
          {testType === 'skills' ? 'Skills Assessment' : 'Topics Assessment'} for {userGoal}
        </h2>
        <div className="assessment-progress">
          <div className="progress-stats">
            <span>Question {currentQuestionIndex + 1} of {totalQuestions}</span>
            <span className="muted">Answered: {answeredCount}/{totalQuestions}</span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Question Tracking Grid - NEW SECTION */}
      <div className="question-tracking">
        <div className="question-tracking-header">
          <h3 className="question-tracking-title">Question Navigation</h3>
          <div className="question-tracking-stats">
            <span>Current: {currentQuestionIndex + 1}</span>
            <span>Answered: {answeredCount}</span>
            <span>Remaining: {totalQuestions - answeredCount}</span>
          </div>
        </div>
        <div className="question-grid">
          {mockTest.questions.map((_, index) => {
            const status = getQuestionStatus(index);
            return (
              <button
                key={index}
                className={`question-number ${status}`}
                onClick={() => setCurrentQuestionIndex(index)}
                title={`Question ${index + 1} - ${status === 'current' ? 'Current' : status === 'answered' ? 'Answered' : 'Not Answered'}`}
              >
                {index + 1}
              </button>
            );
          })}
        </div>
      </div>

      <div className="question-card">
        <div className="question-header-row">
          <div className={`difficulty-badge ${currentQuestion.difficulty || 'medium'}`}>
            {(currentQuestion.difficulty || 'MEDIUM').toUpperCase()}
          </div>
          {testType === 'skills' && currentQuestion.skill_name && (
            <div className="skill-badge">
              <Brain className="badge-icon" />
              {currentQuestion.skill_name}
            </div>
          )}
          {testType === 'topics' && currentQuestion.topic_name && (
            <div className="topic-badge">
              <BookOpen className="badge-icon" />
              {currentQuestion.topic_name}
              {currentQuestion.topic_level && (
                <span className="topic-level-mini">
                  ({currentQuestion.topic_level.replace(' Level', '')})
                </span>
              )}
            </div>
          )}
        </div>
        
        <h3 className="question-text">
          {currentQuestion.question || currentQuestion.text || 'Question not available'}
        </h3>
        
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
              <span className="option-text">{option}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="assessment-actions">
        <button
          onClick={() => {
            setShowAssessment(false);
            setMockTest(null);
            setUserAnswers({});
          }}
          className="btn-base btn-secondary"
        >
          <ArrowLeft className="btn-icon" />
          Exit Assessment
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
              {isLoading ? (
                <>
                  <Loader className="btn-icon spinning" />
                  Submitting...
                </>
              ) : (
                <>
                  <CheckCircle className="btn-icon" />
                  Submit Assessment ({answeredCount}/{totalQuestions})
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

  const renderResults = () => {
    if (!assessmentResults) return null;

    const isSkillsTest = testType === 'skills';
    const goodItems = isSkillsTest ? assessmentResults.good_skills : assessmentResults.good_topics;
    const needsImprovementItems = isSkillsTest ? assessmentResults.needs_improvement_skills : assessmentResults.needs_improvement_topics;

    return (
      <div className="results-container">
        <div className="results-header">
          <h2>
            {isSkillsTest ? 'Skills Assessment' : 'Topics Assessment'} Results
          </h2>
          <p className="muted">
            {userCurrentLevel} → {isSkillsTest ? 'Next Level' : selectedTargetLevel} | Goal: {userGoal}
          </p>
        </div>

        <div className="results-grid">
          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-body">
              <div className={`score-big ${
                assessmentResults.overall_score >= 85 ? 'score-high' :
                assessmentResults.overall_score >= 70 ? 'score-good' :
                assessmentResults.overall_score >= 50 ? 'score-warn' : 'score-low'
              }`}>
                {assessmentResults.overall_score?.toFixed(1)}
                <span className="score-small">%</span>
              </div>
              <div className="progress">
                <div 
                  className={`progress-bar ${
                    assessmentResults.overall_score >= 85 ? 'score-high' :
                    assessmentResults.overall_score >= 70 ? 'score-good' :
                    assessmentResults.overall_score >= 50 ? 'score-warn' : 'score-low'
                  }`}
                  style={{ width: `${assessmentResults.overall_score}%` }}
                >
                  <span className="progress-text">
                    {assessmentResults.total_correct}/{assessmentResults.total_questions}
                  </span>
                </div>
              </div>
              <p className="muted">Overall Performance</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">⏱️</div>
            <div className="stat-body">
              <div className="level-title">{assessmentResults.time_taken_display}</div>
              <p className="muted small">Time taken to complete assessment</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🎯</div>
            <div className="stat-body">
              <div className={`level-badge ${assessmentResults.overall_level}`}>
                {assessmentResults.overall_level?.toUpperCase()}
              </div>
              <p className="muted small">Readiness Level</p>
            </div>
          </div>
        </div>

        <div className="readiness-assessment">
          {assessmentResults.overall_score >= 85 ? (
            <div className="readiness-card excellent">
              <CheckCircle className="readiness-icon" />
              <h3>Excellent Performance!</h3>
              <p>You demonstrate strong proficiency. {isSkillsTest ? 'Ready to select your target level.' : `Ready to advance to ${selectedTargetLevel}.`}</p>
            </div>
          ) : assessmentResults.overall_score >= 70 ? (
            <div className="readiness-card good">
              <TrendingUp className="readiness-icon" />
              <h3>Good Progress</h3>
              <p>Solid foundation with some areas to strengthen {isSkillsTest ? 'before selecting your target level.' : `before advancing to ${selectedTargetLevel}.`}</p>
            </div>
          ) : assessmentResults.overall_score >= 50 ? (
            <div className="readiness-card moderate">
              <BookOpen className="readiness-icon" />
              <h3>Moderate Understanding</h3>
              <p>More preparation needed {isSkillsTest ? 'before selecting your target level.' : `before attempting ${selectedTargetLevel}.`}</p>
            </div>
          ) : (
            <div className="readiness-card needs-work">
              <AlertCircle className="readiness-icon" />
              <h3>Foundational Work Needed</h3>
              <p>Focus on building core skills {isSkillsTest ? 'before selecting your target level.' : `before advancing to ${selectedTargetLevel}.`}</p>
            </div>
          )}
        </div>

        {goodItems && goodItems.length > 0 && (
          <div className="good-items-card">
            <div className="good-items-header">
              <CheckCircle className="good-items-icon" />
              <h3>Strong {isSkillsTest ? 'Skills' : 'Topics'} ✨</h3>
            </div>
            <p className="good-items-description">
              Excellent proficiency demonstrated in:
            </p>
            <div className="good-items-list">
              {goodItems.map((item, index) => (
                <span key={index} className="good-item-tag">
                  <Check className="tag-icon" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}

        {needsImprovementItems && needsImprovementItems.length > 0 && (
          <div className="needs-improvement-card">
            <div className="needs-improvement-header">
              <AlertCircle className="needs-improvement-icon" />
              <h3>Areas for Improvement</h3>
            </div>
            <p className="needs-improvement-description">
              Focus your learning on these {isSkillsTest ? 'skills' : 'topics'}:
            </p>
            <div className="needs-improvement-list">
              {needsImprovementItems.map((item, index) => (
                <span key={index} className="needs-improvement-tag">
                  <Target className="tag-icon" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}

        {(skillStack.length > 0 || topicStack.length > 0) && (
          <div className="learning-stack-card">
            <h3>📚 Your Learning Stack</h3>
            <p className="stack-description">
              Based on your selections, these items have been added to your learning stack for future micro-tests and spaced repetition:
            </p>
            
            {skillStack.length > 0 && (
              <div className="stack-section">
                <h4><Layers className="inline-icon" /> Skills for Future Learning ({skillStack.length})</h4>
                <div className="stack-list">
                  {skillStack.map((skillId, index) => {
                    const skill = availableSkills.find(s => s.id === skillId);
                    return skill ? (
                      <span key={skillId} className="stack-item">
                        {skill.name}
                      </span>
                    ) : null;
                  })}
                </div>
              </div>
            )}

            {topicStack.length > 0 && (
              <div className="stack-section">
                <h4><FileStack className="inline-icon" /> Topics for Future Learning ({topicStack.length})</h4>
                <div className="stack-list">
                  {topicStack.map((topicId, index) => {
                    const topic = targetTopics.find(t => t.id === topicId);
                    return topic ? (
                      <span key={topicId} className="stack-item">
                        <span className={`level-indicator ${getLevelBadgeColor(topic.level)}`}></span>
                        {topic.name}
                      </span>
                    ) : null;
                  })}
                </div>
              </div>
            )}

            <div className="stack-next-steps">
              <h4>Next Steps for Learning Stack</h4>
              <ul>
                <li>Weekly micro-tests on 2-3 skills/topics from your stack</li>
                <li>Spaced repetition sessions to reinforce learning</li>
                <li>Progress tracking and adaptive difficulty adjustment</li>
                <li>Real-world project suggestions based on your stack</li>
              </ul>
            </div>
          </div>
        )}

        {assessmentResults.next_steps && assessmentResults.next_steps.length > 0 && (
          <div className="next-steps-card">
            <h3>📋 Recommended Next Steps</h3>
            <ul className="next-steps-list">
              {assessmentResults.next_steps.map((step, index) => (
                <li key={index}>
                  <span className="step-number">{index + 1}</span>
                  <span className="step-text">{step}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* CORRECTED: Roadmap Button - Only shown after TOPICS Assessment */}
        {!isSkillsTest && (
          <div className="roadmap-cta-card">
            <div className="roadmap-cta-content">
              <Map className="cta-icon" />
              <div className="cta-text">
                <h3>Ready for Your Personalized Learning Roadmap?</h3>
                <p>Based on your topics assessment results, we'll create a customized learning path to help you master {selectedTargetLevel} and achieve your goal as a {userGoal}.</p>
              </div>
              <button
                onClick={handleRoadmapNavigation}
                className="btn-base btn-success"
              >
                <Map className="btn-icon" />
                Generate Learning Roadmap
              </button>
            </div>
          </div>
        )}

        {/* Target Level Selection Button - Only shown after Skills Assessment */}
        {isSkillsTest && (
          <div className="target-level-cta-card">
            <div className="target-level-cta-content">
              <Target className="cta-icon" />
              <div className="cta-text">
                <h3>Ready to Select Your Target Level?</h3>
                <p>Based on your skills assessment results, you can now choose your target advancement level.</p>
              </div>
              <button
                onClick={() => {
                  setShowResults(false);
                  setCurrentStep(2);
                }}
                className="btn-base btn-primary"
              >
                Select Target Level
                <ArrowRight className="btn-icon" />
              </button>
            </div>
          </div>
        )}

        <div className="results-actions">
          <button onClick={() => navigate('/')} className="btn-base btn-secondary">
            <ArrowLeft className="btn-icon" />
            New Assessment
          </button>
          
          {!isSkillsTest && (
            <button onClick={handleResetWorkflow} className="btn-base btn-primary">
              <RotateCcw className="btn-icon" />
              Try Different Path
            </button>
          )}
          
          <button onClick={() => window.print()} className="btn-base btn-success">
            <Download className="btn-icon" />
            Save Results
          </button>
        </div>
      </div>
    );
  };

  // ============================================================================
  // MAIN RENDER
  // ============================================================================

  return (
    <div className="skills-container">
      <div className="skills-wrapper">
        {!showResults && !showAssessment && (
          <div className="progress-step">
            <div className="progress-step-container">
              <div className="progress-step-item">
                <div className={`progress-step-circle ${currentStep >= 1 ? 'completed' : 'inactive'}`}>1</div>
                <span>Skills</span>
              </div>
              <div className={`progress-connector ${currentStep >= 2 ? 'active' : ''}`}></div>
              <div className="progress-step-item">
                <div className={`progress-step-circle ${currentStep >= 2 ? 'completed' : 'inactive'}`}>2</div>
                <span>Target Level</span>
              </div>
              <div className={`progress-connector ${currentStep >= 3 ? 'active' : ''}`}></div>
              <div className="progress-step-item">
                <div className={`progress-step-circle ${currentStep >= 3 ? 'completed' : 'inactive'}`}>3</div>
                <span>Topics</span>
              </div>
            </div>
          </div>
        )}

        {showResults ? renderResults() : 
         showAssessment ? renderAssessment() : 
         currentStep === 1 ? renderStep1() : 
         currentStep === 2 ? renderStep2() : renderStep3()}
      </div>
    </div>
  );
};

export default Skills;