// import React, { useState, useEffect } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';
// import { 
//   ArrowLeft, Calendar, Clock, Target, CheckCircle, BookOpen, 
//   Play, Star, TrendingUp, Award, Zap, Loader, AlertCircle,
//   Download, Share2, ChevronDown, ChevronRight, ExternalLink,
//   BarChart3, Cpu, Database, Code, Calculator, LineChart, RefreshCw,
//   Users, FileText, Video, Globe, Map, Rocket, GraduationCap,
//   Lightbulb, Brain, Settings, Eye, EyeOff, CheckSquare, Square,
//   Calendar as CalendarIcon, Clock as ClockIcon, FolderOpen,
//   Youtube, FileCode, Wrench, Users as UsersIcon,
//   Sparkles, FileSearch, Crown
// } from 'lucide-react';
// import { toast } from 'react-toastify';
// import '../assets/roadmap.css';
// import jsPDF from 'jspdf';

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
//   const [expandedWeeks, setExpandedWeeks] = useState(new Set([1]));
//   const [expandedDays, setExpandedDays] = useState(new Set());
//   const [timelinePreference, setTimelinePreference] = useState('standard');
//   const [activeView, setActiveView] = useState('daily');
//   const [progress, setProgress] = useState({});
//   const [uniqueTaskCheck, setUniqueTaskCheck] = useState({});

//   const [generationMode, setGenerationMode] = useState('balanced'); // 'fast', 'balanced', 'detailed'
//   const [generationTime, setGenerationTime] = useState(0);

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

//   useEffect(() => {
//     if (roadmap) {
//       calculateProgress();
//       checkTaskUniqueness();
//     }
//   }, [roadmap]);

//   const checkTaskUniqueness = () => {
//     if (!roadmap?.weekly_schedule) return;

//     const taskTitles = new Set();
//     const duplicates = new Set();
//     const uniquenessReport = {};

//     roadmap.weekly_schedule.forEach((week, weekIndex) => {
//       uniquenessReport[week.week_number] = { total: 0, unique: 0, duplicates: [] };
      
//       week.days?.forEach((day, dayIndex) => {
//         day.tasks?.forEach((task, taskIndex) => {
//           const taskKey = task.title.toLowerCase().trim();
//           uniquenessReport[week.week_number].total++;
          
//           if (taskTitles.has(taskKey)) {
//             duplicates.add(taskKey);
//             uniquenessReport[week.week_number].duplicates.push({
//               day: day.day_number,
//               task: task.title
//             });
//           } else {
//             taskTitles.add(taskKey);
//             uniquenessReport[week.week_number].unique++;
//           }
//         });
//       });
//     });

//     setUniqueTaskCheck({
//       totalTasks: Array.from(taskTitles).length,
//       duplicateCount: duplicates.size,
//       report: uniquenessReport,
//       uniquenessPercentage: roadmap.uniqueness_metrics?.uniqueness_percentage || 
//                            ((Array.from(taskTitles).length / (roadmap.uniqueness_metrics?.total_tasks || 1)) * 100)
//     });

//     if (duplicates.size > 0) {
//       console.warn(`Found ${duplicates.size} duplicate tasks across roadmap`);
//     }
//   };

//   const generateRoadmap = async (timeline = 'standard') => {
//     setIsLoading(true);
//     setError('');
//     const startTime = Date.now();

//     try {
//       const assessmentScore = assessmentResults?.overall_score || assessmentResults?.score || 0;
      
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

//       // Choose endpoint based on generation mode
//       const endpoint = generationMode === 'fast' 
//         ? `${API_BASE_URL}/api/generate-fast-roadmap`
//         : `${API_BASE_URL}/api/generate-roadmap`;

//       console.log(`Generating roadmap via ${generationMode} mode...`);

//       const response = await fetch(endpoint, {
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
//       const endTime = Date.now();
//       setGenerationTime(endTime - startTime);
      
//       console.log(`Roadmap generated in ${endTime - startTime}ms`);
      
//       setRoadmap(roadmapData);
//       setTimelinePreference(timeline);
//       setExpandedWeeks(new Set([1]));
      
//       const uniquenessPercent = roadmapData.uniqueness_metrics?.uniqueness_percentage || 0;
      
//       if (uniquenessPercent >= 90) {
//         toast.success(`🎉 Excellent! Generated in ${(endTime - startTime)/1000}s with ${uniquenessPercent.toFixed(1)}% unique tasks`);
//       } else {
//         toast.success(`✅ Roadmap generated in ${(endTime - startTime)/1000}s`);
//       }
//     } catch (error) {
//       console.error('Roadmap generation error:', error);
//       setError(error.message);
//       toast.error(`❌ Failed to generate roadmap: ${error.message}`);
//     } finally {
//       setIsLoading(false);
//     }
//   };



