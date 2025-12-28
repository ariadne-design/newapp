import { useState } from 'react';
import './App.css';
import {ReduceApp} from './reducer'
import {Routes,Route} from "react-router-dom";
function App() {
  const [count, setCount] = useState(0)

  return (
    <Routes>
      <Route path='/' element={<ReduceApp data={undefined}/>}/>
    </Routes>
  )
}

export default App
