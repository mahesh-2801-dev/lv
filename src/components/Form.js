// // frontend/src/App.js
// import React, { useState } from 'react';
// import AssessmentForm from './AssessmentForm';
// import GoalForm from './GoalForm';
// import ResultDisplay from './ResultDisplay';

// function Form() {
//   const [step, setStep] = useState(1); // 1: Goal input, 2: Assessment, 3: Result
//   const [goal, setGoal] = useState('');
//   const [customLevels, setCustomLevels] = useState([]);
//   const [questions, setQuestions] = useState([]);
//   const [result, setResult] = useState(null);

//   const handleGoalSubmit = async (submittedGoal) => {
//     try {
//       const response = await fetch('/api/submit_goal', { // Assuming FastAPI is proxied or at /api
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ goal: submittedGoal }),
//       });
//       if (!response.ok) throw new Error('Failed to submit goal');
//       const data = await response.json();
//       setGoal(data.goal);
//       setCustomLevels(data.custom_levels);
//       setQuestions(data.questions);
//       setStep(2);
//     } catch (error) {
//       alert(error.message);
//     }
//   };

//   const handleAnswersSubmit = async (answers) => {
//     try {
//       const response = await fetch('/api/submit_answers', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ goal, answers }),
//       });
//       if (!response.ok) throw new Error('Failed to submit answers');
//       const data = await response.json();
//       setResult(data);
//       setStep(3);
//     } catch (error) {
//       alert(error.message);
//     }
//   };

//   return (
//     <div className="App">
//       {step === 1 && <GoalForma onSubmit={handleGoalSubmit} />}
//       {step === 2 && <AssessmentForm questions={questions} onSubmit={handleAnswersSubmit} />}
//       {step === 3 && <ResultDisplay result={result} customLevels={customLevels} />}
//     </div>
//   );
// }

// export default Form;





// // frontend/src/components/Form.js
// import React, { useState } from "react";
// import { v4 as uuidv4 } from "uuid"; // For session_id
// import GoalForm from "./GoalForm";
// import AssessmentForm from "./AssessmentForm";
// import ResultDisplay from "./ResultDisplay";
// import { toast } from "react-toastify";

// function Form() {
//   const [step, setStep] = useState(1); // 1: Goal input, 2: Assessment, 3: Result
//   const [goal, setGoal] = useState("");
//   const [customLevels, setCustomLevels] = useState([]);
//   const [questions, setQuestions] = useState([]);
//   const [result, setResult] = useState(null);
//   const [sessionId] = useState(uuidv4()); // Generate session_id once

//   const handleGoalSubmit = async (submittedGoal) => {
//     try {
//       const response = await fetch("/api/submit_goal", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ goal: submittedGoal, session_id: sessionId }),
//       });
//       if (!response.ok) throw new Error("Failed to submit goal");
//       const data = await response.json();
//       setGoal(data.goal);
//       setCustomLevels(data.custom_levels);
//       setQuestions(data.questions);
//       setStep(2);
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };

//   const handleAnswersSubmit = async (answers) => {
//     try {
//       const response = await fetch("/api/submit_answers", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ goal, answers, session_id: sessionId }),
//       });
//       if (!response.ok) throw new Error("Failed to submit answers");
//       const data = await response.json();
//       setResult(data);
//       setStep(3);
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };

//   const handleReset = () => {
//     setStep(1);
//     setGoal("");
//     setCustomLevels([]);
//     setQuestions([]);
//     setResult(null);
//   };

//   return (
//     <div className="container mx-auto p-4 bg-black bg-opacity-80 rounded-lg max-w-2xl">
//       {step === 1 && <GoalForm onSubmit={handleGoalSubmit} />}
//       {step === 2 && (
//         <AssessmentForm questions={questions} onSubmit={handleAnswersSubmit} />
//       )}
//       {step === 3 && (
//         <ResultDisplay
//           result={result}
//           customLevels={customLevels}
//           onReset={handleReset}
//         />
//       )}
//     </div>
//   );
// }

