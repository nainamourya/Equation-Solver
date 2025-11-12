import { useState, useEffect } from "react";

const EquationSolve = () => {
  const [num2, setNum2] = useState(0);
  const [answer, setAnswer] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState("");

  // ✅ Generate random equation
  const generateQuestion = () => {
    const a = Math.floor(Math.random() * 10) + 1; // hidden number (?)
    const b = Math.floor(Math.random() * 10) + 1; // visible number
    const result = a + b;

    setNum2(b);
    setAnswer(result);
    setUserAnswer("");
    setFeedback("");
  };

  useEffect(() => {
    generateQuestion();
  }, []);

 
  const checkAnswer = () => {
    if (userAnswer.trim() === "") {
      alert("⚠️ Please enter your answer!");
      return;
    }

    const correct = answer - num2;

    if (parseInt(userAnswer) === correct) {
      setFeedback("✅ Correct!");
      setScore((prev) => prev + 1);
    } else {
      setFeedback(`❌ Wrong! Correct answer: ${correct}`);
    }

  
    setTimeout(() => {
      generateQuestion();
    }, 1200);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 gap-5">
      <h1 className="text-3xl font-bold text-gray-800">Equation Solver Quiz</h1>

      <h2 className="text-2xl text-gray-700">
        ? + {num2} = {answer}
      </h2>

      <input
        type="number"
        value={userAnswer}
        onChange={(e) => setUserAnswer(e.target.value)}
        placeholder="Enter the missing number"
        className="border border-gray-300 rounded px-4 py-2 text-center w-60 focus:outline-none focus:border-blue-500"
      />

      <button
        onClick={checkAnswer}
        className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition-all"
      >
        Submit
      </button>

      {feedback && (
        <p
          className={`text-lg font-medium ${
            feedback.includes("✅") ? "text-green-600" : "text-red-600"
          }`}
        >
          {feedback}
        </p>
      )}

    
      <p className="text-xl font-semibold text-gray-700">
        Score: <span className="text-blue-600">{score}</span>
      </p>
    </div>
  );
};

export default EquationSolve;
