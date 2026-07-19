import TI from './testInterface'
import DI from './difficultyInterface'
import Home from './Home';
import { BrowserRouter,Route,Routes } from 'react-router-dom';
import {context as Context} from './context';
import { useState } from 'react';
import TestShow from './testShow';
import Progress from './progress'
import About from './about';
import Navbar from './navbar';

import SignUp from './signUp';
import LogIn from './logIn';

//import { timeContext } from './timeContext';


function App(){

  let [currentTest,setCurrentTest]= useState(localStorage.getItem('current test'));

  let [difficulty, setDifficulty]= useState(localStorage.getItem('difficulty'))

  let [score,setScore]= useState(0);

   let [time,setTime]= useState(30);
    
 
  return (
  <>
   <BrowserRouter>

  <Context.Provider value={{currentTest , setCurrentTest,score,setScore ,time, setTime , difficulty , setDifficulty}}>

    <Navbar/>
   
   
   <Routes>

    <Route path='/' element={<Home/>}/>
    <Route path='/test' element={<TI/>}/>
    <Route path='/difficulty' element={<DI/>}/>
    <Route path='/testShow' element={<TestShow/>}/>
    <Route path='/yourProgress' element={<Progress/>}/>
    <Route path='/signUp' element={<SignUp/>}/>
    <Route path='/logIn' element={<LogIn/>}/>
    <Route path='/about' element={<About/>}/>

   </Routes>
   
   </Context.Provider>
   
  </BrowserRouter>
  </>
  ); 
}

export default App;