//   //generator mode selector
//   const GenerationModeSelector = () => (
//     <div className="generation-mode-selector">
//       <label>Generation Speed:</label>
//       <div className="mode-buttons">
//         <button 
//           className={`mode-btn ${generationMode === 'fast' ? 'active' : ''}`}
//           onClick={() => setGenerationMode('fast')}
//         >
//           <Zap size={16} />
//           Fast (30s)
//         </button>
//         <button 
//           className={`mode-btn ${generationMode === 'balanced' ? 'active' : ''}`}
//           onClick={() => setGenerationMode('balanced')}
//         >
//           <Sparkles size={16} />
//           Balanced (1m)
//         </button>
//       </div>
//     </div>
//   );

//   const regenerateRoadmap = async (newTimeline) => {
//     setIsRegenerating(true);
//     try {
//       const response = await fetch(
//         `${API_BASE_URL}/api/regenerate-roadmap/${sessionId}`, 
//         {
//           method: 'POST',
//           headers: { 
//             'Content-Type': 'application/json'
//           },
//           body: JSON.stringify({
//             timeline_preference: newTimeline
//           })
//         }
//       );

//       if (!response.ok) {
//         throw new Error('Failed to regenerate roadmap');
//       }

//       const newRoadmap = await response.json();
//       setRoadmap(newRoadmap);
//       setTimelinePreference(newTimeline);
      
//       const uniquenessPercent = newRoadmap.uniqueness_metrics?.uniqueness_percentage || 0;
//       const uniqueTasks = newRoadmap.uniqueness_metrics?.unique_tasks || 0;
      
//       if (uniquenessPercent >= 95) {
//         toast.success(`🔄 Roadmap updated with ${uniqueTasks} completely unique tasks!`);
//       } else {
//         toast.info(`🔄 Roadmap regenerated with ${uniqueTasks} unique tasks`);
//       }
//     } catch (error) {
//       console.error('Regeneration error:', error);
//       toast.error('❌ Failed to regenerate roadmap');
//     } finally {
//       setIsRegenerating(false);
//     }
//   };

//   const calculateProgress = async () => {
//     if (!roadmap) return;
    
//     try {
//       const response = await fetch(`${API_BASE_URL}/api/roadmap/progress/${sessionId}`);
//       if (response.ok) {
//         const progressData = await response.json();
//         setProgress(progressData);
//       }
//     } catch (error) {
//       console.error('Progress calculation error:', error);
//     }
//   };

//   const updateTaskStatus = async (weekIndex, dayIndex, taskIndex, completed) => {
//     if (!roadmap) return;
    
//     try {
//       const response = await fetch(`${API_BASE_URL}/api/roadmap/update-task/${sessionId}`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           week_index: weekIndex,
//           day_index: dayIndex,
//           task_index: taskIndex,
//           completed: completed
//         })
//       });

//       if (response.ok) {
//         const updatedRoadmap = { ...roadmap };
//         updatedRoadmap.weekly_schedule[weekIndex].days[dayIndex].tasks[taskIndex].completed = completed;
//         setRoadmap(updatedRoadmap);
//         calculateProgress();
        
//         toast.success(completed ? '✅ Task marked as completed!' : '📝 Task marked as pending');
//       }
//     } catch (error) {
//       console.error('Task update error:', error);
//       toast.error('❌ Failed to update task status');
//     }
//   };

//   const handleResourceClick = (resource) => {
//     if (resource.url && !resource.url.includes('example.com')) {
//       window.open(resource.url, '_blank', 'noopener,noreferrer');
//     } else {
//       toast.info('🔗 Resource link not available for this topic');
//     }
//   };

//   const expandAllWeeks = () => {
//     if (roadmap?.weekly_schedule) {
//       const allWeekNumbers = roadmap.weekly_schedule.map(week => week.week_number);
//       setExpandedWeeks(new Set(allWeekNumbers));
//     }
//   };

//   const collapseAllWeeks = () => {
//     setExpandedWeeks(new Set());
//   };

//   const toggleWeek = (weekNumber) => {
//     setExpandedWeeks(prev => {
//       const newSet = new Set(prev);
//       if (newSet.has(weekNumber)) {
//         newSet.delete(weekNumber);
//       } else {
//         newSet.add(weekNumber);
//       }
//       return newSet;
//     });
//   };

//   const toggleDay = (weekNumber, dayNumber) => {
//     const key = `${weekNumber}-${dayNumber}`;
//     setExpandedDays(prev => {
//       const newSet = new Set(prev);
//       if (newSet.has(key)) {
//         newSet.delete(key);
//       } else {
//         newSet.add(key);
//       }
//       return newSet;
//     });
//   };

//   const getResourceIcon = (type) => {
//     switch (type) {
//       case 'youtube': return <Youtube size={14} />;
//       case 'article': return <FileText size={14} />;
//       case 'documentation': return <FileCode size={14} />;
//       case 'practice': return <Wrench size={14} />;
//       case 'project': return <FolderOpen size={14} />;
//       case 'community': return <UsersIcon size={14} />;
//       default: return <Globe size={14} />;
//     }
//   };

