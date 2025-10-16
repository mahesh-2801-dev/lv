// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { v4 as uuidv4 } from "uuid";
// import GoalForm from "./GoalForm";
// import AssessmentForm from "./AssessmentForm";
// import ResultDisplay from "./ResultDisplay";
// import { toast } from "react-toastify";
// import '../assets/style.css';

// function Form() {
//   const navigate = useNavigate();
//   const [step, setStep] = useState(1);
//   const [goal, setGoal] = useState("");
//   const [customLevels, setCustomLevels] = useState([]);
//   const [questions, setQuestions] = useState([]);
//   const [result, setResult] = useState(null);
//   const [sessionId] = useState(uuidv4());
//   const [isLoading, setIsLoading] = useState(false);
//   const [assessmentMeta, setAssessmentMeta] = useState({});


  

  

//   const handleGoalSubmit = async (submittedGoal) => {
//     setIsLoading(true);
    
//     try {
//       const response = await fetch("http://localhost:8000/submit_goal", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ 
//           goal: submittedGoal, 
//           session_id: sessionId 
//         }),
//       });
      
//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
//       }
      
//       const data = await response.json();
      
//       // Store all the enhanced data
//       setGoal(data.goal);
//       setCustomLevels(data.custom_levels);
//       setQuestions(data.questions);
//       setAssessmentMeta({
//         total_questions: data.total_questions,
//         points_per_question: data.points_per_question
//       });
      
//       // Show success message with custom levels info
//       toast.success(
//         `Assessment ready! Generated ${data.custom_levels.length} custom levels for ${data.goal}`,
//         { autoClose: 3000 }
//       );
      
//       setStep(2);
//     } catch (error) {
//       console.error("Fetch error:", error);
//       toast.error(`Failed to generate assessment: ${error.message}`);
//     }
//     setIsLoading(false);
//   };

//   const handleAnswersSubmit = async (answers) => {
//     setIsLoading(true);
//     try {
//       const response = await fetch("http://localhost:8000/submit_answers", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ 
//           goal: goal, 
//           answers: answers,
//           questions: questions,
//           session_id: sessionId 
//         }),
//       });
      
//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.detail || "Failed to submit answers");
//       }
      
//       const data = await response.json();
//       setResult(data);
      
//       // Show result preview in toast
//       toast.success(
//         `Assessment complete! You scored ${data.score}/100 - ${data.assigned_level}`,
//         { autoClose: 5000 }
//       );
      
//       setStep(3);
//     } catch (error) {
//       console.error("Submit error:", error);
//       toast.error(`Assessment failed: ${error.message}`);
//     }
//     setIsLoading(false);
//   };

//   const handleReset = () => {
//     setStep(1);
//     setGoal("");
//     setCustomLevels([]);
//     setQuestions([]);
//     setResult(null);
//     setAssessmentMeta({});
    
//     toast.info("Starting new assessment", { autoClose: 2000 });
//   };

//   const handleNavigateToSkills = () => {
//     navigate('/skills', { 
//       state: { 
//         userGoal: goal,
//         userCurrentLevel: result?.assigned_level || customLevels[0],
//         customLevels: customLevels,
//         assessmentScore: result?.score,
//         sessionId: sessionId
//       } 
//     });
//   };

//   const getStepIndicator = () => {
//     const steps = [
//       { number: 1, title: "Define Goal", description: "Enter your career target" },
//       { number: 2, title: "Assessment", description: "Answer knowledge questions" },
//       { number: 3, title: "Results", description: "View your level & feedback" }
//     ];

//     return (
//       <div className="step-indicator">
//         {steps.map((s, index) => (
//           <div key={s.number} className={`step ${step >= s.number ? "active" : ""}`}>
//             <div className="step-number">
//               {step > s.number ? "✓" : s.number}
//             </div>
//             <div className="step-info">
//               <div className="step-title">{s.title}</div>
//               <div className="step-desc">{s.description}</div>
//             </div>
//             {index < steps.length - 1 && <div className="step-line"></div>}
//           </div>
//         ))}
//       </div>
//     );
//   };

//   return (
//     <div className="app-wrapper">
//       <div className="app-container">
//         {/* Header */}
//         <div className="app-header">
//           <h1>AI-Powered Learning Assessment</h1>
//           <p>
//             Get personalized career level assessment with AI-generated questions
//             and predefined progression paths tailored to your specific goals.
//           </p>
//         </div>

//         {/* Step Indicator */}
//         {getStepIndicator()}

//         {/* Main Content */}
//         <div className="app-content">
//           {step === 1 && (
//             <GoalForm onSubmit={handleGoalSubmit} isLoading={isLoading} />
//           )}

