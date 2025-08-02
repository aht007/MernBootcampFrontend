import { useState } from 'react'

function FormHandlingExample() {
  const [form, setForm] = useState({ name: '', email: '' })
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
    setSubmitted(false)
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="tutorial-section">
      <h2>Form Handling</h2>
      <p>React uses controlled components for form inputs, where the value is managed by state.</p>
      <div className="example-card">
        <h3>1. Controlled Components</h3>
        <div className="code-example">
          <form onSubmit={handleSubmit}>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
            <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
            <button type="submit">Submit</button>
          </form>
        </div>
      </div>
      <div className="example-card">
        <h3>2. Form Submission</h3>
        <div className="code-example">
          {submitted && (
            <div>
              <p>Form submitted!</p>
              <p>Name: {form.name}</p>
              <p>Email: {form.email}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default FormHandlingExample 