//   const getTaskTypeIcon = (type) => {
//     switch (type) {
//       case 'project': return <FolderOpen size={16} />;
//       case 'practice': return <Wrench size={16} />;
//       case 'review': return <BookOpen size={16} />;
//       default: return <BookOpen size={16} />;
//     }
//   };

//   const getTaskTypeColor = (type) => {
//     switch (type) {
//       case 'project': return '#8b5cf6';
//       case 'practice': return '#06b6d4';
//       case 'review': return '#10b981';
//       default: return '#3b82f6';
//     }
//   };

//   const formatDate = (dateString) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString('en-US', { 
//       weekday: 'short', 
//       month: 'short', 
//       day: 'numeric' 
//     });
//   };

//   const handleExport = () => {
//     if (!roadmap) {
//       alert('No roadmap data available to export');
//       return;
//     }

//     const doc = new jsPDF();
//     let yPosition = 20;
    
//     // Title
//     doc.setFontSize(20);
//     doc.text('LearnVibe Learning Roadmap', 20, yPosition);
//     yPosition += 15;
    
//     // Goal Information
//     doc.setFontSize(12);
//     doc.text(`Goal: ${roadmap.goal || 'Data Scientist'}`, 20, yPosition);
//     yPosition += 8;
//     doc.text(`Current Level: ${roadmap.current_level || 'Beginner Level'}`, 20, yPosition);
//     yPosition += 8;
//     doc.text(`Target Level: ${roadmap.target_level || 'Advanced Level'}`, 20, yPosition);
//     yPosition += 8;
//     doc.text(`Timeline: ${roadmap.total_weeks || 0} weeks, ${roadmap.total_days || 0} days`, 20, yPosition);
//     yPosition += 8;
//     doc.text(`Unique Tasks: ${roadmap.uniqueness_metrics?.unique_tasks || 0} of ${roadmap.uniqueness_metrics?.total_tasks || 0}`, 20, yPosition);
//     yPosition += 15;
    
//     // Progress Information (if available)
//     if (roadmap.progress_percentage !== undefined) {
//       doc.text(`Progress: ${roadmap.progress_percentage || 0}% completed`, 20, yPosition);
//       yPosition += 15;
//     }
    
//     // Weekly Schedule
//     doc.setFontSize(16);
//     doc.text('Weekly Learning Schedule:', 20, yPosition);
//     yPosition += 10;
    
//     doc.setFontSize(10);
//     roadmap.weekly_schedule?.forEach((week, weekIndex) => {
//       // Check if we need a new page
//       if (yPosition > 270) {
//         doc.addPage();
//         yPosition = 20;
//       }
      
//       // Week header
//       doc.setFontSize(12);
//       doc.setTextColor(0, 0, 128);
//       const weekTitle = week.title || `Week ${week.week_number || weekIndex + 1}: Learning Week`;
//       doc.text(weekTitle, 20, yPosition);
//       yPosition += 8;
      
//       // Week overview
//       doc.setFontSize(9);
//       doc.setTextColor(0, 0, 0);
//       if (week.overview) {
//         const overviewLines = doc.splitTextToSize(week.overview, 170);
//         overviewLines.forEach(line => {
//           if (yPosition > 270) {
//             doc.addPage();
//             yPosition = 20;
//           }
//           doc.text(line, 20, yPosition);
//           yPosition += 5;
//         });
//         yPosition += 3;
//       }
      
//       // Days and tasks
//       week.days?.forEach((day, dayIndex) => {
//         // Day header
//         if (yPosition > 270) {
//           doc.addPage();
//           yPosition = 20;
//         }
        
//         doc.setFontSize(10);
//         doc.setTextColor(0, 100, 0);
//         const dayTitle = day.day_title || `Day ${day.day_number || dayIndex + 1}: Daily Learning`;
//         doc.text(dayTitle, 25, yPosition);
//         yPosition += 6;
        
//         // Tasks for the day
//         doc.setFontSize(9);
//         doc.setTextColor(0, 0, 0);
//         day.tasks?.forEach((task, taskIndex) => {
//           const taskText = `• ${task.title || `Task ${taskIndex + 1}`}`;
          
//           // Split long task titles
//           const taskLines = doc.splitTextToSize(taskText, 160);
//           taskLines.forEach(line => {
//             if (yPosition > 270) {
//               doc.addPage();
//               yPosition = 20;
//             }
//             doc.text(line, 35, yPosition);
//             yPosition += 5;
//           });
          
//           // Add task description if available
//           if (task.description) {
//             const descLines = doc.splitTextToSize(`  ${task.description}`, 155);
//             descLines.forEach(line => {
//               if (yPosition > 270) {
//                 doc.addPage();
//                 yPosition = 20;
//               }
//               doc.text(line, 38, yPosition);
//               yPosition += 4;
//             });
//           }
          