//           {step === 2 && (
//             <div>
//               <div className="assessment-meta">
//                 <div>
//                   <h4>Assessment for: {goal}</h4>
//                   <p>Custom levels generated: {customLevels.join(" → ")}</p>
//                 </div>
//                 <div>
//                   <div>
//                     {assessmentMeta.total_questions || questions.length} Questions
//                   </div>
//                   <div>
//                     {assessmentMeta.points_per_question?.toFixed(1) || "~10"} points each
//                   </div>
//                 </div>
//               </div>

//               <AssessmentForm
//                 questions={questions}
//                 onSubmit={handleAnswersSubmit}
//                 isLoading={isLoading}
//               />
//             </div>
//           )}

//           {step === 3 && (
//             <ResultDisplay
//               result={result}
//               customLevels={customLevels}
//               goal={goal}
//               onReset={handleReset}
//               onNavigateToSkills={handleNavigateToSkills}
//             />
//           )}
//         </div>

//         {/* Footer */}
//         <div className="app-footer">
//           <p>Powered by AI • Custom career assessments • Real-time level generation</p>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Form;




import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import GoalForm from "./GoalForm";
import AssessmentForm from "./AssessmentForm";
import ResultDisplay from "./ResultDisplay";
import { toast } from "react-toastify";
import '../assets/style.css';

