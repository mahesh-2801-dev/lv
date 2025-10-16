
// import React, { useState, useEffect } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';
// import { 
//   ArrowLeft, Calendar, Clock, Target, CheckCircle, BookOpen, 
//   Play, Star, TrendingUp, Award, Zap, Loader, AlertCircle,
//   Download, Share2, ChevronDown, ChevronRight, ExternalLink,
//   BarChart3, Cpu, Database, Code, Calculator, LineChart, RefreshCw,
//   Users, FileText, Video, Globe, Map, Rocket, GraduationCap,
//   Lightbulb, Brain, Settings, Eye, EyeOff
// } from 'lucide-react';
// import { toast } from 'react-toastify';
// import '../assets/roadmap.css';

// const Roadmap = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
  
//   const { 
//     assessmentResults,
//     userGoal,
//     userCurrentLevel, 
//     selectedTargetLevel,
//     sessionId,
//     weakSkills = [],
//     weakTopics = [],
//     strongAreas = []
//   } = location.state || {};

//   const [roadmap, setRoadmap] = useState(null);
//   const [isLoading, setIsLoading] = useState(false);
//   const [isRegenerating, setIsRegenerating] = useState(false);
//   const [error, setError] = useState('');
//   const [expandedPhases, setExpandedPhases] = useState(new Set([1]));
//   const [expandedWeakAreas, setExpandedWeakAreas] = useState(new Set());
//   const [timelinePreference, setTimelinePreference] = useState('standard');
//   const [showExportOptions, setShowExportOptions] = useState(false);
//   const [activeView, setActiveView] = useState('detailed'); // 'detailed' or 'compact'

//   const API_BASE_URL = 'http://localhost:8000';

//   const timelineOptions = [
//     { value: 'relaxed', label: '🕐 Relaxed', description: 'Extended timeline' },
//     { value: 'standard', label: '⚖️ Standard', description: 'Balanced pace' },
//     { value: 'accelerated', label: '🚀 Accelerated', description: 'Fast-track' }
//   ];

//   useEffect(() => {
//     if (!sessionId || !userGoal) {
//       navigate('/skills', { replace: true });
//       return;
//     }

//     if (assessmentResults && !roadmap) {
//       generateRoadmap();
//     }
//   }, [sessionId, userGoal, assessmentResults]);

//   const generateRoadmap = async (timeline = 'standard') => {
//     setIsLoading(true);
//     setError('');

//     try {
//       const assessmentScore = assessmentResults?.overall_score || 
//                             assessmentResults?.score || 
//                             0;

//       const requestPayload = {
//         session_id: sessionId,
//         goal: userGoal || "Data Scientist",
//         current_level: userCurrentLevel || "Beginner Level",
//         target_level: selectedTargetLevel || "Advanced Level",
//         assessment_score: parseFloat(assessmentScore),
//         weak_skills: Array.isArray(weakSkills) ? weakSkills : [],
//         weak_topics: Array.isArray(weakTopics) ? weakTopics : [],
//         strong_areas: Array.isArray(strongAreas) ? strongAreas : [],
//         timeline_preference: timeline
//       };

//       console.log('Generating roadmap with:', requestPayload);

//       const response = await fetch(`${API_BASE_URL}/api/generate-roadmap`, {
//         method: 'POST',
//         headers: { 
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(requestPayload)
//       });

//       if (!response.ok) {
//         const errorData = await response.json().catch(() => ({}));
//         throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
//       }

//       const roadmapData = await response.json();
//       console.log('Roadmap generated successfully:', roadmapData);
      
//       setRoadmap(roadmapData);
//       setTimelinePreference(timeline);
//       setExpandedPhases(new Set([1]));
      
//       toast.success(`🎉 Roadmap generated with ${roadmapData.main_learning_path?.length || 0} phases!`);
//     } catch (error) {
//       console.error('Roadmap generation error:', error);
//       setError(error.message);
//       toast.error(`❌ Failed to generate roadmap: ${error.message}`);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const regenerateRoadmap = async (newTimeline) => {
//     setIsRegenerating(true);
//     try {
//       const response = await fetch(
//         `${API_BASE_URL}/api/regenerate-roadmap/${sessionId}?timeline_preference=${newTimeline}`, 
//         {
//           method: 'POST',
//           headers: { 
//             'Content-Type': 'application/json'
//           }
//         }
//       );

//       if (!response.ok) {
//         throw new Error('Failed to regenerate roadmap');
//       }

//       const newRoadmap = await response.json();
//       setRoadmap(newRoadmap);
//       setTimelinePreference(newTimeline);
//       toast.success(`🔄 Roadmap updated with ${newRoadmap.main_learning_path?.length || 0} phases!`);
//     } catch (error) {
//       console.error('Regeneration error:', error);
//       toast.error('❌ Failed to regenerate roadmap');
//     } finally {
//       setIsRegenerating(false);
//     }
//   };

//   const handleResourceClick = (resource) => {
//     if (resource.url && !resource.url.includes('example.com')) {
//       window.open(resource.url, '_blank', 'noopener,noreferrer');
//     } else {
//       toast.info('🔗 Resource link not available for this topic');
//     }
//   };

//   const calculateProgress = () => {
//     if (!roadmap?.main_learning_path) return 0;
//     return 0;
//   };

//   const expandAllPhases = () => {
//     if (roadmap?.main_learning_path) {
//       const allPhaseNumbers = roadmap.main_learning_path.map(phase => phase.phase_number);
//       setExpandedPhases(new Set(allPhaseNumbers));
//     }
//   };

//   const collapseAllPhases = () => {
//     setExpandedPhases(new Set());
//   };

//   const togglePhase = (phaseNumber) => {
//     setExpandedPhases(prev => {
//       const newSet = new Set(prev);
//       if (newSet.has(phaseNumber)) {
//         newSet.delete(phaseNumber);
//       } else {
//         newSet.add(phaseNumber);
//       }
//       return newSet;
//     });
//   };

//   const toggleWeakArea = (areaIndex) => {
//     setExpandedWeakAreas(prev => {
//       const newSet = new Set(prev);
//       if (newSet.has(areaIndex)) {
//         newSet.delete(areaIndex);
//       } else {
//         newSet.add(areaIndex);
//       }
//       return newSet;
//     });
//   };

//   const getDifficultyColor = (difficulty) => {
//     switch (difficulty?.toLowerCase()) {
//       case 'beginner': return '#10b981';
//       case 'intermediate': return '#f59e0b';
//       case 'advanced': return '#ef4444';
//       default: return '#6366f1';
//     }
//   };

//   const getSkillIcon = (skill) => {
//     const skillLower = skill.toLowerCase();
//     if (skillLower.includes('python') || skillLower.includes('programming')) {
//       return <Code size={18} />;
//     } else if (skillLower.includes('data') || skillLower.includes('analysis')) {
//       return <Database size={18} />;
//     } else if (skillLower.includes('machine') || skillLower.includes('learning')) {
//       return <Cpu size={18} />;
//     } else if (skillLower.includes('math') || skillLower.includes('stat')) {
//       return <Calculator size={18} />;
//     } else if (skillLower.includes('deep') || skillLower.includes('neural')) {
//       return <BarChart3 size={18} />;
//     } else {
//       return <LineChart size={18} />;
//     }
//   };

