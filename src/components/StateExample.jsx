import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  )
}

function StateExample() {
  const [text, setText] = useState('Hello, world!')
  const [showCounter, setShowCounter] = useState(true)

  return (
    <div className="tutorial-section">
      <h2>State</h2>
      <p>State allows components to create and manage their own data that can change over time.</p>
      <div className="example-card">
        <h3>1. useState Hook</h3>
        <div className="code-example">
          <input value={text} onChange={e => setText(e.target.value)} />
          <p>Current value: {text}</p>
        </div>
      </div>
      <div className="example-card">
        <h3>2. State in Child Components</h3>
        <div className="code-example">
          <button onClick={() => setShowCounter(s => !s)}>
            {showCounter ? 'Hide' : 'Show'} Counter
          </button>
          {showCounter && <Counter />}
        </div>
      </div>
    </div>
  )
}

export default StateExample 
