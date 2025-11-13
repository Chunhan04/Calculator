import './DebtDisplay.css'

function DebtDisplay({ calculations }) {
  const total = Object.values(calculations).reduce((sum, val) => sum + val, 0)

  const friendsWhoOweYou = Object.entries(calculations)
    .filter(([_, amount]) => amount > 0)
    .sort((a, b) => b[1] - a[1])

  const friendsYouOwe = Object.entries(calculations)
    .filter(([_, amount]) => amount < 0)
    .sort((a, b) => a[1] - b[1])

  return (
    <div className="debt-display">
      <div className="total-summary">
        <h2>Summary</h2>
        <div className={`total-box ${total > 0 ? 'positive' : total < 0 ? 'negative' : 'neutral'}`}>
          <div className="total-label">
            {total > 0 ? 'Total They Owe You' : total < 0 ? 'Total You Owe' : 'Settled'}
          </div>
          <div className="total-amount">
            ${Math.abs(total).toFixed(2)}
          </div>
        </div>
      </div>

      <div className="breakdown">
        {friendsWhoOweYou.length > 0 && (
          <div className="owes-you">
            <h3>People Who Owe You 💵</h3>
            <div className="list">
              {friendsWhoOweYou.map(([friend, amount]) => (
                <div key={friend} className="list-item">
                  <span className="name">{friend}</span>
                  <span className="amount positive">${amount.toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {friendsYouOwe.length > 0 && (
          <div className="you-owe">
            <h3>You Owe 💸</h3>
            <div className="list">
              {friendsYouOwe.map(([friend, amount]) => (
                <div key={friend} className="list-item">
                  <span className="name">{friend}</span>
                  <span className="amount negative">${Math.abs(amount).toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {friendsWhoOweYou.length === 0 && friendsYouOwe.length === 0 && (
          <div className="empty-breakdown">
            <p>All settled!</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default DebtDisplay
