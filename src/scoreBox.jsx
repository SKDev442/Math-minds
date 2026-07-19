import { useContext, useEffect, useRef, useState } from "react";
import { context } from "./context";
import { TimeContext } from "./timeContext";

let inter;

let con= true;

let catObj=[ {name:'Add',symbol:'+'}, {name:'Subtract',symbol:'-'} ,{name:'Multiply',symbol:'X'}]

export default function ScoreBox(prop){
     
    //let [time,setTime]= useState(30);
   
    let obj= useContext(context);

    let obj2= useContext(TimeContext);
    
    let tCont= useRef();


 useEffect(function(){
      obj.score= 0;
  },[])
   

  
  function setStorage(){

  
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

  

 /* useEffect(function(){
   
  setTimeout(function(){
  
  
  if(obj2.time > 1){

   obj2.setTime(obj2.time-1);
  }
 
  else{
    prop.setWinD({display:'flex'});
   
    setStorage();
  }



  },1000)
 
 },[obj2.time]);

  */

  
 useEffect(() => {
  
  let prevTime= obj2.time;
  let alreadySave= false;

  // 1. If the context tells us to stop, DO NOT start a timer.
  if (obj2.timeStop === true) {
     return;
  }

  // 2. Start the clock tick
  const timer = setInterval(() => {

    obj2.setTime((prevTime) => {

      if (prevTime > 1) {
        return prevTime - 1;
      } 
      
      else {
        // Time ran out
        clearInterval(timer);
        obj2.setTimeStop(true);
        prop.setWinD({ display: 'flex' });

        if(!alreadySave){

        alreadySave= true;         
        setStorage();
       }
       return 0;
      }

    });
    
  }, 1000);

  // 🛑 THE CRITICAL "ANTI-HANG" FIX
  // This clears the interval whenever timeStop changes or a new countdown starts!
  return () => clearInterval(timer);

}, [obj2.timeStop]); // Reacts instantly when timeStop updates

 
    return(
      <>

       <div className="bg-white scoreBox rounded-2xl shadow-lg  p-4 w-full md:w-64 flex flex-col items-center  "> 

        <div className="flex flex-row gap-10">

          <div>
          <h3 className="text-4xl font-bold text-gray-700 mb-4">Score</h3>
          <div className="text-5xl text-center font-extrabold text-green-500 mb-6">
            {obj.score}
          </div>

          </div>

          <div>
          <h3 className="text-4xl font-bold text-gray-700 mb-4">Time Left </h3>
          <div ref={tCont} className="timeCont tCont text-center text-4xl font-bold text-red-500">{obj2.time}s</div>
       </div>
      </div>
          <div>
      
            <p  className="text-3xl text-gray mt-4 px-3 text-center ">You need to solve the all the questions under 30 seconds.</p><br/>
            
            <div/>
            <p style={{fontWeight:'bold'}} className="text-3xl text-gray text-center">Best of Luck!</p>
          </div>
        </div>
     

      
      
      </>
    )
}