//   const getResourceIcon = (type) => {
//     switch (type) {
//       case 'youtube': return <Video size={14} />;
//       case 'article': return <FileText size={14} />;
//       case 'documentation': return <BookOpen size={14} />;
//       case 'practice': return <Zap size={14} />;
//       case 'community': return <Users size={14} />;
//       default: return <Globe size={14} />;
//     }
//   };

//   const exportRoadmap = async (format = 'markdown') => {
//     if (!roadmap) return;
    
//     try {
//       const response = await fetch(`${API_BASE_URL}/api/roadmap/export/${sessionId}?format=${format}`);
//       if (!response.ok) throw new Error('Export failed');
      
//       const data = await response.json();
      
//       if (format === 'markdown') {
//         const blob = new Blob([data.content], { type: 'text/markdown' });
//         const url = URL.createObjectURL(blob);
//         const a = document.createElement('a');
//         a.href = url;
//         a.download = data.filename;
//         document.body.appendChild(a);
//         a.click();
//         document.body.removeChild(a);
//         URL.revokeObjectURL(url);
//       } else {
//         // JSON download
//         const blob = new Blob([JSON.stringify(data.content, null, 2)], { type: 'application/json' });
//         const url = URL.createObjectURL(blob);
//         const a = document.createElement('a');
//         a.href = url;
//         a.download = data.filename;
//         document.body.appendChild(a);
//         a.click();
//         document.body.removeChild(a);
//         URL.revokeObjectURL(url);
//       }
      
//       toast.success(`📥 Roadmap exported as ${format.toUpperCase()}!`);
//       setShowExportOptions(false);
//     } catch (error) {
//       console.error('Export error:', error);
//       toast.error('❌ Failed to export roadmap');
//     }
//   };

//   const shareRoadmap = async () => {
//     if (!roadmap) return;
    
//     if (navigator.share) {
//       try {
//         await navigator.share({
//           title: `My ${roadmap.goal} Learning Roadmap`,
//           text: `Check out my personalized learning roadmap to become a ${roadmap.goal} with ${roadmap.main_learning_path?.length || 0} phases`,
//           url: window.location.href,
//         });
//         toast.success('📤 Roadmap shared successfully!');
//       } catch (error) {
//         console.log('Sharing cancelled');
//       }
//     } else {
//       const roadmapUrl = window.location.href;
//       navigator.clipboard.writeText(roadmapUrl).then(() => {
//         toast.success('🔗 Roadmap link copied to clipboard!');
//       });
//     }
//   };

//   const getTimelineIcon = (timeline) => {
//     switch (timeline) {
//       case 'relaxed': return '🕐';
//       case 'accelerated': return '🚀';
//       default: return '⚖️';
//     }
//   };

//   if (isLoading) {
//     return (
//       <div className="roadmap-container">
//         <div className="roadmap-loading-card">
//           <div className="loading-spinner">
//             <Loader className="roadmap-spinner" size={48} />
//           </div>
//           <h2 className="roadmap-loading-title">Crafting Your Personalized Learning Journey</h2>
//           <p className="roadmap-loading-text">
//             Analyzing your skills and creating a tailored roadmap to become a {userGoal}...
//           </p>
//           <div className="roadmap-loading-details">
//             <div className="loading-step">
//               <div className="step-icon">📊</div>
//               <span>Analyzing assessment results</span>
//             </div>
//             <div className="loading-step">
//               <div className="step-icon">🎯</div>
//               <span>Identifying focus areas</span>
//             </div>
//             <div className="loading-step">
//               <div className="step-icon">📚</div>
//               <span>Structuring learning phases</span>
//             </div>
//             <div className="loading-step">
//               <div className="step-icon">🔧</div>
//               <span>Curating resources</span>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (error && !roadmap) {
//     return (
//       <div className="roadmap-container">
//         <div className="roadmap-error-card">
//           <AlertCircle size={48} className="error-icon" />
//           <h2 className="roadmap-error-title">Roadmap Generation Failed</h2>
//           <p className="roadmap-error-text">{error}</p>
//           <div className="roadmap-error-actions">
//             <button onClick={generateRoadmap} className="roadmap-btn roadmap-btn-primary">
//               <RefreshCw size={16} />
//               Try Again
//             </button>
//             <button onClick={() => navigate('/skills')} className="roadmap-btn roadmap-btn-secondary">
//               <ArrowLeft size={16} />
//               Back to Assessment
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (!roadmap) {
//     return (
//       <div className="roadmap-container">
//         <div className="roadmap-setup-card">
//           <div className="setup-icon">
//             <Map size={64} />
//           </div>
//           <h1 className="roadmap-setup-title">Chart Your Learning Path</h1>
//           <p className="roadmap-setup-text">
//             Ready to transform your {userCurrentLevel} skills into {selectedTargetLevel} expertise as a {userGoal}?
//           </p>
//           <button onClick={generateRoadmap} className="roadmap-btn roadmap-btn-primary">
//             <Rocket size={20} />
//             Generate My Roadmap
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="roadmap-container">
//       <div className="roadmap-wrapper">
//         {/* Header */}
//         <div className="roadmap-header">
//           <div className="roadmap-header-main">
//             <button onClick={() => navigate('/skills')} className="roadmap-back-btn">
//               <ArrowLeft size={20} />
//               Back to Assessment
//             </button>
//             <div className="roadmap-header-content">
//               <div className="roadmap-badge">
//                 <GraduationCap size={16} />
//                 Personalized Learning Path
//               </div>
//               <h1 className="roadmap-title">
//                 Your Journey to Becoming a <span className="goal-highlight">{roadmap.goal}</span>
//               </h1>
//               <p className="roadmap-subtitle">
//                 {roadmap.main_learning_path?.length || 0}-phase roadmap from {roadmap.current_level} to {roadmap.target_level}
//               </p>
//             </div>
//           </div>
          
//           <div className="roadmap-header-actions">
//             <div className="view-toggle">
//               <button 
//                 className={`view-btn ${activeView === 'compact' ? 'active' : ''}`}
//                 onClick={() => setActiveView('compact')}
//               >
//                 <Eye size={16} />
//                 Compact
//               </button>
//               <button 
//                 className={`view-btn ${activeView === 'detailed' ? 'active' : ''}`}
//                 onClick={() => setActiveView('detailed')}
//               >
//                 <EyeOff size={16} />
//                 Detailed
//               </button>
//             </div>

//             <div className="roadmap-timeline-selector">
//               <label>Timeline Speed:</label>
//               <select 
//                 value={timelinePreference}
//                 onChange={(e) => regenerateRoadmap(e.target.value)}
//                 disabled={isRegenerating}
//                 className="timeline-select"
//               >
//                 {timelineOptions.map(option => (
//                   <option key={option.value} value={option.value}>
//                     {option.label} {option.description}
//                   </option>
//                 ))}
//               </select>
//               {isRegenerating && <Loader size={16} className="regenerate-spinner" />}
//             </div>

//             <div className="action-buttons">
//               <div className="dropdown-container">
//                 <button 
//                   onClick={() => setShowExportOptions(!showExportOptions)}
//                   className="roadmap-btn roadmap-btn-secondary"
//                 >
//                   <Download size={18} />
//                   Export
//                 </button>
//                 {showExportOptions && (
//                   <div className="dropdown-menu">
//                     <button onClick={() => exportRoadmap('markdown')} className="dropdown-item">
//                       <FileText size={16} />
//                       Export as Markdown
//                     </button>
//                     <button onClick={() => exportRoadmap('json')} className="dropdown-item">
//                       <Code size={16} />
//                       Export as JSON
//                     </button>
//                   </div>
//                 )}
//               </div>
              
//               <button onClick={shareRoadmap} className="roadmap-btn roadmap-btn-secondary">
//                 <Share2 size={18} />
//                 Share
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Progress Overview */}
//         <div className="progress-overview">
//           <div className="progress-header">
//             <h2>Journey Progress</h2>
//             <div className="progress-stats">
//               <span>{calculateProgress()}% Complete</span>
//             </div>
//           </div>
//           <div className="progress-bar">
//             <div 
//               className="progress-fill"
//               style={{ width: `${calculateProgress()}%` }}
//             ></div>
//           </div>
//         </div>

