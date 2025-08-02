import { useState } from 'react'

// Simple component that receives props
function Greeting({ name, age, isStudent = false }) {
  return (
    <div className="greeting-card">
      <h3>Hello, {name}!</h3>
      <p>Age: {age}</p>
      <p>Student: {isStudent ? 'Yes' : 'No'}</p>
    </div>
  )
}


function PropsExample() {
  const [userName, setUserName] = useState('John Doe')
  const [userAge, setUserAge] = useState(25)
  const [isStudent, setIsStudent] = useState(false)

  return (
    <div className="tutorial-section">
      <h2>Props (Properties)</h2>
      <p>Props are used to pass data from parent to child components. They are read-only.</p>
      
      <div className="example-card">
        <h3>1. Basic Props</h3>
        <div className="code-example">
          <Greeting name={userName} age={userAge} isStudent={isStudent} />
          <div className="controls">
            <input 
              type="text" 
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Enter name"
            />
            <input 
              type="number" 
              value={userAge}
              onChange={(e) => setUserAge(Number(e.target.value))}
              placeholder="Enter age"
            />
            <label>
              <input 
                type="checkbox" 
                checked={isStudent}
                onChange={(e) => setIsStudent(e.target.checked)}
              />
              Is Student?
            </label>
          </div>
        </div>
      </div>

    </div>
  )
}

export default PropsExample 