// export default Form;





// import React, { useState } from "react";
// import { v4 as uuidv4 } from "uuid";
// import GoalForm from "./GoalForm";
// import AssessmentForm from "./AssessmentForm";
// import ResultDisplay from "./ResultDisplay";
// import { toast } from "react-toastify";

// function Form() {
//   const [step, setStep] = useState(1);
//   const [goal, setGoal] = useState("");
//   const [customLevels, setCustomLevels] = useState([]);
//   const [questions, setQuestions] = useState([]);
//   const [result, setResult] = useState(null);
//   const [sessionId] = useState(uuidv4());
//   const [isLoading, setIsLoading] = useState(false);

//   // In Form.js, update the handleGoalSubmit function:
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
//       setGoal(data.goal);
//       setCustomLevels(data.custom_levels);
//       setQuestions(data.questions);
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
//       setStep(3);
//     } catch (error) {
//       toast.error(error.message);
//     }
//     setIsLoading(false);
//   };

//   const handleReset = () => {
//     setStep(1);
//     setGoal("");
//     setCustomLevels([]);
//     setQuestions([]);
//     setResult(null);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 p-4">
//       <div className="container mx-auto max-w-4xl bg-white rounded-xl shadow-lg p-6">
//         <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
//           Learning Assessment System
//         </h1>
        
//         {step === 1 && (
//           <GoalForm 
//             onSubmit={handleGoalSubmit} 
//             isLoading={isLoading}
//           />
//         )}
        
//         {step === 2 && (
//           <AssessmentForm 
//             questions={questions}
//             onSubmit={handleAnswersSubmit}
//             isLoading={isLoading}
//           />
//         )}
        
//         {step === 3 && (
//           <ResultDisplay
//             result={result}
//             customLevels={customLevels}
//             goal={goal}
//             onReset={handleReset}
//           />
//         )}
//       </div>
//     </div>
//   );
// }

// export default Form;



// import React, { useState } from "react";
// import { v4 as uuidv4 } from "uuid";
// import GoalForm from "./GoalForm";
// import AssessmentForm from "./AssessmentForm";
// import ResultDisplay from "./ResultDisplay";
// import { toast } from "react-toastify";
// import '../assets/style.css';

// function Form() {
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

//   const getStepIndicator = () => {
//     const steps = [
//       { number: 1, title: "Define Goal", description: "Enter your career target" },
//       { number: 2, title: "Assessment", description: "Answer knowledge questions" },
//       { number: 3, title: "Results", description: "View your level & feedback" }
//     ];

//     return (
//       <div className="flex justify-center mb-8">
//         <div className="flex items-center space-x-4">
//           {steps.map((s, index) => (
//             <div key={s.number} className="flex items-center">
//               <div className={`flex flex-col items-center ${
//                 step >= s.number ? 'text-blue-600' : 'text-gray-400'
//               }`}>
//                 <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border-2 ${
//                   step >= s.number 
//                     ? 'bg-blue-600 text-white border-blue-600' 
//                     : 'bg-white text-gray-400 border-gray-300'
//                 }`}>
//                   {step > s.number ? '✓' : s.number}
//                 </div>
//                 <div className="mt-2 text-center">
//                   <div className="text-xs font-medium">{s.title}</div>
//                   <div className="text-xs opacity-75">{s.description}</div>
//                 </div>
//               </div>
//               {index < steps.length - 1 && (
//                 <div className={`w-12 h-0.5 mx-4 ${
//                   step > s.number ? 'bg-blue-600' : 'bg-gray-300'
//                 }`}></div>
//               )}
//             </div>
//           ))}
//         </div>
//       </div>
//     );
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-100 p-4">
//       <div className="container mx-auto max-w-5xl">
//         {/* Header */}
//         <div className="text-center mb-8">
//           <h1 className="text-4xl font-bold text-gray-800 mb-2">
//             AI-Powered Learning Assessment
//           </h1>
//           <p className="text-gray-600 max-w-2xl mx-auto">
//             Get personalized career level assessment with custom-generated questions 
//             and progression paths tailored to your specific goals.
//           </p>
//         </div>

