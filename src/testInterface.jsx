import { context } from "./context"
import { useContext, useEffect, useRef, useState } from "react"

import WinDialog from "./winDialog";

import ScoreBox from './scoreBox';

import TimeProvider from "./TImeContextProvider";



let a = true;

let catObj=[ {name:'Add',symbol:'+'}, {name:'Subtract',symbol:'-'} ,{name:'Multiply',symbol:'X'}]

let timeStop= false;

export default function TestInterface() {

  
  let [quesNo, setQuesNo] = useState(1);

  let progress = useRef();


  useEffect(function () {

    progress.current.value = 0;
  }, [])

  useEffect(function () {
    progress.current.value = (quesNo) * 10;
  }, [quesNo])

  // progress.value= quesNo*10;

  let obj = useContext(context);

  let [ques, setQues] = useState({ num1: Math.floor(Math.random() * 100), num2: Math.floor(Math.random() * 100) });

  let [winD, setWinD] = useState({ display: 'none' });

  
  let sol;
   
  useEffect(function(){

  SetQuesss();

  },[])

   
  useEffect(function(){

    if(obj.currentTest == '-'){
   
    if(ques.num1 < ques.num2){

      setQues({num1: ques.num2 , num2: ques.num1})
    }

  }

  },[ques])


  /* useEffect(function () {

    if (obj.currentTest == 'X') {

      setQues({ num1: Math.floor(Math.random() * 20) + 2, num2: Math.floor(Math.random() * 20) + 2 })

    }
  }, [])

 */


  if (obj.currentTest == '+') {
    sol = ques.num1 + ques.num2;
  }

  else if (obj.currentTest == '-') {
    sol = ques.num1 - ques.num2;
  }

  else {

    sol = ques.num1 * ques.num2;
  }

  let options = [null, null, null, null]

  let randInd = Math.floor(Math.random() * 4);




  for (let i = 0; i < 4; i++) {

    if (i == randInd) {

      options[i] = sol;
    }

    else {
      options[i] = sol + (Math.floor(Math.random() * 15) + 2);
    }
  }

  useEffect(function () {

    if (quesNo === 11) {

      setQuesNo(1);
    }

  }, [quesNo])



  //setting question on the basis of difficulty

  function SetQuesss(){


     if (quesNo == 10){

      setWinD({ display: 'flex' });

       setStorage();

    }

    else {
      
      if (obj.currentTest == 'X') {

        if(obj.difficulty == 'easy'){
        setQues({ num1: Math.floor(Math.random() * 20) + 2, num2: Math.floor(Math.random() * 20) + 2 })

        }

       else if(obj.difficulty == 'medium'){
        setQues({ num1: Math.floor(Math.random() * (99 - 50 +1)) + 50, num2: Math.floor(Math.random() * (99 - 50 +1)) + 50 })

        }

       else if(obj.difficulty == 'hard'){

        setQues({ num1: Math.floor(Math.random() * (999 - 100 + 1)) + 100, num2: Math.floor(Math.random() * (999 - 100 + 1)) + 100 })

        }

       //end of multplication difficulty
      }

      else {
        

        if(obj.difficulty == 'easy'){
        setQues({ num1: Math.floor(Math.random() * 100), num2: Math.floor(Math.random() * 100) });
        }

        else if(obj.difficulty == 'medium'){
           setQues({ num1: Math.floor(Math.random() * (999 - 100 +1)) +100, num2: Math.floor(Math.random() *  (999 - 100 +1)) +100 });
        }

        else{
          setQues({ num1: Math.floor(Math.random() * (9999 - 1000 +1)) +1000, num2: Math.floor(Math.random() *  (9999 - 1000 +1)) +1000 });
        }
 
      }

    }
  }


  function checkSol(val) {



    if (val == sol) {

      obj.score += 1;

    }

    setQuesNo(quesNo + 1);

    SetQuesss();

  }

  

  //setting local storage

function setStorage(){

 // let sc= obj.score;
  
   if((localStorage.getItem('Total tests') == null) || (localStorage.getItem('Total score') == null)){

        localStorage.setItem('Total tests', '1'); 

        localStorage.setItem('Total score', String(obj.score));

        console.log(99999);
         
      }

      else{

        let val = Number(localStorage.getItem('Total tests')) + 1;

        localStorage.setItem('Total tests', val);

       let sc = Number(localStorage.getItem('Total score')) + obj.score;

        localStorage.setItem('Total score', sc);


        catObj.forEach(function(e){

        if(obj.currentTest === e.symbol){
           
          if((localStorage.getItem(e.name+' test') === null) || (localStorage.getItem(e.name+ ' score') === null) ){

           localStorage.setItem(e.name+ ' test','1');

           localStorage.setItem(e.name+ ' score',obj.score);
           
           console.log('done')
          } 

          else{ 
            
            let val= Number(localStorage.getItem(e.name+ ' test')) + 1;

            localStorage.setItem(e.name+ ' test', val);

            let score= Number(localStorage.getItem(e.name+ ' score')) + obj.score;
            localStorage.setItem(e.name+ ' score',score);

          }

        
        }//cat if end
        
      });//forEach end

     //else end
      }

}

  return (
    <>
     
      <>
        <div className="tbody min-h-screen flex flex-col items-center justify-center p-4">
         
          <main className="w-full max-w-5xl mx-auto">
            {/* Flex wrapper for question + score box */}
            <div className="flex testA flex-col md:flex-row gap-4">
              {/* Your original question/options container */}
              <div className="bg-white rounded-2xl shadow-lg p-4 md:p-10 mainBox flex-1">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-gray-700">
                    Solve The Statement
                  </h2>
                </div>
                <div className="flex items-center justify-center space-x-4 md:space-x-6 mb-10">
                  <div className="text-light bg-primary text-4xl md:text-6xl font-bold p-4 rounded-2xl shadow-md">
                    {ques.num1}
                  </div>
                  <div className="text-5xl md:text-8xl font-bold text-gray-500">
                    {obj.currentTest}
                  </div>
                  <div className="text-light bg-primary text-4xl md:text-6xl font-bold p-4 rounded-2xl shadow-md">
                    {ques.num2}
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
                  <button
                    onClick={() => {
                      checkSol(options[0]);
                    }}
                    className="purple oBox text-white text-4xl font-bold py-3 px-4 rounded-2xl shadow-md transition duration-300 transform hover:scale-105"
                  >
                    {options[0]}
                  </button>
                  <button
                    onClick={() => {
                      checkSol(options[1]);
                    }}
                    className="purple oBox text-white text-4xl font-bold py-3 rounded-2xl shadow-md transition duration-300 transform hover:scale-105"
                  >
                    {options[1]}
                  </button>
                  <button
                    onClick={() => {
                      checkSol(options[2]);
                    }}
                    className="purple oBox text-white text-4xl font-bold py-3 px-4 rounded-2xl shadow-md transition duration-300 transform hover:scale-105"
                  >
                    {options[2]}
                  </button>
                  <button
                    onClick={() => {
                      checkSol(options[3]);
                    }}
                    className="purple oBox text-white text-4xl font-bold py-3 px-4 rounded-2xl shadow-md transition duration-300 transform hover:scale-105"
                  >
                    {options[3]}
                  </button>
                </div>

                <input
                  ref={progress}
                  type="range"
                  className="progress"
                  style={{ pointerEvents: "none" }}
                />

                <p className="text-3xl mt-2 ph">Question {quesNo}</p>
              </div>
              {/* New score + timer box */}

             
              <TimeProvider>

                <ScoreBox winD={winD} setWinD={setWinD} />


                <WinDialog winD={winD} setWinD={setWinD} quesNo={quesNo} setQuesNo={setQuesNo} />


              </TimeProvider>

             
            </div>

            {/* Rest of your code untouched */}
            <div className="grid md:grid-cols-3 gap-8 mt-16">
              <div className="bg-white rounded-2xl shadow-lg p-6 text-center flex flex-col items-center">
                <span className="material-icons text-5xl text-blue-500 mb-4">
                  💡
                </span>
                <h3 className="text-xl font-bold mb-2">About Us</h3>
                <p className="text-gray-600">
                  We are dedicated to making learning math an enjoyable and engaging
                  experience for everyone. Our platform offers a variety of challenges
                  to suit all skill levels.
                </p>
              </div>
              <div className="bg-white rounded-2xl shadow-lg p-6 text-center flex flex-col items-center">
                <span className="material-icons text-5xl text-green-500 mb-4">
                  🚀
                </span>
                <h3 className="text-xl font-bold mb-2">Why Mental Math?</h3>
                <p className="text-gray-600">
                  Improving your mental math skills can boost memory, enhance
                  problem-solving abilities, and increase calculation speed in your
                  daily life.
                </p>
              </div>
              <div className="bg-white rounded-2xl shadow-lg p-6 text-center flex flex-col items-center">
                <span className="material-icons text-4xl text-[var(--primary-color)] mb-4">
                  🚩
                </span>
                <h3 className="text-xl font-bold mb-2">Track Your Progress</h3>
                <p className="text-gray-600">
                  With our intuitive progress tracking, you can monitor your improvement
                  over time and set new goals to conquer.
                </p>
              </div>
            </div>
          </main>

          <footer className="w-full max-w-4xl mx-auto mt-16 text-center text-light">
            <p>© 2023 SK Productions. All Rights Reserved.</p>
          </footer>
        </div>
      </>





    </>


  )
}