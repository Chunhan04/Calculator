import { useState } from 'react'
import './Calculator.css'

function Calculator({ friendName, value, onUpdate, onRemove, onReset, history }) {
  const [input, setInput] = useState('')
  const [description, setDescription] = useState('')

  const handleOperation = (operator) => {
    if (!input) return

    const num = parseFloat(input)
    let result = value

    switch (operator) {
      case '+':
        result = value + num
        break
      case '-':
        result = value - num
        break
      case '*':
        result = value * num
        break
      case '/':
        if (num !== 0) {
          result = value / num
        } else {
          alert('Cannot divide by zero')
          setInput('')
          return
        }
        break
      default:
        break
    }

    const finalResult = Math.round(result * 100) / 100 // Round to 2 decimal places
    onUpdate(finalResult, operator, num, description) // Pass operation, operand, and description
    setInput('')
    setDescription('')
  }

  const handleReset = () => {
    onReset()
    setInput('')
  }

  const handleDelete = () => {
    setInput('')
  }

  const getStatusColor = () => {
    if (value > 0) return 'owes'
    if (value < 0) return 'owed'
    return 'even'
  }

  const generateCopyText = () => {
    // Filter out multiply and divide operations
    const filteredHistory = history.filter(item => item.operation === '+' || item.operation === '-')

    if (filteredHistory.length === 0) return ''

    let text = `${friendName}: `
    text += filteredHistory.map((item, idx) => {
      let str = `${item.amount.toFixed(2)}`
      if (item.description) {
        str += ` (${item.description})`
      }
      return str
    }).join(` ${filteredHistory[0].operation} `)

    text += ` = $${value.toFixed(2)}`
    return text
  }

  const handleCopy = () => {
    const copyText = generateCopyText()
    if (copyText) {
      navigator.clipboard.writeText(copyText)
      alert('Calculation copied to clipboard!')
    }
  }

  return (
    <div className={`calculator ${getStatusColor()}`}>
      <div className="calculator-header">
        <h3>{friendName}</h3>
        <div className="header-buttons">
          <button onClick={handleCopy} className="btn-copy" title="Copy calculation">
            Copy
          </button>
          <button onClick={onRemove} className="btn-remove" title="Remove friend">
            ✕
          </button>
        </div>
      </div>

      <div className="display">
        <div className="calculation-display">
          {history.length === 0 ? (
            <div className="no-history">Start adding amounts</div>
          ) : (
            <div className="history-formula">
              {history.map((item, idx) => (
                <span key={idx}>
                  {idx > 0 && ` ${item.operation} `}
                  <span className="history-amount">
                    {item.amount.toFixed(2)}
                    {item.description && <span className="description">({item.description})</span>}
                  </span>
                </span>
              ))}
              <span className="equals"> = </span>
              <span className="result">${value.toFixed(2)}</span>
            </div>
          )}
        </div>
        <div className="status-row">
          {value > 0 && <span className="status owes-text">Owes you</span>}
          {value < 0 && <span className="status owed-text">You owe</span>}
          {value === 0 && <span className="status even-text">Settled</span>}
        </div>
      </div>

      <div className="input-section">
        <input
          type="number"
          placeholder="Enter amount"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="amount-input"
          step="0.01"
        />
        <input
          type="text"
          placeholder="Description (e.g., Starbucks)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="description-input"
        />
      </div>

      <div className="button-grid">
        <button onClick={() => handleOperation('+')} className="btn-op btn-add">
          + Add
        </button>
        <button onClick={() => handleOperation('-')} className="btn-op btn-sub">
          - Subtract
        </button>
        <button onClick={() => handleOperation('*')} className="btn-op btn-mul">
          × Multiply
        </button>
        <button onClick={() => handleOperation('/')} className="btn-op btn-div">
          ÷ Divide
        </button>
      </div>

      <div className="action-buttons">
        <button onClick={handleDelete} className="btn-action btn-delete">
          Delete
        </button>
        <button onClick={handleReset} className="btn-action btn-reset">
          Reset
        </button>
      </div>
    </div>
  )
}

export default Calculator