//         {/* Step Indicator */}
//         {getStepIndicator()}

//         {/* Main Content */}
//         <div className="bg-white rounded-xl shadow-lg p-8">
//           {step === 1 && (
//             <div>
//               <GoalForm 
//                 onSubmit={handleGoalSubmit} 
//                 isLoading={isLoading}
//               />
              
//               {/* Additional info for Step 1 */}
//               <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
//                 <h4 className="font-semibold text-blue-800 mb-2">🤖 AI-Enhanced Assessment</h4>
//                 <p className="text-sm text-blue-700">
//                   Our system will automatically generate 4 custom career levels and 8-12 
//                   targeted questions based on your specific goal. No generic assessments!
//                 </p>
//               </div>
//             </div>
//           )}
          
//           {step === 2 && (
//             <div>
//               <div className="mb-6 p-4 bg-green-50 rounded-lg border border-green-200">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <h4 className="font-semibold text-green-800">Assessment for: {goal}</h4>
//                     <p className="text-sm text-green-700">
//                       Custom levels generated: {customLevels.join(" → ")}
//                     </p>
//                   </div>
//                   <div className="text-right">
//                     <div className="text-sm text-green-600">
//                       {assessmentMeta.total_questions || questions.length} Questions
//                     </div>
//                     <div className="text-xs text-green-500">
//                       {assessmentMeta.points_per_question?.toFixed(1) || "~10"} points each
//                     </div>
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
//             />
//           )}
//         </div>

//         {/* Footer */}
//         <div className="text-center mt-8 text-sm text-gray-500">
//           <p>
//             Powered by AI • Custom career assessments • Real-time level generation
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Form;





import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import GoalForm from "./GoalForm";
import AssessmentForm from "./AssessmentForm";
import ResultDisplay from "./ResultDisplay";
import { toast } from "react-toastify";
import '../assets/style.css';

function Form() {
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState("");
  const [customLevels, setCustomLevels] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [result, setResult] = useState(null);
  const [sessionId] = useState(uuidv4());
  const [isLoading, setIsLoading] = useState(false);
  const [assessmentMeta, setAssessmentMeta] = useState({});

  const handleGoalSubmit = async (submittedGoal) => {
    setIsLoading(true);
    try {
      const response = await fetch("http://localhost:8000/submit_goal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          goal: submittedGoal, 
          session_id: sessionId 
        }),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      // Store all the enhanced data
      setGoal(data.goal);
      setCustomLevels(data.custom_levels);
      setQuestions(data.questions);
      setAssessmentMeta({
        total_questions: data.total_questions,
        points_per_question: data.points_per_question
      });
      
      // Show success message with custom levels info
      toast.success(
        `Assessment ready! Generated ${data.custom_levels.length} custom levels for ${data.goal}`,
        { autoClose: 3000 }
      );
      
      setStep(2);
    } catch (error) {
      console.error("Fetch error:", error);
      toast.error(`Failed to generate assessment: ${error.message}`);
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
            Get personalized career level assessment with custom-generated
            questions and progression paths tailored to your specific goals.
          </p>
        </div>

        {/* Step Indicator */}
        {getStepIndicator()}

        {/* Main Content */}
        <div className="app-content">
          {step === 1 && (
            <GoalForm onSubmit={handleGoalSubmit} isLoading={isLoading} />
          )}

          {step === 2 && (
            <div>
              <div className="assessment-meta">
                <div>
                  <h4>Assessment for: {goal}</h4>
                  <p>Custom levels generated: {customLevels.join(" → ")}</p>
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