//           // Add completion status if available
//           if (task.completed !== undefined) {
//             const status = task.completed ? '✓ Completed' : '○ Pending';
//             if (yPosition > 270) {
//               doc.addPage();
//               yPosition = 20;
//             }
//             doc.setTextColor(task.completed ? [0, 128, 0] : [128, 0, 0]);
//             doc.text(`  Status: ${status}`, 38, yPosition);
//             doc.setTextColor(0, 0, 0);
//             yPosition += 5;
//           }
          
//           yPosition += 2;
//         });
//         yPosition += 5;
//       });
//       yPosition += 8;
//     });
    
//     // Footer with generation info
//     if (yPosition > 250) {
//       doc.addPage();
//       yPosition = 20;
//     }
    
//     doc.setFontSize(8);
//     doc.setTextColor(128, 128, 128);
//     doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 20, yPosition);
//     yPosition += 4;
//     if (roadmap.generated_at) {
//       doc.text(`Roadmap created: ${new Date(roadmap.generated_at).toLocaleDateString()}`, 20, yPosition);
//     }
    
//     // Save the PDF
//     doc.save(`learnvibe-roadmap-${roadmap.goal?.replace(/\s+/g, '-').toLowerCase() || 'learning'}-${new Date().toISOString().split('T')[0]}.pdf`);
//   };

//   const getDayStatus = (day) => {
//     const tasks = day.tasks || [];
//     if (tasks.length === 0) return 'pending';
//     const completedTasks = tasks.filter(task => task.completed).length;
//     if (completedTasks === 0) return 'pending';
//     if (completedTasks === tasks.length) return 'completed';
//     return 'in-progress';
//   };

//   const analyzeTaskUniqueness = (week) => {
//     const allTasks = new Set();
//     const duplicates = [];
    
//     week.days?.forEach(day => {
//       day.tasks?.forEach(task => {
//         const taskKey = task.title.toLowerCase().trim();
//         if (allTasks.has(taskKey)) {
//           duplicates.push(task.title);
//         } else {
//           allTasks.add(taskKey);
//         }
//       });
//     });
    
//     return {
//       unique: allTasks.size,
//       total: week.total_tasks || 0,
//       duplicates: duplicates
//     };
//   };

//   const getUniquenessBadge = (percentage) => {
//     if (percentage >= 95) return { text: 'Excellent Uniqueness', color: '#10b981', icon: Crown };
//     if (percentage >= 85) return { text: 'Good Uniqueness', color: '#3b82f6', icon: Star };
//     if (percentage >= 70) return { text: 'Fair Uniqueness', color: '#f59e0b', icon: AlertCircle };
//     return { text: 'Needs Improvement', color: '#ef4444', icon: FileSearch };
//   };

//   if (isLoading) {
//     return (
//       <div className="roadmap-container">
//         <div className="roadmap-loading-card">
//           <div className="loading-spinner">
//             <Loader className="roadmap-spinner" size={48} />
//           </div>
//           <h2 className="roadmap-loading-title">Creating Your Unique Daily Learning Plan</h2>
//           <p className="roadmap-loading-text">
//             Building personalized day-by-day roadmap with unique tasks for {userGoal}...
//           </p>
//           <div className="roadmap-loading-details">
//             <div className="loading-step">
//               <div className="step-icon">📊</div>
//               <span>Analyzing skill gaps and strengths</span>
//             </div>
//             <div className="loading-step">
//               <div className="step-icon">🎯</div>
//               <span>Designing unique daily tasks</span>
//             </div>
//             <div className="loading-step">
//               <div className="step-icon">🔍</div>
//               <span>Ensuring task uniqueness</span>
//             </div>
//             <div className="loading-step">
//               <div className="step-icon">📚</div>
//               <span>Curating learning resources</span>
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
//             <Sparkles size={64} />
//           </div>
//           <h1 className="roadmap-setup-title">Your Unique Daily Learning Journey</h1>
//           <p className="roadmap-setup-text">
//             Ready to transform your skills with a completely personalized daily roadmap for {userGoal}?
//           </p>
//           <button onClick={generateRoadmap} className="roadmap-btn roadmap-btn-primary">
//             <Rocket size={20} />
//             Generate My Unique Roadmap
//           </button>
//         </div>
//       </div>
//     );
//   }

//   const uniquenessBadge = getUniquenessBadge(uniqueTaskCheck.uniquenessPercentage);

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
//                 <Sparkles size={16} />
//                 Unique Daily Learning Plan
//               </div>
//               <h1 className="roadmap-title">
//                 Your Personalized Path to <span className="goal-highlight">{roadmap.goal}</span>
//               </h1>
//               <p className="roadmap-subtitle">
//                 {roadmap.total_weeks} weeks • {roadmap.total_days} days • {roadmap.total_hours} hours • {roadmap.uniqueness_metrics?.unique_tasks || 0} unique tasks
//               </p>
//             </div>
//           </div>
          
