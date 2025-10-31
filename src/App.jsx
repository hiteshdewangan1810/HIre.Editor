import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import AddEditor from './pages/AddEditor'
import EditorListPage from './pages/EditorListPage'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [editors, setEditors] = useState([])

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [currentPage])

  const addEditor = (editorData) => {
    const newEditor = {
      id: Date.now(),
      ...editorData
    }
    setEditors([...editors, newEditor])
    setCurrentPage('editor-list')
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home setCurrentPage={setCurrentPage} />
      case 'add-editor':
        return <AddEditor onAddEditor={addEditor} />
      case 'editor-list':
        return <EditorListPage editors={editors} />
      default:
        return <Home setCurrentPage={setCurrentPage} />
    }
  }

  return (
    <div className="App">
      <Navbar setCurrentPage={setCurrentPage} currentPage={currentPage} />
      <main className="container">
        {renderPage()}
      </main>
    </div>
  )
}

export default App