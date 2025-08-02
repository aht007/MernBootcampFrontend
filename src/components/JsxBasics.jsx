import { useState } from 'react'

function JsxBasics() {
  const [userName, setUserName] = useState('React Developer')
  const [isHighlighted, setIsHighlighted] = useState(false)
  
  // JavaScript expressions in JSX
  const currentTime = new Date().toLocaleTimeString()
  const randomNumber = Math.floor(Math.random() * 100)
  
  // JSX with conditional styling
  const dynamicStyle = {
    color: isHighlighted ? 'red' : 'blue',
    fontSize: '18px',
    fontWeight: isHighlighted ? 'bold' : 'normal'
  }

  return (
    <div className="tutorial-section">
      <h2>JSX Basics</h2>
      <p>JSX (JavaScript XML) allows you to write HTML-like code in JavaScript.</p>
      
      <div className="example-card">
        <h3>1. Basic JSX Elements</h3>
        <div className="code-example">
          <p>This is a paragraph with <strong>bold text</strong> and <em>italic text</em>.</p>
          <p>Current time: {currentTime}</p>
          <p>Random number: {randomNumber}</p>
        </div>
      </div>

      <div className="example-card">
        <h3>2. JavaScript Expressions in JSX</h3>
        <div className="code-example">
          <p>Hello, {userName}!</p>
          <input 
            type="text" 
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            placeholder="Enter your name"
          />
          <p>Name length: {userName.length} characters</p>
        </div>
      </div>

      <div className="example-card">
        <h3>3. JSX Attributes and Styling</h3>
        <div className="code-example">
          <button 
            className={`style-button ${isHighlighted ? 'highlighted' : ''}`}
            onClick={() => setIsHighlighted(!isHighlighted)}
            style={dynamicStyle}
          >
            Click to toggle style
          </button>
          <p style={{ color: 'green', fontSize: '16px' }}>
            This text has inline styles
          </p>
        </div>
      </div>

      <div className="example-card">
        <h3>4. JSX Fragments</h3>
        <div className="code-example">
          {/* Using React Fragment to group elements without extra DOM node */}
          <>
            <p>First paragraph</p>
            <p>Second paragraph</p>
            <p>Third paragraph</p>
          </>
        </div>
      </div>

    </div>
  )
}

export default JsxBasics 
