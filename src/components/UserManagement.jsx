import { useState } from 'react'
import UserForm from './UserForm'
import UserList from './UserList'

const UserManagement = () => {
  const [showForm, setShowForm] = useState(false)
  const [editingUser, setEditingUser] = useState(null)
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const handleAddUser = () => {
    setEditingUser(null)
    setShowForm(true)
  }

  const handleEditUser = (user) => {
    setEditingUser(user)
    setShowForm(true)
  }

  const handleUserSaved = () => {
    setShowForm(false)
    setEditingUser(null)
    setRefreshTrigger(prev => prev + 1)
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingUser(null)
  }

  return (
    <div className="user-management">
      <div className="header">
        <h1>User Management</h1>
        <p>Manage users with full CRUD operations</p>
      </div>

      <div className="actions">
        <button 
          className="add-user-btn"
          onClick={handleAddUser}
        >
          Add New User
        </button>
      </div>

      {showForm ? (
        <div className="form-section">
          <UserForm
            user={editingUser}
            onUserSaved={handleUserSaved}
            onCancel={handleCancel}
          />
        </div>
      ) : (
        <div className="list-section">
          <UserList
            onEditUser={handleEditUser}
            refreshTrigger={refreshTrigger}
          />
        </div>
      )}
    </div>
  )
}

export default UserManagement 