//         {/* Stats Grid */}
//         <div className="roadmap-stats-grid">
//           <div className="stat-card">
//             <div className="stat-icon calendar">
//               <Calendar size={24} />
//             </div>
//             <div className="stat-content">
//               <div className="stat-value">{roadmap.total_duration_weeks}</div>
//               <div className="stat-label">Total Weeks</div>
//             </div>
//           </div>
          
//           <div className="stat-card">
//             <div className="stat-icon clock">
//               <Clock size={24} />
//             </div>
//             <div className="stat-content">
//               <div className="stat-value">{roadmap.total_hours}</div>
//               <div className="stat-label">Study Hours</div>
//             </div>
//           </div>
          
//           <div className="stat-card">
//             <div className="stat-icon target">
//               <Target size={24} />
//             </div>
//             <div className="stat-content">
//               <div className="stat-value">{roadmap.main_learning_path?.length || 0}</div>
//               <div className="stat-label">Learning Phases</div>
//             </div>
//           </div>
          
//           <div className="stat-card">
//             <div className="stat-icon award">
//               <Award size={24} />
//             </div>
//             <div className="stat-content">
//               <div className="stat-value">{roadmap.weak_area_roadmaps?.length || 0}</div>
//               <div className="stat-label">Focus Areas</div>
//             </div>
//           </div>
//         </div>

//         {/* Assessment Summary */}
//         {roadmap.assessment_summary && (
//           <div className="roadmap-assessment-card">
//             <div className="assessment-header">
//               <Brain size={24} />
//               <h2>Assessment Insights</h2>
//             </div>
//             <div className="assessment-grid">
//               <div className="assessment-item">
//                 <span className="assessment-label">Current Proficiency</span>
//                 <span className="assessment-value proficiency">
//                   {roadmap.assessment_summary.proficiency_level}
//                 </span>
//               </div>
//               <div className="assessment-item">
//                 <span className="assessment-label">Readiness Score</span>
//                 <span className="assessment-value score">
//                   {roadmap.assessment_summary.readiness_score}%
//                 </span>
//               </div>
//               <div className="assessment-item">
//                 <span className="assessment-label">Learning Style</span>
//                 <span className="assessment-value style">
//                   {roadmap.assessment_summary.learning_style_recommendation}
//                 </span>
//               </div>
//               <div className="assessment-item">
//                 <span className="assessment-label">Timeline</span>
//                 <span className="assessment-value timeline">
//                   {getTimelineIcon(timelinePreference)} {timelinePreference}
//                 </span>
//               </div>
//             </div>
            
//             {roadmap.assessment_summary.key_strengths?.length > 0 && (
//               <div className="strengths-section">
//                 <h4>🎯 Your Strengths</h4>
//                 <div className="tags-container">
//                   {roadmap.assessment_summary.key_strengths.map((strength, idx) => (
//                     <span key={idx} className="tag tag-success">
//                       <CheckCircle size={14} />
//                       {strength}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             )}
            
//             {roadmap.assessment_summary.priority_gaps?.length > 0 && (
//               <div className="gaps-section">
//                 <h4>💡 Areas for Improvement</h4>
//                 <div className="tags-container">
//                   {roadmap.assessment_summary.priority_gaps.map((gap, idx) => (
//                     <span key={idx} className="tag tag-warning">
//                       <Lightbulb size={14} />
//                       {gap}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>
//         )}

//         {/* Weak Areas */}
//         {roadmap.weak_area_roadmaps?.length > 0 && (
//           <div className="weak-areas-section">
//             <div className="section-header">
//               <Target size={24} />
//               <h2>Priority Focus Areas</h2>
//             </div>
//             <div className="weak-areas-grid">
//               {roadmap.weak_area_roadmaps.map((weakArea, idx) => (
//                 <div key={idx} className="weak-area-card">
//                   <div 
//                     className="weak-area-header"
//                     onClick={() => toggleWeakArea(idx)}
//                   >
//                     <div className="weak-area-main">
//                       <div className="weak-area-icon">
//                         {getSkillIcon(weakArea.area)}
//                       </div>
//                       <div className="weak-area-info">
//                         <h3>{weakArea.area}</h3>
//                         <p className="weak-area-gap">{weakArea.current_gap}</p>
//                       </div>
//                     </div>
//                     <div className="weak-area-meta">
//                       <span className="weak-area-hours">
//                         <Clock size={16} />
//                         {weakArea.estimated_hours}h
//                       </span>
//                       {expandedWeakAreas.has(idx) ? 
//                         <ChevronDown size={20} /> : 
//                         <ChevronRight size={20} />
//                       }
//                     </div>
//                   </div>

//                   {expandedWeakAreas.has(idx) && (
//                     <div className="weak-area-content">
//                       <div className="weak-area-target">
//                         <strong>🎯 Target:</strong> {weakArea.target_proficiency}
//                       </div>
                      
//                       {weakArea.sub_phases?.map((subPhase, subIdx) => (
//                         <div key={subIdx} className="sub-phase">
//                           <h4 className="sub-phase-title">
//                             {subPhase.title} 
//                             <span className="sub-phase-hours">({subPhase.duration_hours}h)</span>
//                           </h4>
                          
//                           {subPhase.tasks?.length > 0 && (
//                             <div className="sub-phase-tasks">
//                               <h5>📋 Tasks</h5>
//                               <ul>
//                                 {subPhase.tasks.map((task, taskIdx) => (
//                                   <li key={taskIdx}>
//                                     <CheckCircle size={14} />
//                                     {task}
//                                   </li>
//                                 ))}
//                               </ul>
//                             </div>
//                           )}

