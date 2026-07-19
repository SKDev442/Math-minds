import {useState, useContext} from 'react';
import { Link } from 'react-router-dom';
import { context } from './context';

export default function DifficultyInterface(){

    let obj= useContext(context);

   function setD(level){
        
       let val;
         
       localStorage.setItem('difficulty', level);

        val= localStorage.getItem('difficulty');

        obj.setDifficulty(val);

    }

    return(
        <div className="flex flex-col items-center justify-center min-h-screen px-5 py-12 text-white bg-[radial-gradient(circle_at_center,_#2e0854_0%,_#120224_100%)] font-sans">
      
      {/* 1. Header Section */}
      <h2 className="text-4xl font-bold tracking-wide mb-2 text-center">
        Select Difficulty Level
      </h2>
      <p className="text-[#b39ddb] text-lg mb-10 text-center">
        Choose a level that matches your current skill
      </p>
      
      {/* 2. Difficulty Cards Section */}
      <div className="flex flex-wrap justify-center gap-6 w-full max-w-5xl mb-16">
        
        {/* Easy Card */}
        <div className="group flex flex-col items-center w-72 p-6 text-center bg-white/5 border border-white/10 rounded-2xl transition-all duration-300 ease-out hover:-translate-y-2 hover:bg-white/10 hover:border-[#4caf50] hover:shadow-[0_10px_30px_rgba(76,175,80,0.2)]">
          <div className="text-4xl mb-4">🌱</div>
          <h3 className="text-2xl font-semibold mb-3 text-[#81c784]">Easy</h3>
          <p className="text-[#cbc3e3] text-sm leading-relaxed mb-6 flex-grow">
            Perfect for a warm-up or beginners. Standard time, simple calculations.
          </p>
           
           <Link className="w-full flex justify-center contents" to='/test'>
          <button onClick={()=> {setD('easy')}} className="w-[60%] py-2.5 bg-[#1a73e8] hover:bg-[#1557b0] active:scale-95 text-white font-semibold rounded-full transition-all duration-200">
            Go
          </button>

          </Link>

        </div>

        {/* Medium Card */}
        <div className="group flex flex-col items-center w-72 p-6 text-center bg-white/5 border border-white/10 rounded-2xl transition-all duration-300 ease-out hover:-translate-y-2 hover:bg-white/10 hover:border-[#ffb74d] hover:shadow-[0_10px_30px_rgba(255,183,77,0.2)]">
          <div className="text-4xl mb-4">⚡</div>
          <h3 className="text-2xl font-semibold mb-3 text-[#ffb74d]">Medium</h3>
          <p className="text-[#cbc3e3] text-sm leading-relaxed mb-6 flex-grow">
            A balanced challenge. Faster pace with more digit in operations.
          </p>

          <Link className="w-full flex justify-center contents" to='/test'>
          <button onClick={()=> {setD('medium')}} className="w-[60%] py-2.5 bg-[#1a73e8] hover:bg-[#1557b0] active:scale-95 text-white font-semibold rounded-full transition-all duration-200">
            Go
          </button>

          </Link>

        </div>

        {/* Hard Card */}
        <div className="group flex flex-col items-center w-72 p-6 text-center bg-white/5 border border-white/10 rounded-2xl transition-all duration-300 ease-out hover:-translate-y-2 hover:bg-white/10 hover:border-[#ef5350] hover:shadow-[0_10px_30px_rgba(239,83,80,0.2)]">
          <div className="text-4xl mb-4">🔥</div>
          <h3 className="text-2xl font-semibold mb-3 text-[#ef5350]">Hard</h3>
          <p className="text-[#cbc3e3] text-sm leading-relaxed mb-6 flex-grow">
            For Math Wizards.The digits had increased .
          </p>
          
            <Link className="w-full flex justify-center contents" to='/test'>
          <button onClick={()=> {setD('hard')}} className="w-[60%] py-2.5 bg-[#1a73e8] hover:bg-[#1557b0] active:scale-95 text-white font-semibold rounded-full transition-all duration-200">
            Go
          </button>

          </Link>

        </div>

      </div>

      {/* Divider */}
      <hr className="w-full max-w-5xl border-white/10 mb-12" />

      {/* 3. Bottom Info & Organization Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
        
        {/* App Info Card */}
        <div className="p-8 bg-white/5 border border-white/10 rounded-2xl gap-5 items-start">
          <div className="inline p-3 mb-2 bg-purple-600/20 text-purple-400 rounded-xl text-2xl">
            🧠
          </div>
          <div>
            <h4 className="text-xl font-bold mt-5 tracking-wide">Why Mental Math?</h4>
            <p className="text-[#cbc3e3] text-sm leading-relaxed">
              Our training environment actively exercises neuroplasticity. Regular mental tracking splits your working memory capacity, letting you process everyday analytical and math problem scenarios faster over time.
            </p>
          </div>
        </div>

        {/* Organization Card */}
        <div className="p-8 bg-white/5 border border-white/10 rounded-2xl  gap-5 items-start">
          <div className="p-3 inline bg-blue-600/20 text-blue-400 rounded-xl text-2xl ">
            🚀
          </div>
          <div>
            <h4 className="text-xl font-bold mt-5 mb-2 tracking-wide mb-2">About SK Productions</h4>
            <p className="text-[#cbc3e3] text-sm leading-relaxed">
              At <span className="text-blue-400 font-semibold">SK Productions</span>, we engineer interactive, utility-driven software applications. Our philosophy merges modern responsive frameworks with engaging gaming elements to build workflows that make skill building intuitive.
            </p>
          </div>
        </div>

      </div>

    </div>
    )
} 