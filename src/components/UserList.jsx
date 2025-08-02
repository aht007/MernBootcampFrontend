import { useState, useEffect } from 'react'
import axios from 'axios'

const UserList = ({ onEditUser, refreshTrigger }) => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchUsers = async () => {
    try {
      setLoading(true)
      const response = await axios.get('http://localhost:4000/api/users')
      setUsers(response.data.data)
      setError('')
    } catch (err) {
      setError('Failed to fetch users')
      console.error('Error fetching users:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [refreshTrigger])

  const handleDelete = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) {
      return
    }

    try {
      await axios.delete(`http://localhost:4000/api/users/${userId}`)
      setUsers(users.filter(user => user._id !== userId))
    } catch (err) {
      setError('Failed to delete user')
      console.error('Error deleting user:', err)
    }
  }

  if (loading) {
    return <div className="loading">Loading users...</div>
  }

  if (error) {
    return <div className="error-message">{error}</div>
  }

  return (
    <div className="user-list">
      <h2>Users ({users.length})</h2>
      
      {users.length === 0 ? (
        <p className="no-users">No users found. Add a new user to get started!</p>
      ) : (
        <div className="users-grid">
          {users.map(user => (
            <div key={user._id} className="user-card">
              <div className="user-info">
                <h3>{user.fullName}</h3>
                <p><strong>Email:</strong> {user.email}</p>
                {user.age && <p><strong>Age:</strong> {user.age}</p>}
                <p><strong>Role:</strong> <span className={`role-badge role-${user.role}`}>{user.role}</span></p>
                <p><strong>Status:</strong> <span className={`status-badge ${user.isActive ? 'active' : 'inactive'}`}>{user.isActive ? 'Active' : 'Inactive'}</span></p>
              </div>
              
              <div className="user-actions">
                <button 
                  className="edit-btn"
                  onClick={() => onEditUser(user)}
                >
                  Edit
                </button>
                <button 
                  className="delete-btn"
                  onClick={() => handleDelete(user._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default UserList 
