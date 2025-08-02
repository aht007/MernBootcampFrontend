import { useState } from 'react'

function EventHandlingExample() {
  const [inputValue, setInputValue] = useState('')
  const [message, setMessage] = useState('')
  const [count, setCount] = useState(0)

  function handleButtonClick() {
    setMessage('Button was clicked!')
  }

  function handleInputChange(e) {
    setInputValue(e.target.value)
    setMessage('')
  }

  function handleFormSubmit(e) {
    e.preventDefault()
    setMessage(`Form submitted with value: ${inputValue}`)
    setInputValue('')
  }

  return (
    <div className="tutorial-section">
      <h2>Event Handling</h2>
      <p>React uses camelCase for event handlers and passes synthetic events to your functions.</p>
      <div className="example-card">
        <h3>1. Click Events</h3>
        <div className="code-example">
          <button onClick={handleButtonClick}>Click me</button>
          <button onClick={() => setCount(c => c + 1)}>Increment: {count}</button>
        </div>
      </div>
      <div className="example-card">
        <h3>2. Input Change Events</h3>
        <div className="code-example">
          <input value={inputValue} onChange={handleInputChange} placeholder="Type something..." />
        </div>
      </div>
      <div className="example-card">
        <h3>3. Form Submit Events</h3>
        <div className="code-example">
          <form onSubmit={handleFormSubmit}>
            <input value={inputValue} onChange={handleInputChange} placeholder="Enter value" />
            <button type="submit">Submit</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default EventHandlingExample 