//           <div className="roadmap-header-actions">
//             <div className="view-toggle">
//               <button 
//                 className={`view-btn ${activeView === 'daily' ? 'active' : ''}`}
//                 onClick={() => setActiveView('daily')}
//               >
//                 <CalendarIcon size={16} />
//                 Daily View
//               </button>
//               <button 
//                 className={`view-btn ${activeView === 'weekly' ? 'active' : ''}`}
//                 onClick={() => setActiveView('weekly')}
//               >
//                 <Calendar size={16} />
//                 Weekly View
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
//               <button className="roadmap-btn roadmap-btn-secondary" onClick={handleExport}>
//                 <Download size={18} />
//                 Export
//               </button>
              
//               <button className="roadmap-btn roadmap-btn-secondary">
//                 <Share2 size={18} />
//                 Share
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Uniqueness Overview */}
//         <div className="uniqueness-overview" style={{ borderColor: uniquenessBadge.color }}>
//           <div className="uniqueness-header">
//             <uniquenessBadge.icon size={20} style={{ color: uniquenessBadge.color }} />
//             <span className="uniqueness-title">{uniquenessBadge.text}</span>
//             <span className="uniqueness-percentage">
//               {uniqueTaskCheck.uniquenessPercentage?.toFixed(1) || '100'}% Unique
//             </span>
//           </div>
//           <div className="uniqueness-details">
//             <span>{roadmap.uniqueness_metrics?.unique_tasks || 0} unique tasks</span>
//             <span>•</span>
//             <span>{roadmap.uniqueness_metrics?.duplicate_count || 0} duplicates</span>
//             <span>•</span>
//             <span>{roadmap.uniqueness_metrics?.total_tasks || 0} total tasks</span>
//           </div>
//           {uniqueTaskCheck.duplicateCount > 0 && (
//             <div className="uniqueness-alert">
//               <AlertCircle size={16} />
//               <span>
//                 Found {uniqueTaskCheck.duplicateCount} duplicate tasks. 
//                 Consider regenerating for optimal learning experience.
//               </span>
//             </div>
//           )}
//         </div>

//         {/* Progress Overview */}
//         <div className="progress-overview">
//           <div className="progress-header">
//             <h2>Learning Progress</h2>
//             <div className="progress-stats">
//               <span>{progress.progress_percentage || 0}% Complete</span>
//               <span>{progress.completed_tasks || 0}/{progress.total_tasks || 0} Tasks</span>
//             </div>
//           </div>
//           <div className="progress-bar">
//             <div 
//               className="progress-fill"
//               style={{ width: `${progress.progress_percentage || 0}%` }}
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
//               <div className="stat-value">{roadmap.total_weeks}</div>
//               <div className="stat-label">Total Weeks</div>
//             </div>
//           </div>
          
//           <div className="stat-card">
//             <div className="stat-icon clock">
//               <Clock size={24} />
//             </div>
//             <div className="stat-content">
//               <div className="stat-value">{roadmap.total_days}</div>
//               <div className="stat-label">Study Days</div>
//             </div>
//           </div>
          
//           <div className="stat-card">
//             <div className="stat-icon target">
//               <Target size={24} />
//             </div>
//             <div className="stat-content">
//               <div className="stat-value">{roadmap.uniqueness_metrics?.total_tasks || 0}</div>
//               <div className="stat-label">Total Tasks</div>
//             </div>
//           </div>
          
//           <div className="stat-card">
//             <div className="stat-icon award">
//               <Crown size={24} />
//             </div>
//             <div className="stat-content">
//               <div className="stat-value">{roadmap.uniqueness_metrics?.unique_tasks || 0}</div>
//               <div className="stat-label">Unique Tasks</div>
//             </div>
//           </div>
//         </div>

//         {/* Timeline */}
//         <div className="timeline-section">
//           <div className="section-header">
//             <Calendar size={24} />
//             <h2>Your Learning Timeline</h2>
//             <div className="timeline-controls">
//               <button onClick={expandAllWeeks} className="control-btn">
//                 Expand All
//               </button>
//               <button onClick={collapseAllWeeks} className="control-btn">
//                 Collapse All
//               </button>
//             </div>
//           </div>

//           <div className="timeline-container">
//             {roadmap.weekly_schedule?.map((week, weekIndex) => {
//               const uniqueness = analyzeTaskUniqueness(week);
//               const weekUniquenessPercent = (uniqueness.unique / uniqueness.total) * 100;
//               const weekBadge = getUniquenessBadge(weekUniquenessPercent);
              
