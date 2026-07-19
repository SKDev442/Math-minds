import React, { useState } from "react";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";



const ProgressPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("Addition");
  const userName = "Syed Kamran"; // Example, dynamic later

  // Category-wise data
  const data = {
    Addition: { score: localStorage.getItem('Add score'), attempts: localStorage.getItem('Add test') },
    Subtraction: { score: localStorage.getItem('Subtract score'), attempts: localStorage.getItem('Subtract test') },
    Multiplication: { score: localStorage.getItem('Multiply score'), attempts: localStorage.getItem('Multiply test') },
  };

  // Overall values
  const overallScore = localStorage.getItem('Total score');
   
  const overallAttempts =localStorage.getItem('Total tests');

  const currentData = data[selectedCategory];

  // Graph values (overall only once)
  const chartData = [
    { attempts: 0, score: 0 },
    { attempts: overallAttempts, score: overallScore },
  ];

  return (
  <>


      
    <div className="min-h-screen pCont  flex flex-col items-center p-6">

      {/* Player Info Box */}
      <div className="bg-gradient-to-r from-purple-700 to-yellow-400 text-white shadow-lg rounded-2xl p-6 w-full max-w-xl mb-6 text-center border-4 border-purple-800">
        <h1 className="text-3xl font-extrabold mb-2">{userName}</h1>
        <div className="flex justify-around mt-4">
          <div>
            <p className="text-lg font-semibold">Overall Attempts</p>
            <p className="text-2xl font-bold">{overallAttempts}</p>
          </div>
          <div>
            <p className="text-lg font-semibold">Overall Score</p>
            <p className="text-2xl font-bold">{overallScore}</p>
          </div>
        </div>
      </div>

      {/* Top Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6 justify-center">
        {["Addition", "Subtraction", "Multiplication"].map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-6 py-3 rounded-xl text-lg font-bold shadow-md transition transform hover:scale-105 ${
              selectedCategory === category
                ? "bg-gradient-to-r from-purple-600 to-yellow-400 text-white"
                : "bg-yellow-200 text-purple-900 hover:bg-yellow-300"
            }`}
          >
            Show {category} Progress
          </button>
        ))}
      </div>

      {/* Top Info Box */}
      <div className="bg-white shadow-lg rounded-2xl p-6 text-center mb-6 w-full max-w-lg border-t-4 border-purple-600">
        <h2 className="text-2xl font-bold text-purple-800 mb-2">
          {selectedCategory} Test Score
        </h2>
        <p className="text-5xl font-extrabold text-yellow-500">
          {currentData.score}
        </p>
      </div>

      {/* Graph + Right Box */}
      <div className="flex flex-col lg:flex-row gap-6 w-full max-w-6xl">
        {/* Graph */}


        {/* Graph */}
<div className="bg-white shadow-lg rounded-2xl p-6 flex-1 border-t-4 border-purple-600">
  <h2 className="text-xl font-bold text-purple-800 mb-4">
    Overall Attempts vs Score
  </h2>
  <ResponsiveContainer
    width="100%"
    height={320}
    className="focus:outline-none"
  >
    <LineChart
      data={chartData}
      style={{ outline: "none" }} // removes black border on click
    >
      <CartesianGrid stroke="#e5e7eb" />
      <XAxis
        dataKey="attempts"
        type="number"
        domain={[0, overallAttempts + 50]}
        tickCount={6}
        label={{
          value: "Attempts",
          position: "insideBottom",
          dy: 10,
          fill: "#6b21a8",
        }}
      />
      <YAxis
        domain={[0, overallScore + 50]}
        tickCount={6}
        label={{
          value: "Score",
          angle: -90,
          position: "insideLeft",
          fill: "#6b21a8",
        }}
      />
      <Tooltip
        contentStyle={{
          backgroundColor: "#faf5ff",
          borderRadius: "10px",
          border: "1px solid #c084fc",
        }}
      />
      <Line
        type="monotone"
        dataKey="score"
        stroke="#9333ea"
        strokeWidth={4}
        dot={{ r: 6, fill: "#facc15" }}
      />
    </LineChart>
  </ResponsiveContainer>
</div>
 

        {/* Right Box */}
        <div className="bg-gradient-to-r from-purple-600 to-yellow-400 shadow-lg rounded-2xl p-6 w-full lg:w-1/3 text-center text-white">
          <h2 className="text-xl font-bold mb-4">
            {selectedCategory} Stats
          </h2>
          <p className="text-lg font-semibold">
            Total Attempts:{" "}
            <span className="text-2xl font-extrabold">
              {currentData.attempts}
            </span>
          </p>
          <p className="text-lg font-semibold mt-3">
            Total Score:{" "}
            <span className="text-2xl font-extrabold">
              {currentData.score}
            </span>
          </p>


          <p className='mt-5 fw-bold'>Mental maths sharpens your mind and boosts your problem-solving speed. Every challenge makes you quicker, more confident, and closer to mastering numbers</p>

          <h1 className='mt-5 fw-bold text-3xl'>SK-Productions</h1>
        </div>
      </div>
    </div>
  </>
  );

};

export default ProgressPage;
