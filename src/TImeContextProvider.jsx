import React, { createContext, useState } from 'react';
import { TimeContext } from './timeContext';

// Create the provider wrapper

export default function TimeProvider({ children }) {
  
  let [timeStop,setTimeStop]= useState(false);
  const [time, setTime] = useState(30);

  return (
    <TimeContext.Provider value={{ time, setTime , timeStop , setTimeStop}}>
      {children}
    </TimeContext.Provider>
  );
}