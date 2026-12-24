
import { useState } from 'react'
import './App.css'
import { getCurrentTabs } from './services/tabService'
import type { SavedTab } from './types/workspace'

function App() {
  const [currentTabs, setCurrentTabs] = useState<SavedTab[]>([])
  const [status, setStatus] = useState('')

  async function handleReadTabs() {
    try {
      setStatus('Reading current tabs...')

      const tabs = await getCurrentTabs()

      setCurrentTabs(tabs)
      setStatus(`Successfully read ${tabs.length} tabs.`)
    } catch (error) {
      console.error('Failed to read current tabs:', error)
      setStatus('Unable to read tabs. Please try again.')
    }
  }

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
          <h1>Your workspace, organized.</h1>
          <p>Save your tabs and pick up where you left off.</p>
        </div>

        <button className="save-button" onClick={handleReadTabs}>
          + Test Current Tabs
        </button>

        {status && <p>{status}</p>}
      </section>

      {/* Current Tabs Test Results */}
      {currentTabs.length > 0 && (
        <section className="tabs-result-section">
          <h2>Current Browser Tabs</h2>

          <ul>
            {currentTabs.map((tab, index) => (
              <li key={`${tab.url}-${index}`}>
                <strong>{tab.title}</strong>
                <p>{tab.url}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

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
