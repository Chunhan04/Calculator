import { useState } from 'react'
import './FriendAdder.css'

function FriendAdder({ onAddFriend }) {
  const [name, setName] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (name.trim()) {
      onAddFriend(name)
      setName('')
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit(e)
    }
  }

  return (
    <div className="friend-adder">
      <h2>Add Friend</h2>
      <form onSubmit={handleSubmit} className="add-form">
        <input
          type="text"
          placeholder="Enter friend's name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyPress={handleKeyPress}
          autoFocus
        />
        <button type="submit" className="btn-primary">
          Add Friend
        </button>
      </form>
    </div>
  )
}

export default FriendAdder
