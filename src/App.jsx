// import { useState } from 'react'
import { useState } from 'react'
import './App.css'
import College from './components/College'
import StudentContext from './contex/StudentContext'

function App() {
  // const [count, setCount] = useState(0)
      const [sub, setSub] = useState('')
  return (
      <StudentContext.Provider value={sub}>
        <div>
          <select value={sub} onChange={(e) => setSub(e.target.value)}>
            <option value="">Select Subject</option>
            <option value="Maths">Maths</option>
            <option value="English">English</option>
            <option value="History">History</option>
          </select>
          <button onClick={() => setSub('')}>Clear Subject</button>
        </div>
          <College />
      </StudentContext.Provider>
      
  )
}

export default App
