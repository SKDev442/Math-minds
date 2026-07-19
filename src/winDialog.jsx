import StarIcon from '@mui/icons-material/Star';
import { useContext } from 'react';
import { context } from './context';
import { TimeContext } from './timeContext';




export default function WinDialog(prop){

  let obj= useContext(context);

  let obj2= useContext(TimeContext);

  let stars= ['block','none','none'];

  
  /* setTimeout(function(){
   prop.setWinD({display:'flex'});
   prop.setQuesNo(1);
   obj.score=0;
  },10000) */


  if(obj.score >5){
     stars[1]='block';
  }

  if(obj.score >= 10){
   stars[2]='block';
  }


   function retry(){
    prop.setWinD({display:'none'});
    prop.setQuesNo(1);
    obj.score=0;
    console.log(obj.score);

    obj2.setTime(30); //important line
    obj2.setTimeStop(false)

    console.log("time changed");

   localStorage.setItem('current test',obj.currentTest)

    let a= localStorage.getItem('current test');  

    obj.setCurrentTest(a);
   
   }

   
     
 return(
     <div 
      style={prop.winD} 
      className="fixed inset-0 flex items-center justify-center bg-black/70 p-4 z-50 backdrop-blur-sm"
    >
      
      {/* 2. Inner Modal Box - Forcing responsive layouts over static CSS properties */}
      <div className="bg-gradient-to-b from-[#2e0854] to-[#120224] w-[88vw] max-w-[380px] p-6 md:p-8 flex flex-col items-center justify-center text-center rounded-2xl border border-white/10 shadow-2xl">
        
        {/* Title */}
        <h2 className="text-4xl font-extrabold tracking-wide text-white drop-shadow mb-4">
          Well Done!
        </h2>

        {/* Stars Box */}
        <div className="flex items-center justify-center gap-1 mb-6 min-h-[5rem]">
          <StarIcon sx={{ color: 'yellow', fontSize: '4.5rem' }} /> 
          <StarIcon sx={{ color: 'yellow', fontSize: '4.5rem', display: stars[1] }} />
          <StarIcon sx={{ color: 'yellow', fontSize: '4.5rem', display: stars[2] }} />
        </div>
         
        {/* Score Display */}
        <p className="text-2xl font-semibold text-[#b39ddb] whitespace-nowrap">
          You scored <span className="text-white font-bold">{obj.score}</span> / 10
        </p>
        
        {/* Subtitle / Catchphrase */}
        <p className="text-xl text-[#cbc3e3] mt-4 font-medium px-2 leading-snug w-full">
          Wanna Try That Mind Again 😎
        </p>
        
        {/* Retry Button */}
        <button 
          onClick={retry} 
          className="bg-[#1a73e8] hover:bg-[#1557b0] text-white font-bold text-xl py-3  rounded-full mt-8 transition-all duration-200 shadow-lg w-[55%]"
        >
          Retry
        </button>

      </div>
    </div>
 )
}