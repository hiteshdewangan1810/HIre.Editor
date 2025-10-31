import React from 'react'

const Navbar = ({ setCurrentPage }) => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <h2>Hire.Editor</h2>
        </div>
        <ul className="nav-menu">
          <li className="nav-item">
            <button 
              className="nav-link"
              onClick={() => setCurrentPage('home')}
            >
              Home
            </button>
          </li>
          <li className="nav-item">
            <button 
              className="nav-link"
              onClick={() => setCurrentPage('add-editor')}
            >
              Add Editor
            </button>
          </li>
          <li className="nav-item">
            <button 
              className="nav-link"
              onClick={() => setCurrentPage('editor-list')}
            >
              Editor List
            </button>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar