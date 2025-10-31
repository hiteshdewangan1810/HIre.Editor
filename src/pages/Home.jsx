import React from 'react'

const Home = ({ setCurrentPage }) => {
  return (
    <div className="home-page">
      <div className="hero-section">
        <h1>Welcome to Hire.Editor</h1>
        <p>Your platform to connect with professional editors</p>

        <div className="action-buttons">
          <button
            className="home-btn editor-list-btn"
            onClick={() => setCurrentPage('editor-list')}
          >
            Browse Editor List
          </button>

          <button
            className="home-btn add-editor-btn"
            onClick={() => setCurrentPage('add-editor')}
          >
            Add New Editor
          </button>
        </div>


      </div>
    </div>
  )
}

export default Home