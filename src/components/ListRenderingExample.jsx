import { useState } from 'react'

function ListRenderingExample() {
  const [fruits, setFruits] = useState([
    { id: 1, name: 'Apple' },
    { id: 2, name: 'Banana' },
    { id: 3, name: 'Cherry' },
  ])
  const [input, setInput] = useState('')

  function addFruit(e) {
    e.preventDefault()
    if (input.trim()) {
      setFruits([...fruits, { id: Date.now(), name: input }])
      setInput('')
    }
  }

  return (
    <div className="tutorial-section">
      <h2>List Rendering</h2>
      <p>Render lists in React using map and provide a unique key for each item.</p>
      <div className="example-card">
        <h3>1. Rendering Lists</h3>
        <div className="code-example">
          <ul>
            {fruits.map(fruit => (
              <li key={fruit.id}>{fruit.name}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="example-card">
        <h3>2. Adding Items to a List</h3>
        <div className="code-example">
          <form onSubmit={addFruit}>
            <input value={input} onChange={e => setInput(e.target.value)} placeholder="Add fruit" />
            <button type="submit">Add</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default ListRenderingExample 
