import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { context } from "./context";

export default function MathCategories() {

  let obj= useContext(context);


  const categories = [
    {
      title: "Addition Test",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-10 h-10 text-purple-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      ),
      description:
        "Sharpen your addition skills with timed challenges and score tracking.",

       symbol:'+'
    },
    {
      title: "Subtraction Test",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-10 h-10 text-purple-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
        </svg>
      ),
      description:
        "Improve your subtraction speed and accuracy with engaging exercises.",

        symbol:'-'
    },
    {
      title: "Multiplication Test",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-10 h-10 text-purple-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      ),
      description:
        "Master multiplication with progressively harder questions.",

        symbol:'X'
    },
  ];

  return (

  <>

   

    <div className="min-h-screen pCont bg-gradient-to-b from-purple-900 to-purple-700 text-white p-8">
      {/* Title */}
      <h1 className="text-4xl font-bold text-center mb-10">🧮 Math Minds</h1>

      {/* Categories */}
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {categories.map((cat, index) =>{

         function setT(){
           
          obj.setCurrentTest(cat.symbol)

          obj.setTime(30);
         }
             
          return(
          
          <div
           style={{border:'1px solid white'}}
            key={index}
            className="bg-purple-800 shadow-xl rounded-2xl p-6 flex flex-col items-center text-center hover:scale-105 transition-transform"
          >
            <div className="bg-light p-4 rounded-full mb-4">{cat.icon}</div>
            <h2 className="text-xl font-semibold mb-2">{cat.title}</h2>
            <p className="text-purple-200 mb-4">{cat.description}</p>
            <Link to='/difficulty'>
            <button onClick={setT} className="bg-blue-500 hover:bg-purple-400 text-white px-6 py-2 rounded-xl">
              Start Test
            </button>
            </Link>
          </div>

          )

        })}

      </div>

      {/* About Us */}
      <div className="max-w-4xl mx-auto mt-16 bg-purple-800 rounded-2xl shadow-lg p-8 text-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-10 h-10 mx-auto mb-4 text-purple-300"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 16h-1v-4h-1m1-4h.01M12 2a10 10 0 100 20 10 10 0 000-20z"
          />
        </svg>
        <h2 className="text-2xl font-bold mb-2">About Us</h2>
        <p className="text-purple-200">
          At <span className="font-semibold text-purple-100">SK Productions</span>, 
          we believe learning math should be fun, interactive, and rewarding. 
          Our Mental Math Game is designed to challenge your brain, improve calculation 
          speed, and make practicing enjoyable for all ages.
        </p>
      </div>
    </div>

    </>
  );
}