//                           {subPhase.resources?.length > 0 && (
//                             <div className="sub-phase-resources">
//                               <h5>🔗 Resources</h5>
//                               <div className="resource-links">
//                                 {subPhase.resources.map((resource, resIdx) => (
//                                   <a
//                                     key={resIdx}
//                                     href={resource.url}
//                                     onClick={(e) => {
//                                       e.preventDefault();
//                                       handleResourceClick(resource);
//                                     }}
//                                     className="resource-link"
//                                   >
//                                     {getResourceIcon(resource.type)}
//                                     <span className="resource-title">{resource.title}</span>
//                                     <span className="resource-type">{resource.type}</span>
//                                     <ExternalLink size={12} />
//                                   </a>
//                                 ))}
//                               </div>
//                             </div>
//                           )}
//                         </div>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* Main Learning Path */}
//         <div className="phases-section">
//           <div className="section-header">
//             <BookOpen size={24} />
//             <h2>Main Learning Path</h2>
//             <div className="phase-controls">
//               <button onClick={expandAllPhases} className="control-btn">
//                 Expand All
//               </button>
//               <button onClick={collapseAllPhases} className="control-btn">
//                 Collapse All
//               </button>
//             </div>
//           </div>

//           <div className="phases-container">
//             {roadmap.main_learning_path?.map((phase) => (
//               <div key={phase.phase_number} className="phase-card">
//                 <div 
//                   className="phase-header"
//                   onClick={() => togglePhase(phase.phase_number)}
//                 >
//                   <div className="phase-main">
//                     <div className="phase-number">
//                       Phase {phase.phase_number}
//                     </div>
//                     <div className="phase-info">
//                       <h3 className="phase-title">{phase.title}</h3>
//                       <p className="phase-description">{phase.description}</p>
//                     </div>
//                   </div>
//                   <div className="phase-meta">
//                     <div className="meta-items">
//                       <span className="meta-item">
//                         <Calendar size={16} />
//                         {phase.duration_weeks} weeks
//                       </span>
//                       <span className="meta-item">
//                         <BookOpen size={16} />
//                         {phase.topics?.length || 0} topics
//                       </span>
//                     </div>
//                     {expandedPhases.has(phase.phase_number) ? 
//                       <ChevronDown size={20} /> : 
//                       <ChevronRight size={20} />
//                     }
//                   </div>
//                 </div>

//                 {expandedPhases.has(phase.phase_number) && (
//                   <div className="phase-content">
//                     {/* Objectives */}
//                     <div className="objectives-section">
//                       <h4>🎯 Learning Objectives</h4>
//                       <div className="objectives-grid">
//                         {phase.objectives?.map((obj, idx) => (
//                           <div key={idx} className="objective-item">
//                             <CheckCircle size={18} className="objective-icon" />
//                             <span>{obj}</span>
//                           </div>
//                         ))}
//                       </div>
//                     </div>

//                     {/* Topics */}
//                     <div className="topics-section">
//                       <h4>📚 Topics & Learning Materials</h4>
//                       <div className="topics-grid">
//                         {phase.topics?.map((topic, idx) => (
//                           <div key={idx} className="topic-card">
//                             <div className="topic-header">
//                               <h5 className="topic-name">{topic.name}</h5>
//                               <span 
//                                 className="difficulty-badge"
//                                 style={{
//                                   backgroundColor: getDifficultyColor(topic.difficulty) + '20',
//                                   color: getDifficultyColor(topic.difficulty),
//                                   borderColor: getDifficultyColor(topic.difficulty)
//                                 }}
//                               >
//                                 {topic.difficulty}
//                               </span>
//                             </div>
                            
//                             <p className="topic-description">{topic.description}</p>
                            
//                             <div className="topic-meta">
//                               <span className="topic-duration">
//                                 <Clock size={14} />
//                                 {topic.duration_hours} hours
//                               </span>
//                             </div>

//                             {/* Practical Tasks */}
//                             {topic.practical_tasks?.length > 0 && (
//                               <div className="practical-tasks">
//                                 <h6>⚡ Practical Tasks</h6>
//                                 <ul className="tasks-list">
//                                   {topic.practical_tasks.map((task, taskIdx) => (
//                                     <li key={taskIdx} className="task-item">
//                                       <Zap size={12} />
//                                       {task}
//                                     </li>
//                                   ))}
//                                 </ul>
//                               </div>
//                             )}

//                             {/* Resources */}
//                             {topic.resources?.length > 0 && (
//                               <div className="resources-section">
//                                 <h6>🔗 Learning Resources</h6>
//                                 <div className="resource-links">
//                                   {topic.resources.map((resource, resIdx) => (
//                                     <a
//                                       key={resIdx}
//                                       href={resource.url}
//                                       onClick={(e) => {
//                                         e.preventDefault();
//                                         handleResourceClick(resource);
//                                       }}
//                                       className="resource-link"
//                                     >
//                                       {getResourceIcon(resource.type)}
//                                       <span className="resource-title">{resource.title}</span>
//                                       <span className="resource-type">{resource.type}</span>
//                                       <ExternalLink size={12} />
//                                     </a>
//                                   ))}
//                                 </div>
//                               </div>
//                             )}

//                             {/* Practice Suggestions */}
//                             {topic.practice_suggestions?.length > 0 && (
//                               <div className="practice-section">
//                                 <h6>📈 Practice Suggestions</h6>
//                                 <ul className="practice-list">
//                                   {topic.practice_suggestions.map((suggestion, sidx) => (
//                                     <li key={sidx} className="practice-item">
//                                       <TrendingUp size={12} />
//                                       {suggestion}
//                                     </li>
//                                   ))}
//                                 </ul>
//                               </div>
//                             )}
//                           </div>
//                         ))}
//                       </div>
//                     </div>

//                     {/* Milestones */}
//                     {phase.milestones?.length > 0 && (
//                       <div className="milestones-section">
//                         <h4>🏆 Phase Milestones</h4>
//                         <div className="milestones-grid">
//                           {phase.milestones.map((milestone, idx) => (
//                             <div key={idx} className="milestone-item">
//                               <Star size={18} className="milestone-icon" />
//                               <span>{milestone}</span>
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Success Metrics */}
//         {roadmap.success_metrics?.length > 0 && (
//           <div className="success-section">
//             <div className="section-header">
//               <Award size={24} />
//               <h2>Success Metrics</h2>
//             </div>
//             <div className="success-grid">
//               {roadmap.success_metrics.map((metric, idx) => (
//                 <div key={idx} className="success-item">
//                   <div className="success-icon">
//                     <Award size={18} />
//                   </div>
//                   <span>{metric}</span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* Study Plan */}
//         {roadmap.study_plan && (
//           <div className="study-plan-section">
//             <div className="section-header">
//               <Calendar size={24} />
//               <h2>Study Plan & Schedule</h2>
//             </div>
//             <div className="study-plan-grid">
//               <div className="study-plan-card">
//                 <h3>📅 Weekly Schedule</h3>
//                 <div className="plan-item">
//                   <strong>Total Hours/Week:</strong> {roadmap.study_plan.weekly_hours} hours
//                 </div>
//                 <div className="plan-item">
//                   <strong>Daily Hours:</strong> {roadmap.study_plan.study_schedule?.recommended_daily_hours} hours
//                 </div>
//                 <div className="plan-item">
//                   <strong>Rest Days:</strong> {roadmap.study_plan.study_schedule?.rest_days} days/week
//                 </div>
//               </div>
              
