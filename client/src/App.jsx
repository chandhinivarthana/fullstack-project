import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [users, setUsers] = useState([])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const API = 'http://localhost:5000/api/users'

  // Fetch users on load

  const fetchUsers = async () => {
    const res = await axios.get(API)
    setUsers(res.data)
  }
  useEffect(() => {
    const loadUsers = async () => {
      await fetchUsers()
    }
    loadUsers()
  }, [])

  const addUser = async () => {
    if (!name || !email) return alert('Fill all fields!')
    await axios.post(API, { name, email })
    setName('')
    setEmail('')
    fetchUsers()
  }

  const deleteUser = async (id) => {
    await axios.delete(`${API}/${id}`)
    fetchUsers()
  }

  return (
    <div className="container">
      <h1>Full-Stack User App</h1>

      <div className="form">
        <input
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button onClick={addUser}>Add User</button>
      </div>

      <h2>Users from Database:</h2>
      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        users.map((user) => (
          <div className="user-card" key={user._id}>
            <span>{user.name} — {user.email}</span>
            <button onClick={() => deleteUser(user._id)}>Delete</button>
          </div>
        ))
      )}
    </div>
  )
}

export default App