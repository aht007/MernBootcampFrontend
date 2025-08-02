import { useState } from 'react'

function ConditionalRenderingExample() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  return (
    <div className="tutorial-section">
      <h2>Conditional Rendering</h2>
      <p>React lets you render different UI based on conditions using JavaScript expressions.</p>
      <div className="example-card">
        <h3>Ternary Operator</h3>
        <div className="code-example">
          <button onClick={() => setIsLoggedIn(l => !l)}>
            {isLoggedIn ? 'Log out' : 'Log in'}
          </button>
          <p>{isLoggedIn ? 'Welcome back!' : 'Please log in.'}</p>
        </div>
      </div>
    </div>
  )
}

export default ConditionalRenderingExample 