function Form() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState("");
  const [customLevels, setCustomLevels] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [result, setResult] = useState(null);
  const [sessionId] = useState(uuidv4());
  const [isLoading, setIsLoading] = useState(false);
  const [assessmentMeta, setAssessmentMeta] = useState({});
  const [supportedCareers, setSupportedCareers] = useState([]);

  // Check supported careers on component mount
  useEffect(() => {
    checkSupportedCareers();
  }, []);

  const checkSupportedCareers = async () => {
    try {
      const response = await fetch('http://localhost:8000/supported-careers');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setSupportedCareers(data.predefined_frameworks || []);
      
      console.log("Supported careers:", data.predefined_frameworks);
    } catch (error) {
      console.error("Failed to fetch supported careers:", error);
      // Set default supported careers if API fails
      setSupportedCareers(["Data Scientist"]);
    }
  };

  const handleGoalSubmit = async (submittedGoal) => {
  setIsLoading(true);
  
  try {
    console.log("🔄 Submitting goal:", submittedGoal);
    
    // First check if the goal is supported
    const isSupported = supportedCareers.some(career => 
      submittedGoal.toLowerCase().includes(career.toLowerCase())
    );

    if (!isSupported && supportedCareers.length > 0) {
      toast.error(
        `Currently supported: ${supportedCareers.join(", ")}. Please choose one of these careers.`,
        { autoClose: 5000 }
      );
      setIsLoading(false);
      return;
    }

    // Test backend connection first
    console.log("🔌 Testing backend connection...");
    const testResponse = await fetch("http://localhost:8000/", {
      method: "GET",
    });
    
    if (!testResponse.ok) {
      throw new Error(`Backend server not responding. Status: ${testResponse.status}`);
    }

    const response = await fetch("http://localhost:8000/submit_goal", {
      method: "POST",
      headers: { 
        "Content-Type": "application/json" 
      },
      body: JSON.stringify({
        goal: submittedGoal,
        session_id: sessionId
      })
    });
    
    console.log("📡 Response status:", response.status);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error("❌ Server error response:", errorText);
      throw new Error(`Server error: ${response.status} - ${errorText}`);
    }
    
    const data = await response.json();
    console.log("✅ Successfully received data:", data);
    
    // Handle API error responses
    if (data.error) {
      throw new Error(data.message || data.error);
    }
    
    // Store all the enhanced data
    setGoal(data.goal);
    setCustomLevels(data.custom_levels || []);
    setQuestions(data.questions || []);
    setAssessmentMeta({
      total_questions: data.total_questions,
      points_per_question: data.points_per_question,
      has_prerequisites: data.has_prerequisites,
      prerequisites_count: data.prerequisites_count
    });
    
    // Show success message with custom levels info
    const levelInfo = data.custom_levels ? 
      `Generated ${data.custom_levels.length} custom levels` : 
      "Using predefined career levels";
    
    toast.success(
      `Assessment ready! ${levelInfo} for ${data.goal}`,
      { autoClose: 3000 }
    );
    
    setStep(2);
  } catch (error) {
    console.error("❌ Fetch error details:", error);
    
    // More specific error messages
    if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
      toast.error(`Cannot connect to server. Make sure the backend is running on http://localhost:8000`);
    } else if (error.message.includes('Backend server not responding')) {
      toast.error(`Backend server is not responding. Please start the server.`);
    } else {
      toast.error(`Failed to generate assessment: ${error.message}`);
    }
  }
  setIsLoading(false);
};

  const handleAnswersSubmit = async (answers) => {
    setIsLoading(true);
    try {
      const response = await fetch("http://localhost:8000/submit_answers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          goal: goal, 
          answers: answers,
          questions: questions,
          session_id: sessionId 
        }),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Failed to submit answers");
      }
      
      const data = await response.json();
      setResult(data);
      
      // Show result preview in toast
      toast.success(
        `Assessment complete! You scored ${data.score}/100 - ${data.assigned_level}`,
        { autoClose: 5000 }
      );
      
      setStep(3);
    } catch (error) {
      console.error("Submit error:", error);
      toast.error(`Assessment failed: ${error.message}`);
    }
    setIsLoading(false);
  };

  const handleReset = () => {
    setStep(1);
    setGoal("");
    setCustomLevels([]);
    setQuestions([]);
    setResult(null);
    setAssessmentMeta({});
    
    toast.info("Starting new assessment", { autoClose: 2000 });
  };

  const handleNavigateToSkills = () => {
    navigate('/skills', { 
      state: { 
        userGoal: goal,
        userCurrentLevel: result?.assigned_level || customLevels[0],
        customLevels: customLevels,
        assessmentScore: result?.score,
        sessionId: sessionId,
        hasPrerequisites: assessmentMeta.has_prerequisites,
        prerequisitesCount: assessmentMeta.prerequisites_count
      } 
    });
  };

  const getStepIndicator = () => {
    const steps = [
      { number: 1, title: "Define Goal", description: "Enter your career target" },
      { number: 2, title: "Assessment", description: "Answer knowledge questions" },
      { number: 3, title: "Results", description: "View your level & feedback" }
    ];

    return (
      <div className="step-indicator">
        {steps.map((s, index) => (
          <div key={s.number} className={`step ${step >= s.number ? "active" : ""}`}>
            <div className="step-number">
              {step > s.number ? "✓" : s.number}
            </div>
            <div className="step-info">
              <div className="step-title">{s.title}</div>
              <div className="step-desc">{s.description}</div>
            </div>
            {index < steps.length - 1 && <div className="step-line"></div>}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="app-wrapper">
      <div className="app-container">
        {/* Header */}
        <div className="app-header">
          <h1>AI-Powered Learning Assessment</h1>
          <p>
            Get personalized career level assessment with AI-generated questions
            and predefined progression paths tailored to your specific goals.
          </p>
          {supportedCareers.length > 0 && (
            <div className="supported-careers-banner">
              <small>
                🎯 Currently supporting: <strong>{supportedCareers.join(", ")}</strong>
              </small>
            </div>
          )}
        </div>

        {/* Step Indicator */}
        {getStepIndicator()}

        {/* Main Content */}
        <div className="app-content">
          {step === 1 && (
            <GoalForm 
              onSubmit={handleGoalSubmit} 
              isLoading={isLoading}
              supportedCareers={supportedCareers}
            />
          )}

          {step === 2 && (
            <div>
              <div className="assessment-meta">
                <div>
                  <h4>Assessment for: {goal}</h4>
                  <p>Custom levels generated: {customLevels.join(" → ")}</p>
                  {assessmentMeta.has_prerequisites && (
                    <div className="prerequisites-info">
                      <small>
                        📚 {assessmentMeta.prerequisites_count} prerequisite skills available after assessment
                      </small>
                    </div>
                  )}
                </div>
                <div>
                  <div>
                    {assessmentMeta.total_questions || questions.length} Questions
                  </div>
                  <div>
                    {assessmentMeta.points_per_question?.toFixed(1) || "~10"} points each
                  </div>
                </div>
              </div>

              <AssessmentForm
                questions={questions}
                onSubmit={handleAnswersSubmit}
                isLoading={isLoading}
              />
            </div>
          )}

          {step === 3 && (
            <ResultDisplay
              result={result}
              customLevels={customLevels}
              goal={goal}
              onReset={handleReset}
              onNavigateToSkills={handleNavigateToSkills}
              hasPrerequisites={assessmentMeta.has_prerequisites}
            />
          )}
        </div>

        {/* Footer */}
        <div className="app-footer">
          <p>Powered by AI • Custom career assessments • Real-time level generation</p>
        </div>
      </div>
    </div>
  );
}

export default Form;


