import React, { useState } from 'react'

const EditorListPage = ({ editors }) => {
  const [selectedEditor, setSelectedEditor] = useState(null)
  const [paymentAmount, setPaymentAmount] = useState('')

  const handleReachOut = (editor) => {
    setSelectedEditor(editor)
    setPaymentAmount('')
  }

  const handlePayment = () => {
    if (paymentAmount && selectedEditor) {
      alert(`Payment of $${paymentAmount} processed for ${selectedEditor.name}!`)
      setSelectedEditor(null)
      setPaymentAmount('')
    } else {
      alert('payment Successfully...! ')
    }
  }

  return (
    <div className="editor-list-page">
      <h2>Available Editors</h2>
      
      {selectedEditor && (
        <div className="payment-modal">
          <div className="payment-content">
            <h3>Hire {selectedEditor.name}</h3>
            <p><strong>Charges:</strong> {selectedEditor.charges}</p>
            <p><strong>Experience:</strong> {selectedEditor.experience} years</p>
            <p><strong>Specialty:</strong> {selectedEditor.specialty}</p>
            
            <div className="payment-input">
              <label>Enter Payment Amount ($):</label>
              <input
                type="number"
                value={paymentAmount}
                onChange={(e) => setPaymentAmount(e.target.value)}
                placeholder={selectedEditor.charges}
              />
            </div>
            
            <div className="payment-actions">
              <button onClick={handlePayment} className="pay-btn">
                Pay Now
              </button>
              <button 
                onClick={() => setSelectedEditor(null)} 
                className="cancel-btn"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {editors.length === 0 ? (
        <div className="no-editors">
          <p>No editors available. Please add some editors first.</p>
        </div>
      ) : (
        <div className="editors-grid">
          {editors.map(editor => (
            <div key={editor.id} className="editor-card">
              <h3>{editor.name}</h3>
              <p><strong>Specialty:</strong> {editor.specialty}</p>
              <p><strong>Experience:</strong> {editor.experience} years</p>
              <p><strong>Charges:</strong> {editor.charges}</p>
              {editor.bio && <p><strong>Bio:</strong> {editor.bio}</p>}
              {editor.email && <p><strong>Email:</strong> {editor.email}</p>}
              
              <button 
                onClick={() => handleReachOut(editor)}
                className="reach-out-btn"
              >
                Reach Out & Pay
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default EditorListPage