//               return (
//                 <div key={week.week_number} className="week-card">
//                   <div 
//                     className="week-header"
//                     onClick={() => toggleWeek(week.week_number)}
//                   >
//                     <div className="week-main">
//                       <div className="week-number">
//                         Week {week.week_number}
//                       </div>
//                       <div className="week-info">
//                         <h3 className="week-title">{week.title}</h3>
//                         <p className="week-overview">{week.overview}</p>
//                         <div className="week-uniqueness" style={{ color: weekBadge.color }}>
//                           <weekBadge.icon size={14} />
//                           <span>{weekUniquenessPercent.toFixed(0)}% unique tasks</span>
//                           {uniqueness.duplicates.length > 0 && (
//                             <span className="duplicate-count">
//                               ({uniqueness.duplicates.length} duplicates)
//                             </span>
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                     <div className="week-meta">
//                       <div className="meta-items">
//                         <span className="meta-item">
//                           <Calendar size={16} />
//                           {week.days?.length || 0} days
//                         </span>
//                         <span className="meta-item">
//                           <CheckSquare size={16} />
//                           {week.total_tasks || 0} tasks
//                         </span>
//                         <span className="meta-item">
//                           <Crown size={16} />
//                           {uniqueness.unique} unique
//                         </span>
//                       </div>
//                       {expandedWeeks.has(week.week_number) ? 
//                         <ChevronDown size={20} /> : 
//                         <ChevronRight size={20} />
//                       }
//                     </div>
//                   </div>

//                   {expandedWeeks.has(week.week_number) && (
//                     <div className="week-content">
//                       <div className="days-container">
//                         {week.days?.map((day, dayIndex) => {
//                           const dayStatus = getDayStatus(day);
//                           const dayKey = `${week.week_number}-${day.day_number}`;
//                           const isDayExpanded = expandedDays.has(dayKey);
                          
//                           return (
//                             <div key={day.day_number} className={`day-card day-${dayStatus}`}>
//                               <div 
//                                 className="day-header"
//                                 onClick={() => toggleDay(week.week_number, day.day_number)}
//                               >
//                                 <div className="day-main">
//                                   <div className="day-number">
//                                     Day {day.day_number}
//                                   </div>
//                                   <div className="day-info">
//                                     <h4 className="day-title">{day.day_title}</h4>
//                                     <div className="day-meta">
//                                       <span className="day-date">
//                                         <CalendarIcon size={14} />
//                                         {formatDate(day.date)}
//                                       </span>
//                                       <span className="day-duration">
//                                         <ClockIcon size={14} />
//                                         {day.estimated_hours || roadmap.daily_study_hours}h
//                                       </span>
//                                     </div>
//                                   </div>
//                                 </div>
//                                 <div className="day-status">
//                                   <div className={`status-indicator ${dayStatus}`}>
//                                     {dayStatus === 'completed' && <CheckCircle size={16} />}
//                                     {dayStatus === 'in-progress' && <Loader size={16} />}
//                                     {dayStatus === 'pending' && <Square size={16} />}
//                                   </div>
//                                   {isDayExpanded ? 
//                                     <ChevronDown size={20} /> : 
//                                     <ChevronRight size={20} />
//                                   }
//                                 </div>
//                               </div>

//                               {isDayExpanded && (
//                                 <div className="day-content">
//                                   <div className="tasks-container">
//                                     {day.tasks?.map((task, taskIndex) => (
//                                       <div key={taskIndex} className="task-card">
//                                         <div className="task-header">
//                                           <div className="task-main">
//                                             <button
//                                               className="task-checkbox"
//                                               onClick={() => updateTaskStatus(weekIndex, dayIndex, taskIndex, !task.completed)}
//                                             >
//                                               {task.completed ? 
//                                                 <CheckSquare size={20} className="checked" /> : 
//                                                 <Square size={20} className="unchecked" />
//                                               }
//                                             </button>
//                                             <div className="task-info">
//                                               <h5 className={`task-title ${task.completed ? 'completed' : ''}`}>
//                                                 {task.title}
//                                                 {task.ai_generated && (
//                                                   <span className="ai-badge">
//                                                     <Sparkles size={12} />
//                                                     AI
//                                                   </span>
//                                                 )}
//                                               </h5>
//                                               <p className="task-description">{task.description}</p>
//                                             </div>
//                                           </div>
//                                           <div className="task-type" style={{ color: getTaskTypeColor(task.type) }}>
//                                             {getTaskTypeIcon(task.type)}
//                                             <span>{task.type}</span>
//                                           </div>
//                                         </div>

