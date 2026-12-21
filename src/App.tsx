import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="brand">
          <div className="brand-coin">T</div>
          <span>TabNest</span>
        </div>

        <button className="setting-button" aria-label="Setting">
          ⚙
        </button>
      </header>

      {/* Save Workspace */}
      <section className="save-section">
        <div>
          <h1>Your worksapce, organized.</h1>
          <p>Save your tabs and pick up where you left off.</p>
        </div>
        
        <button className="save-button">
          + Save Current Tabs
        </button>        
      </section>

      {/* Search */}
      <section className="search-section">
        <input
         type="text"
         placeholder="Search workspace..."
         aria-label="Search Workspace"
        />
      </section>

      {/* Workspace List */}
      <section className="workspace-section">
        <div className="section-heading">
          <h2>Your Workspaces</h2>
          <span>0 Workspaces</span>
        </div>

        <div className="empty-state">
          <div className="empty-icon">▤</div>
          <h3>No workspaces yet</h3>
          <p>
            Save your current tabs to create your first workspace.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="app-footer">
        <span>TabNest</span>
        <span>Version 1.0.0</span>
      </footer>
    </main>
  )
}

export default App