//               <div className="study-plan-card">
//                 <h3>🎯 Focus Distribution</h3>
//                 <div className="plan-item">
//                   <strong>Weak Areas:</strong> {roadmap.study_plan.study_schedule?.weak_areas_focus}
//                 </div>
//                 <div className="plan-item">
//                   <strong>Main Path:</strong> {roadmap.study_plan.study_schedule?.main_path_focus}
//                 </div>
//               </div>
              
//               <div className="study-plan-card">
//                 <h3>🚀 Learning Approach</h3>
//                 <div className="plan-item">
//                   <strong>Style:</strong> {roadmap.study_plan.learning_approach}
//                 </div>
//                 <div className="plan-item">
//                   <strong>Timeline:</strong> {roadmap.study_plan.timeline}
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Footer Actions */}
//         <div className="roadmap-footer">
//           <div className="footer-actions">
//             <button 
//               onClick={() => regenerateRoadmap(timelinePreference)} 
//               className="roadmap-btn roadmap-btn-primary"
//               disabled={isRegenerating}
//             >
//               <RefreshCw size={18} />
//               {isRegenerating ? 'Regenerating...' : 'Regenerate Roadmap'}
//             </button>
            
//             <button onClick={exportRoadmap} className="roadmap-btn roadmap-btn-success">
//               <Download size={18} />
//               Export Roadmap
//             </button>
            
//             <button onClick={shareRoadmap} className="roadmap-btn roadmap-btn-secondary">
//               <Share2 size={18} />
//               Share Journey
//             </button>
            
//             <button onClick={() => navigate('/skills')} className="roadmap-btn roadmap-btn-outline">
//               <ArrowLeft size={18} />
//               Back to Assessment
//             </button>
//           </div>
          
//           <div className="footer-note">
//             <p>✨ Your personalized learning journey starts now! Track your progress and adjust as needed.</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Roadmap;




import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Calendar, Clock, Target, CheckCircle, BookOpen, 
  Play, Star, TrendingUp, Award, Zap, Loader, AlertCircle,
  Download, Share2, ChevronDown, ChevronRight, ExternalLink,
  BarChart3, Cpu, Database, Code, Calculator, LineChart, RefreshCw,
  Users, FileText, Video, Globe, Map, Rocket, GraduationCap,
  Lightbulb, Brain, Settings, Eye, EyeOff, CheckSquare, Square,
  Calendar as CalendarIcon, Clock as ClockIcon, FolderOpen,
  Youtube, FileCode, Wrench, Users as UsersIcon,
  Sparkles, FileSearch
} from 'lucide-react';
import { toast } from 'react-toastify';
import '../assets/roadmap.css';
import jsPDF from 'jspdf';

