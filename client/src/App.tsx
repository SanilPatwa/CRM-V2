import { useState } from "react";
import LeadCard from "./components/LeadCard";

const App = ()=>{
  const [count, setCount] = useState(0);
  return (<div>
      <LeadCard name="sanil beauty" location="Jabalpur"/>
      <LeadCard name="Alisha beauty" location="Jabalpur"/>
      <p>Count - {count}</p>
      <button onClick={()=>{setCount(count+1)}}>Click me</button>
    </div>)
    
}

export default App;