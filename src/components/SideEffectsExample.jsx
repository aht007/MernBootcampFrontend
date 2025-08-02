import { useState, useEffect } from 'react'

function SideEffectsExample() {
  const [joke, setJoke] = useState('')
  const [showTimer, setShowTimer] = useState(false)

  useEffect(() => {
    fetch('https://official-joke-api.appspot.com/random_joke')
      .then(res => res.json())
      .then(data => setJoke(`${data.setup} - ${data.punchline}`))
  }, [])

  return (
    <div className="tutorial-section">
      <h2>Side Effects (useEffect)</h2>
      <p>useEffect lets you perform side effects in function components, like data fetching, subscriptions, or manual DOM updates.</p>
      <div className="example-card">
        <h3>1. Data Fetching</h3>
        <div className="code-example">
          <p>Random joke: {joke || 'Loading...'}</p>
        </div>
      </div>
    </div>
  )
}

export default SideEffectsExample 