const Roadmap = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const { 
    assessmentResults,
    userGoal,
    userCurrentLevel, 
    selectedTargetLevel,
    sessionId,
    weakSkills = [],
    weakTopics = [],
    strongAreas = []
  } = location.state || {};

  const [roadmap, setRoadmap] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [error, setError] = useState('');
  const [expandedWeeks, setExpandedWeeks] = useState(new Set([1]));
  const [expandedDays, setExpandedDays] = useState(new Set());
  const [timelinePreference, setTimelinePreference] = useState('standard');
  const [activeView, setActiveView] = useState('daily');
  const [progress, setProgress] = useState({});
  const [uniqueTaskCheck, setUniqueTaskCheck] = useState({});

  const API_BASE_URL = 'http://localhost:8000';

  const timelineOptions = [
    { value: 'relaxed', label: '🕐 Relaxed', description: 'Extended timeline' },
    { value: 'standard', label: '⚖️ Standard', description: 'Balanced pace' },
    { value: 'accelerated', label: '🚀 Accelerated', description: 'Fast-track' }
  ];

  useEffect(() => {
    if (!sessionId || !userGoal) {
      navigate('/skills', { replace: true });
      return;
    }

    if (assessmentResults && !roadmap) {
      generateRoadmap();
    }
  }, [sessionId, userGoal, assessmentResults]);

  useEffect(() => {
    if (roadmap) {
      calculateProgress();
      checkTaskUniqueness();
    }
  }, [roadmap]);

  const checkTaskUniqueness = () => {
    if (!roadmap?.weekly_schedule) return;

    const taskTitles = new Set();
    const duplicates = new Set();
    const uniquenessReport = {};

    roadmap.weekly_schedule.forEach((week, weekIndex) => {
      uniquenessReport[week.week_number] = { total: 0, unique: 0, duplicates: [] };
      
      week.days?.forEach((day, dayIndex) => {
        day.tasks?.forEach((task, taskIndex) => {
          const taskKey = task.title.toLowerCase().trim();
          uniquenessReport[week.week_number].total++;
          
          if (taskTitles.has(taskKey)) {
            duplicates.add(taskKey);
            uniquenessReport[week.week_number].duplicates.push({
              day: day.day_number,
              task: task.title
            });
          } else {
            taskTitles.add(taskKey);
            uniquenessReport[week.week_number].unique++;
          }
        });
      });
    });

    setUniqueTaskCheck({
      totalTasks: Array.from(taskTitles).length,
      duplicateCount: duplicates.size,
      report: uniquenessReport
    });

    if (duplicates.size > 0) {
      console.warn(`Found ${duplicates.size} duplicate tasks across roadmap`);
    }
  };

  const generateRoadmap = async (timeline = 'standard') => {
    setIsLoading(true);
    setError('');

    try {
      const assessmentScore = assessmentResults?.overall_score || assessmentResults?.score || 0;

      const requestPayload = {
        session_id: sessionId,
        goal: userGoal || "Data Scientist",
        current_level: userCurrentLevel || "Beginner Level",
        target_level: selectedTargetLevel || "Advanced Level",
        assessment_score: parseFloat(assessmentScore),
        weak_skills: Array.isArray(weakSkills) ? weakSkills : [],
        weak_topics: Array.isArray(weakTopics) ? weakTopics : [],
        strong_areas: Array.isArray(strongAreas) ? strongAreas : [],
        timeline_preference: timeline
      };

      console.log('Generating unique daily roadmap with:', requestPayload);

      const response = await fetch(`${API_BASE_URL}/api/generate-roadmap`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestPayload)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
      }

      const roadmapData = await response.json();
      console.log('Unique daily roadmap generated successfully:', roadmapData);
      
      setRoadmap(roadmapData);
      setTimelinePreference(timeline);
      setExpandedWeeks(new Set([1]));
      
      const weekCount = roadmapData.weekly_schedule?.length || 0;
      const dayCount = roadmapData.total_days || 0;
      const taskCount = roadmapData.weekly_schedule?.reduce((total, week) => 
        total + (week.days?.reduce((dayTotal, day) => 
          dayTotal + (day.tasks?.length || 0), 0) || 0), 0) || 0;
      
      toast.success(`🎉 Generated ${weekCount} weeks, ${dayCount} days, ${taskCount} unique tasks!`);
    } catch (error) {
      console.error('Roadmap generation error:', error);
      setError(error.message);
      toast.error(`❌ Failed to generate roadmap: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const regenerateRoadmap = async (newTimeline) => {
    setIsRegenerating(true);
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/regenerate-roadmap/${sessionId}?timeline_preference=${newTimeline}`, 
        {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json'
          }
        }
      );

      if (!response.ok) {
        throw new Error('Failed to regenerate roadmap');
      }

      const newRoadmap = await response.json();
      setRoadmap(newRoadmap);
      setTimelinePreference(newTimeline);
      
      const uniqueTasks = new Set();
      newRoadmap.weekly_schedule?.forEach(week => 
        week.days?.forEach(day => 
          day.tasks?.forEach(task => 
            uniqueTasks.add(task.title.toLowerCase())
          )
        )
      );
      
      toast.success(`🔄 Roadmap updated with ${uniqueTasks.size} unique tasks!`);
    } catch (error) {
      console.error('Regeneration error:', error);
      toast.error('❌ Failed to regenerate roadmap');
    } finally {
      setIsRegenerating(false);
    }
  };

  const calculateProgress = async () => {
    if (!roadmap) return;
    
    try {
      const response = await fetch(`${API_BASE_URL}/api/roadmap/progress/${sessionId}`);
      if (response.ok) {
        const progressData = await response.json();
        setProgress(progressData);
      }
    } catch (error) {
      console.error('Progress calculation error:', error);
    }
  };

  const updateTaskStatus = async (weekIndex, dayIndex, taskIndex, completed) => {
    if (!roadmap) return;
    
    try {
      const response = await fetch(`${API_BASE_URL}/api/roadmap/update-task/${sessionId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          week_index: weekIndex,
          day_index: dayIndex,
          task_index: taskIndex,
          completed: completed
        })
      });

      if (response.ok) {
        const updatedRoadmap = { ...roadmap };
        updatedRoadmap.weekly_schedule[weekIndex].days[dayIndex].tasks[taskIndex].completed = completed;
        setRoadmap(updatedRoadmap);
        calculateProgress();
        
        toast.success(completed ? '✅ Task marked as completed!' : '📝 Task marked as pending');
      }
    } catch (error) {
      console.error('Task update error:', error);
      toast.error('❌ Failed to update task status');
    }
  };

  const handleResourceClick = (resource) => {
    if (resource.url && !resource.url.includes('example.com')) {
      window.open(resource.url, '_blank', 'noopener,noreferrer');
    } else {
      toast.info('🔗 Resource link not available for this topic');
    }
  };

  const expandAllWeeks = () => {
    if (roadmap?.weekly_schedule) {
      const allWeekNumbers = roadmap.weekly_schedule.map(week => week.week_number);
      setExpandedWeeks(new Set(allWeekNumbers));
    }
  };

  const collapseAllWeeks = () => {
    setExpandedWeeks(new Set());
  };

  const toggleWeek = (weekNumber) => {
    setExpandedWeeks(prev => {
      const newSet = new Set(prev);
      if (newSet.has(weekNumber)) {
        newSet.delete(weekNumber);
      } else {
        newSet.add(weekNumber);
      }
      return newSet;
    });
  };

  const toggleDay = (weekNumber, dayNumber) => {
    const key = `${weekNumber}-${dayNumber}`;
    setExpandedDays(prev => {
      const newSet = new Set(prev);
      if (newSet.has(key)) {
        newSet.delete(key);
      } else {
        newSet.add(key);
      }
      return newSet;
    });
  };

  const getResourceIcon = (type) => {
    switch (type) {
      case 'youtube': return <Youtube size={14} />;
      case 'article': return <FileText size={14} />;
      case 'documentation': return <FileCode size={14} />;
      case 'practice': return <Wrench size={14} />;
      case 'project': return <FolderOpen size={14} />;
      case 'community': return <UsersIcon size={14} />;
      default: return <Globe size={14} />;
    }
  };

  const getTaskTypeIcon = (type) => {
    switch (type) {
      case 'project': return <FolderOpen size={16} />;
      case 'practice': return <Wrench size={16} />;
      case 'review': return <BookOpen size={16} />;
      default: return <BookOpen size={16} />;
    }
  };

  const getTaskTypeColor = (type) => {
    switch (type) {
      case 'project': return '#8b5cf6';
      case 'practice': return '#06b6d4';
      case 'review': return '#10b981';
      default: return '#3b82f6';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };


  //export function
  // const ExportButton = ({ roadmapData }) => {
  const handleExport = () => {
    if (!roadmap) {
      alert('No roadmap data available to export');
      return;
    }

    const doc = new jsPDF();
    let yPosition = 20;
    
    // Title
    doc.setFontSize(20);
    doc.text('LearnVibe Learning Roadmap', 20, yPosition);
    yPosition += 15;
    
    // Goal Information
    doc.setFontSize(12);
    doc.text(`Goal: ${roadmap.goal || 'Data Scientist'}`, 20, yPosition);
    yPosition += 8;
    doc.text(`Current Level: ${roadmap.current_level || 'Beginner Level'}`, 20, yPosition);
    yPosition += 8;
    doc.text(`Target Level: ${roadmap.target_level || 'Advanced Level'}`, 20, yPosition);
    yPosition += 8;
    doc.text(`Timeline: ${roadmap.total_weeks || 0} weeks, ${roadmap.total_days || 0} days`, 20, yPosition);
    yPosition += 15;
    
    // Progress Information (if available)
    if (roadmap.progress_percentage !== undefined) {
      doc.text(`Progress: ${roadmap.progress_percentage || 0}% completed`, 20, yPosition);
      yPosition += 15;
    }
    
    // Weekly Schedule
    doc.setFontSize(16);
    doc.text('Weekly Learning Schedule:', 20, yPosition);
    yPosition += 10;
    
    doc.setFontSize(10);
    roadmap.weekly_schedule?.forEach((week, weekIndex) => {
      // Check if we need a new page
      if (yPosition > 270) {
        doc.addPage();
        yPosition = 20;
      }
      
      // Week header - using correct property names
      doc.setFontSize(12);
      doc.setTextColor(0, 0, 128); // Blue color for week headers
      const weekTitle = week.title || `Week ${week.week_number || weekIndex + 1}: Learning Week`;
      doc.text(weekTitle, 20, yPosition);
      yPosition += 8;
      
      // Week overview
      doc.setFontSize(9);
      doc.setTextColor(0, 0, 0); // Black color for content
      if (week.overview) {
        const overviewLines = doc.splitTextToSize(week.overview, 170);
        overviewLines.forEach(line => {
          if (yPosition > 270) {
            doc.addPage();
            yPosition = 20;
          }
          doc.text(line, 20, yPosition);
          yPosition += 5;
        });
        yPosition += 3;
      }
      
      // Days and tasks
      week.days?.forEach((day, dayIndex) => {
        // Day header
        if (yPosition > 270) {
          doc.addPage();
          yPosition = 20;
        }
        
        doc.setFontSize(10);
        doc.setTextColor(0, 100, 0); // Green color for day headers
        const dayTitle = day.day_title || `Day ${day.day_number || dayIndex + 1}: Daily Learning`;
        doc.text(dayTitle, 25, yPosition);
        yPosition += 6;
        
        // Tasks for the day
        doc.setFontSize(9);
        doc.setTextColor(0, 0, 0); // Black color for tasks
        day.tasks?.forEach((task, taskIndex) => {
          const taskText = `• ${task.title || `Task ${taskIndex + 1}`}`;
          
          // Split long task titles
          const taskLines = doc.splitTextToSize(taskText, 160);
          taskLines.forEach(line => {
            if (yPosition > 270) {
              doc.addPage();
              yPosition = 20;
            }
            doc.text(line, 35, yPosition);
            yPosition += 5;
          });
          
          // Add task description if available
          if (task.description) {
            const descLines = doc.splitTextToSize(`  ${task.description}`, 155);
            descLines.forEach(line => {
              if (yPosition > 270) {
                doc.addPage();
                yPosition = 20;
              }
              doc.text(line, 38, yPosition);
              yPosition += 4;
            });
          }
          
          // Add completion status if available
          if (task.completed !== undefined) {
            const status = task.completed ? '✓ Completed' : '○ Pending';
            if (yPosition > 270) {
              doc.addPage();
              yPosition = 20;
            }
            doc.setTextColor(task.completed ? [0, 128, 0] : [128, 0, 0]);
            doc.text(`  Status: ${status}`, 38, yPosition);
            doc.setTextColor(0, 0, 0);
            yPosition += 5;
          }
          
          yPosition += 2;
        });
        yPosition += 5;
      });
      yPosition += 8;
    });
    
    // Footer with generation info
    if (yPosition > 250) {
      doc.addPage();
      yPosition = 20;
    }
    
    doc.setFontSize(8);
    doc.setTextColor(128, 128, 128);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 20, yPosition);
    yPosition += 4;
    if (roadmap.generated_at) {
      doc.text(`Roadmap created: ${new Date(roadmap.generated_at).toLocaleDateString()}`, 20, yPosition);
    }
    
    // Save the PDF
    doc.save(`learnvibe-roadmap-${roadmap.goal?.replace(/\s+/g, '-').toLowerCase() || 'learning'}-${new Date().toISOString().split('T')[0]}.pdf`);
  };



  const getDayStatus = (day) => {
    const tasks = day.tasks || [];
    if (tasks.length === 0) return 'pending';
    const completedTasks = tasks.filter(task => task.completed).length;
    if (completedTasks === 0) return 'pending';
    if (completedTasks === tasks.length) return 'completed';
    return 'in-progress';
  };

  const analyzeTaskUniqueness = (week) => {
    const allTasks = new Set();
    const duplicates = [];
    
    week.days?.forEach(day => {
      day.tasks?.forEach(task => {
        const taskKey = task.title.toLowerCase().trim();
        if (allTasks.has(taskKey)) {
          duplicates.push(task.title);
        } else {
          allTasks.add(taskKey);
        }
      });
    });
    
    return {
      unique: allTasks.size,
      total: week.total_tasks || 0,
      duplicates: duplicates
    };
  };

  if (isLoading) {
    return (
      <div className="roadmap-container">
        <div className="roadmap-loading-card">
          <div className="loading-spinner">
            <Loader className="roadmap-spinner" size={48} />
          </div>
          <h2 className="roadmap-loading-title">Creating Your Unique Daily Learning Plan</h2>
          <p className="roadmap-loading-text">
            Building personalized day-by-day roadmap with unique tasks for {userGoal}...
          </p>
          <div className="roadmap-loading-details">
            <div className="loading-step">
              <div className="step-icon">📊</div>
              <span>Analyzing skill gaps and strengths</span>
            </div>
            <div className="loading-step">
              <div className="step-icon">🎯</div>
              <span>Designing unique daily tasks</span>
            </div>
            <div className="loading-step">
              <div className="step-icon">🔍</div>
              <span>Ensuring task uniqueness</span>
            </div>
            <div className="loading-step">
              <div className="step-icon">📚</div>
              <span>Curating learning resources</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error && !roadmap) {
    return (
      <div className="roadmap-container">
        <div className="roadmap-error-card">
          <AlertCircle size={48} className="error-icon" />
          <h2 className="roadmap-error-title">Roadmap Generation Failed</h2>
          <p className="roadmap-error-text">{error}</p>
          <div className="roadmap-error-actions">
            <button onClick={generateRoadmap} className="roadmap-btn roadmap-btn-primary">
              <RefreshCw size={16} />
              Try Again
            </button>
            <button onClick={() => navigate('/skills')} className="roadmap-btn roadmap-btn-secondary">
              <ArrowLeft size={16} />
              Back to Assessment
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!roadmap) {
    return (
      <div className="roadmap-container">
        <div className="roadmap-setup-card">
          <div className="setup-icon">
            <Sparkles size={64} />
          </div>
          <h1 className="roadmap-setup-title">Your Unique Daily Learning Journey</h1>
          <p className="roadmap-setup-text">
            Ready to transform your skills with a completely personalized daily roadmap for {userGoal}?
          </p>
          <button onClick={generateRoadmap} className="roadmap-btn roadmap-btn-primary">
            <Rocket size={20} />
            Generate My Unique Roadmap
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="roadmap-container">
      <div className="roadmap-wrapper">
        {/* Header */}
        <div className="roadmap-header">
          <div className="roadmap-header-main">
            <button onClick={() => navigate('/skills')} className="roadmap-back-btn">
              <ArrowLeft size={20} />
              Back to Assessment
            </button>
            <div className="roadmap-header-content">
              <div className="roadmap-badge">
                <Sparkles size={16} />
                Unique Daily Learning Plan
              </div>
              <h1 className="roadmap-title">
                Your Personalized Path to <span className="goal-highlight">{roadmap.goal}</span>
              </h1>
              <p className="roadmap-subtitle">
                {roadmap.total_weeks} weeks • {roadmap.total_days} days • {roadmap.total_hours} hours • {progress.total_tasks || 0} unique tasks
              </p>
            </div>
          </div>
          
          <div className="roadmap-header-actions">
            <div className="view-toggle">
              <button 
                className={`view-btn ${activeView === 'daily' ? 'active' : ''}`}
                onClick={() => setActiveView('daily')}
              >
                <CalendarIcon size={16} />
                Daily View
              </button>
              <button 
                className={`view-btn ${activeView === 'weekly' ? 'active' : ''}`}
                onClick={() => setActiveView('weekly')}
              >
                <Calendar size={16} />
                Weekly View
              </button>
            </div>

            <div className="roadmap-timeline-selector">
              <label>Timeline Speed:</label>
              <select 
                value={timelinePreference}
                onChange={(e) => regenerateRoadmap(e.target.value)}
                disabled={isRegenerating}
                className="timeline-select"
              >
                {timelineOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label} {option.description}
                  </option>
                ))}
              </select>
              {isRegenerating && <Loader size={16} className="regenerate-spinner" />}
            </div>

            <div className="action-buttons">
              <button className="roadmap-btn roadmap-btn-secondary" onClick={handleExport}>
                <Download size={18} />
                Export
              </button>
              
              <button className="roadmap-btn roadmap-btn-secondary">
                <Share2 size={18} />
                Share
              </button>
            </div>
          </div>
        </div>

        {/* Uniqueness Report */}
        {uniqueTaskCheck.duplicateCount > 0 && (
          <div className="uniqueness-alert">
            <AlertCircle size={18} />
            <span>
              Found {uniqueTaskCheck.duplicateCount} duplicate tasks. 
              Consider regenerating for optimal learning experience.
            </span>
          </div>
        )}

        {/* Progress Overview */}
        <div className="progress-overview">
          <div className="progress-header">
            <h2>Learning Progress</h2>
            <div className="progress-stats">
              <span>{progress.progress_percentage || 0}% Complete</span>
              <span>{progress.completed_tasks || 0}/{progress.total_tasks || 0} Tasks</span>
            </div>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ width: `${progress.progress_percentage || 0}%` }}
            ></div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="roadmap-stats-grid">
          <div className="stat-card">
            <div className="stat-icon calendar">
              <Calendar size={24} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{roadmap.total_weeks}</div>
              <div className="stat-label">Total Weeks</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon clock">
              <Clock size={24} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{roadmap.total_days}</div>
              <div className="stat-label">Study Days</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon target">
              <Target size={24} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{progress.total_tasks || 0}</div>
              <div className="stat-label">Total Tasks</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon award">
              <Sparkles size={24} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{uniqueTaskCheck.totalTasks || 0}</div>
              <div className="stat-label">Unique Tasks</div>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="timeline-section">
          <div className="section-header">
            <Calendar size={24} />
            <h2>Your Learning Timeline</h2>
            <div className="timeline-controls">
              <button onClick={expandAllWeeks} className="control-btn">
                Expand All
              </button>
              <button onClick={collapseAllWeeks} className="control-btn">
                Collapse All
              </button>
            </div>
          </div>

          <div className="timeline-container">
            {roadmap.weekly_schedule?.map((week, weekIndex) => {
              const uniqueness = analyzeTaskUniqueness(week);
              
              return (
                <div key={week.week_number} className="week-card">
                  <div 
                    className="week-header"
                    onClick={() => toggleWeek(week.week_number)}
                  >
                    <div className="week-main">
                      <div className="week-number">
                        Week {week.week_number}
                      </div>
                      <div className="week-info">
                        <h3 className="week-title">{week.title}</h3>
                        <p className="week-overview">{week.overview}</p>
                        {uniqueness.duplicates.length > 0 && (
                          <div className="uniqueness-warning">
                            <FileSearch size={14} />
                            {uniqueness.duplicates.length} duplicate tasks
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="week-meta">
                      <div className="meta-items">
                        <span className="meta-item">
                          <Calendar size={16} />
                          {week.days?.length || 0} days
                        </span>
                        <span className="meta-item">
                          <CheckSquare size={16} />
                          {week.total_tasks || 0} tasks
                        </span>
                        <span className="meta-item">
                          <Sparkles size={16} />
                          {uniqueness.unique} unique
                        </span>
                      </div>
                      {expandedWeeks.has(week.week_number) ? 
                        <ChevronDown size={20} /> : 
                        <ChevronRight size={20} />
                      }
                    </div>
                  </div>

                  {expandedWeeks.has(week.week_number) && (
                    <div className="week-content">
                      <div className="days-container">
                        {week.days?.map((day, dayIndex) => {
                          const dayStatus = getDayStatus(day);
                          const dayKey = `${week.week_number}-${day.day_number}`;
                          const isDayExpanded = expandedDays.has(dayKey);
                          
                          return (
                            <div key={day.day_number} className={`day-card day-${dayStatus}`}>
                              <div 
                                className="day-header"
                                onClick={() => toggleDay(week.week_number, day.day_number)}
                              >
                                <div className="day-main">
                                  <div className="day-number">
                                    Day {day.day_number}
                                  </div>
                                  <div className="day-info">
                                    <h4 className="day-title">{day.day_title}</h4>
                                    <div className="day-meta">
                                      <span className="day-date">
                                        <CalendarIcon size={14} />
                                        {formatDate(day.date)}
                                      </span>
                                      <span className="day-duration">
                                        <ClockIcon size={14} />
                                        {day.estimated_hours || roadmap.daily_study_hours}h
                                      </span>
                                    </div>
                                  </div>
                                </div>
                                <div className="day-status">
                                  <div className={`status-indicator ${dayStatus}`}>
                                    {dayStatus === 'completed' && <CheckCircle size={16} />}
                                    {dayStatus === 'in-progress' && <Loader size={16} />}
                                    {dayStatus === 'pending' && <Square size={16} />}
                                  </div>
                                  {isDayExpanded ? 
                                    <ChevronDown size={20} /> : 
                                    <ChevronRight size={20} />
                                  }
                                </div>
                              </div>

                              {isDayExpanded && (
                                <div className="day-content">
                                  <div className="tasks-container">
                                    {day.tasks?.map((task, taskIndex) => (
                                      <div key={taskIndex} className="task-card">
                                        <div className="task-header">
                                          <div className="task-main">
                                            <button
                                              className="task-checkbox"
                                              onClick={() => updateTaskStatus(weekIndex, dayIndex, taskIndex, !task.completed)}
                                            >
                                              {task.completed ? 
                                                <CheckSquare size={20} className="checked" /> : 
                                                <Square size={20} className="unchecked" />
                                              }
                                            </button>
                                            <div className="task-info">
                                              <h5 className={`task-title ${task.completed ? 'completed' : ''}`}>
                                                {task.title}
                                                {task.ai_generated && (
                                                  <span className="ai-badge">
                                                    <Sparkles size={12} />
                                                    AI
                                                  </span>
                                                )}
                                              </h5>
                                              <p className="task-description">{task.description}</p>
                                            </div>
                                          </div>
                                          <div className="task-type" style={{ color: getTaskTypeColor(task.type) }}>
                                            {getTaskTypeIcon(task.type)}
                                            <span>{task.type}</span>
                                          </div>
                                        </div>

                                        {task.resources?.length > 0 && (
                                          <div className="task-resources">
                                            <h6>📚 Learning Resources</h6>
                                            <div className="resource-links">
                                              {task.resources.map((resource, resIndex) => (
                                                <a
                                                  key={resIndex}
                                                  href={resource.url}
                                                  onClick={(e) => {
                                                    e.preventDefault();
                                                    handleResourceClick(resource);
                                                  }}
                                                  className="resource-link"
                                                >
                                                  {getResourceIcon(resource.type)}
                                                  <span className="resource-title">{resource.title}</span>
                                                  <span className="resource-platform">{resource.platform}</span>
                                                  <ExternalLink size={12} />
                                                </a>
                                              ))}
                                            </div>
                                          </div>
                                        )}
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="roadmap-footer">
          <div className="footer-actions">
            <button 
              onClick={() => regenerateRoadmap(timelinePreference)} 
              className="roadmap-btn roadmap-btn-primary"
              disabled={isRegenerating}
            >
              <RefreshCw size={18} />
              {isRegenerating ? 'Regenerating...' : 'Regenerate for Better Uniqueness'}
            </button>
            
            <button onClick={() => navigate('/skills')} className="roadmap-btn roadmap-btn-outline">
              <ArrowLeft size={18} />
              Back to Assessment
            </button>
          </div>
          
          <div className="footer-note">
            <p>
              ✨ Each day features unique tasks tailored to your learning journey. 
              Start with Day 1 and progress through your personalized roadmap!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Roadmap;