//                                         {task.resources?.length > 0 && (
//                                           <div className="task-resources">
//                                             <h6>📚 Learning Resources</h6>
//                                             <div className="resource-links">
//                                               {task.resources.map((resource, resIndex) => (
//                                                 <a
//                                                   key={resIndex}
//                                                   href={resource.url}
//                                                   onClick={(e) => {
//                                                     e.preventDefault();
//                                                     handleResourceClick(resource);
//                                                   }}
//                                                   className="resource-link"
//                                                 >
//                                                   {getResourceIcon(resource.type)}
//                                                   <span className="resource-title">{resource.title}</span>
//                                                   <span className="resource-platform">{resource.platform}</span>
//                                                   <ExternalLink size={12} />
//                                                 </a>
//                                               ))}
//                                             </div>
//                                           </div>
//                                         )}
//                                       </div>
//                                     ))}
//                                   </div>
//                                 </div>
//                               )}
//                             </div>
//                           );
//                         })}
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         {/* Footer */}
//         <div className="roadmap-footer">
//           <div className="footer-actions">
//             <button 
//               onClick={() => regenerateRoadmap(timelinePreference)} 
//               className="roadmap-btn roadmap-btn-primary"
//               disabled={isRegenerating}
//             >
//               <RefreshCw size={18} />
//               {isRegenerating ? 'Regenerating...' : 'Regenerate for Better Uniqueness'}
//             </button>
            
//             <button onClick={() => navigate('/skills')} className="roadmap-btn roadmap-btn-outline">
//               <ArrowLeft size={18} />
//               Back to Assessment
//             </button>
//           </div>
          
