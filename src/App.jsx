import { useState, useEffect } from 'react'
import './App.css'
import FriendAdder from './components/FriendAdder'
import Calculator from './components/Calculator'

function App() {
  const [friends, setFriends] = useState([])
  const [calculations, setCalculations] = useState({})
  const [history, setHistory] = useState({})

  // Load data from localStorage on mount
  useEffect(() => {
    const savedFriends = localStorage.getItem('friends')
    const savedCalculations = localStorage.getItem('calculations')
    const savedHistory = localStorage.getItem('history')

    if (savedFriends) setFriends(JSON.parse(savedFriends))
    if (savedCalculations) setCalculations(JSON.parse(savedCalculations))
    if (savedHistory) setHistory(JSON.parse(savedHistory))
  }, [])

  // Save friends to localStorage
  useEffect(() => {
    localStorage.setItem('friends', JSON.stringify(friends))
  }, [friends])

  // Save calculations to localStorage
  useEffect(() => {
    localStorage.setItem('calculations', JSON.stringify(calculations))
  }, [calculations])

  // Save history to localStorage
  useEffect(() => {
    localStorage.setItem('history', JSON.stringify(history))
  }, [history])

  const addFriend = (name) => {
    if (!friends.includes(name) && name.trim()) {
      setFriends([...friends, name])
      setCalculations({ ...calculations, [name]: 0 })
      setHistory({ ...history, [name]: [] })
    }
  }

  const removeFriend = (name) => {
    setFriends(friends.filter(f => f !== name))
    const newCalculations = { ...calculations }
    delete newCalculations[name]
    setCalculations(newCalculations)
    const newHistory = { ...history }
    delete newHistory[name]
    setHistory(newHistory)
  }

  const resetFriend = (name) => {
    setCalculations({ ...calculations, [name]: 0 })
    setHistory({ ...history, [name]: [] })
  }

  const updateCalculation = (name, value, operation, operand, description) => {
    setCalculations({ ...calculations, [name]: value })
    // Add to history
    if (operand !== undefined && operation) {
      const newHistory = { ...history }
      if (!newHistory[name]) newHistory[name] = []
      newHistory[name] = [...newHistory[name], { amount: operand, operation, label: name, description }]
      setHistory(newHistory)
    }
  }

  const resetAll = () => {
    setFriends([])
    setCalculations({})
    setHistory({})
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>💰 Debt Calculator</h1>
        <p>Track who owes you and who you owe</p>
      </header>

      <div className="app-container">
        <div className="left-panel">
          <FriendAdder onAddFriend={addFriend} />

          {friends.length > 0 && (
            <div className="actions">
              <button onClick={resetAll} className="btn-reset">
                Reset All
              </button>
            </div>
          )}
        </div>

        <div className="calculators-container">
          {friends.map(friend => (
            <Calculator
              key={friend}
              friendName={friend}
              value={calculations[friend] || 0}
              onUpdate={(value, operation, operand, description) => updateCalculation(friend, value, operation, operand, description)}
              onRemove={() => removeFriend(friend)}
              onReset={() => resetFriend(friend)}
              history={history[friend] || []}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default App