//           <div className="footer-note">
//             <p>
//               ✨ Each day features unique tasks tailored to your learning journey. 
//               Start with Day 1 and progress through your personalized roadmap!
//             </p>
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
  Sparkles, FileSearch, Crown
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
  const [generationMode, setGenerationMode] = useState('balanced'); // 'fast', 'balanced', 'detailed'
  const [generationTime, setGenerationTime] = useState(0);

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
      report: uniquenessReport,
      uniquenessPercentage: roadmap.uniqueness_metrics?.uniqueness_percentage || 
                           ((Array.from(taskTitles).length / (roadmap.uniqueness_metrics?.total_tasks || 1)) * 100)
    });

    if (duplicates.size > 0) {
      console.warn(`Found ${duplicates.size} duplicate tasks across roadmap`);
    }
  };

  const generateRoadmap = async (timeline = 'standard') => {
    setIsLoading(true);
    setError('');
    const startTime = Date.now();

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

      // Choose endpoint based on generation mode
      const endpoint = generationMode === 'fast' 
        ? `${API_BASE_URL}/api/generate-fast-roadmap`
        : `${API_BASE_URL}/api/generate-roadmap`;

      console.log(`Generating roadmap via ${generationMode} mode...`);

      const response = await fetch(endpoint, {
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
      const endTime = Date.now();
      setGenerationTime(endTime - startTime);
      
      console.log(`Roadmap generated in ${endTime - startTime}ms`);
      
      setRoadmap(roadmapData);
      setTimelinePreference(timeline);
      setExpandedWeeks(new Set([1]));
      
      const uniquenessPercent = roadmapData.uniqueness_metrics?.uniqueness_percentage || 0;
      
      if (uniquenessPercent >= 90) {
        toast.success(`🎉 Excellent! Generated in ${(endTime - startTime)/1000}s with ${uniquenessPercent.toFixed(1)}% unique tasks`);
      } else {
        toast.success(`✅ Roadmap generated in ${(endTime - startTime)/1000}s`);
      }
    } catch (error) {
      console.error('Roadmap generation error:', error);
      setError(error.message);
      toast.error(`❌ Failed to generate roadmap: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  // Generation Mode Selector Component
  const GenerationModeSelector = () => (
    <div className="generation-mode-selector">
      <label>Generation Speed:</label>
      <div className="mode-buttons">
        <button 
          className={`mode-btn ${generationMode === 'fast' ? 'active' : ''}`}
          onClick={() => setGenerationMode('fast')}
        >
          <Zap size={16} />
          Fast (30s)
        </button>
        <button 
          className={`mode-btn ${generationMode === 'balanced' ? 'active' : ''}`}
          onClick={() => setGenerationMode('balanced')}
        >
          <Sparkles size={16} />
          Balanced (1m)
        </button>
      </div>
    </div>
  );

  const regenerateRoadmap = async (newTimeline) => {
    setIsRegenerating(true);
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/regenerate-roadmap/${sessionId}`, 
        {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            timeline_preference: newTimeline
          })
        }
      );

      if (!response.ok) {
        throw new Error('Failed to regenerate roadmap');
      }

      const newRoadmap = await response.json();
      setRoadmap(newRoadmap);
      setTimelinePreference(newTimeline);
      
      const uniquenessPercent = newRoadmap.uniqueness_metrics?.uniqueness_percentage || 0;
      const uniqueTasks = newRoadmap.uniqueness_metrics?.unique_tasks || 0;
      
      if (uniquenessPercent >= 95) {
        toast.success(`🔄 Roadmap updated with ${uniqueTasks} completely unique tasks!`);
      } else {
        toast.info(`🔄 Roadmap regenerated with ${uniqueTasks} unique tasks`);
      }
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
    yPosition += 8;
    doc.text(`Unique Tasks: ${roadmap.uniqueness_metrics?.unique_tasks || 0} of ${roadmap.uniqueness_metrics?.total_tasks || 0}`, 20, yPosition);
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
      
      // Week header
      doc.setFontSize(12);
      doc.setTextColor(0, 0, 128);
      const weekTitle = week.title || `Week ${week.week_number || weekIndex + 1}: Learning Week`;
      doc.text(weekTitle, 20, yPosition);
      yPosition += 8;
      
      // Week overview
      doc.setFontSize(9);
      doc.setTextColor(0, 0, 0);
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
        doc.setTextColor(0, 100, 0);
        const dayTitle = day.day_title || `Day ${day.day_number || dayIndex + 1}: Daily Learning`;
        doc.text(dayTitle, 25, yPosition);
        yPosition += 6;
        
        // Tasks for the day
        doc.setFontSize(9);
        doc.setTextColor(0, 0, 0);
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

  const getUniquenessBadge = (percentage) => {
    if (percentage >= 95) return { text: 'Excellent Uniqueness', color: '#10b981', icon: Crown };
    if (percentage >= 85) return { text: 'Good Uniqueness', color: '#3b82f6', icon: Star };
    if (percentage >= 70) return { text: 'Fair Uniqueness', color: '#f59e0b', icon: AlertCircle };
    return { text: 'Needs Improvement', color: '#ef4444', icon: FileSearch };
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
          
          {/* Generation Progress */}
          <div className="generation-progress">
            <div className="progress-info">
              <Loader className="spinner" size={20} />
              <span>
                {generationMode === 'fast' ? 'Fast generating...' : 'Generating personalized roadmap...'}
              </span>
              <span className="time-estimate">
                {generationMode === 'fast' ? '~30 seconds' : '~1 minute'}
              </span>
            </div>
          </div>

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
          
          {/* Generation Mode Selector */}
          <GenerationModeSelector />
          
          <button onClick={generateRoadmap} className="roadmap-btn roadmap-btn-primary">
            <Rocket size={20} />
            Generate My Unique Roadmap
          </button>
        </div>
      </div>
    );
  }

  const uniquenessBadge = getUniquenessBadge(uniqueTaskCheck.uniquenessPercentage);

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
                {roadmap.total_weeks} weeks • {roadmap.total_days} days • {roadmap.total_hours} hours • {roadmap.uniqueness_metrics?.unique_tasks || 0} unique tasks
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

        {/* Generation Time Display */}
        {roadmap && (
          <div className="generation-time">
            <Clock size={14} />
            <span>Generated in {(generationTime / 1000).toFixed(1)}s</span>
            <span className="mode-badge">{generationMode} mode</span>
          </div>
        )}

        {/* Uniqueness Overview */}
        <div className="uniqueness-overview" style={{ borderColor: uniquenessBadge.color }}>
          <div className="uniqueness-header">
            <uniquenessBadge.icon size={20} style={{ color: uniquenessBadge.color }} />
            <span className="uniqueness-title">{uniquenessBadge.text}</span>
            <span className="uniqueness-percentage">
              {uniqueTaskCheck.uniquenessPercentage?.toFixed(1) || '100'}% Unique
            </span>
          </div>
          <div className="uniqueness-details">
            <span>{roadmap.uniqueness_metrics?.unique_tasks || 0} unique tasks</span>
            <span>•</span>
            <span>{roadmap.uniqueness_metrics?.duplicate_count || 0} duplicates</span>
            <span>•</span>
            <span>{roadmap.uniqueness_metrics?.total_tasks || 0} total tasks</span>
          </div>
          {uniqueTaskCheck.duplicateCount > 0 && (
            <div className="uniqueness-alert">
              <AlertCircle size={16} />
              <span>
                Found {uniqueTaskCheck.duplicateCount} duplicate tasks. 
                Consider regenerating for optimal learning experience.
              </span>
            </div>
          )}
        </div>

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
              <div className="stat-value">{roadmap.uniqueness_metrics?.total_tasks || 0}</div>
              <div className="stat-label">Total Tasks</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon award">
              <Crown size={24} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{roadmap.uniqueness_metrics?.unique_tasks || 0}</div>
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
              const weekUniquenessPercent = (uniqueness.unique / uniqueness.total) * 100;
              const weekBadge = getUniquenessBadge(weekUniquenessPercent);
              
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
                        <div className="week-uniqueness" style={{ color: weekBadge.color }}>
                          <weekBadge.icon size={14} />
                          <span>{weekUniquenessPercent.toFixed(0)}% unique tasks</span>
                          {uniqueness.duplicates.length > 0 && (
                            <span className="duplicate-count">
                              ({uniqueness.duplicates.length} duplicates)
                            </span>
                          )}
                        </div>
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
                          <Crown size={16} />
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