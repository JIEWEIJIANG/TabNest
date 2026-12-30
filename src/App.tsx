
import { useEffect, useState } from 'react'
import './App.css'

import { getCurrentTabs } from './services/tabService'
import {
  getWorkspaces,
  saveWorkspace,
  deleteWorkspace,
} from './services/workspaceService'

import type { Workspace } from './types/workspace'

function App() {
  const [workspaces, setWorkspaces] = useState<Workspace[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [workspaceName, setWorkspaceName] = useState('')
  const [isNaming, setIsNaming] = useState(false)
  const [status, setStatus] = useState('')

  useEffect(() => {
    async function loadWorkspaces() {
      try {
        const savedWorkspaces = await getWorkspaces()
        setWorkspaces(savedWorkspaces)
      } catch (error) {
        console.error('Failed to load workspaces:', error)
        setStatus('Unable to load workspaces.')
      }
    }

    loadWorkspaces()
  }, [])

  async function handleSaveWorkspace() {
    const name = workspaceName.trim()

    if (!name) {
      setStatus('Please enter a workspace name.')
      return
    }

    try {
      setStatus('Saving workspace...')

      const tabs = await getCurrentTabs()

      const newWorkspace: Workspace = {
        id: crypto.randomUUID(),
        name,
        createdAt: new Date().toISOString(),
        tabs,
      }

      await saveWorkspace(newWorkspace)

      const updatedWorkspaces = await getWorkspaces()
      setWorkspaces(updatedWorkspaces)

      setWorkspaceName('')
      setIsNaming(false)
      setStatus(`Workspace "${name}" saved successfully.`)
    } catch (error) {
      console.error('Failed to save workspace:', error)
      setStatus('Unable to save workspace. Please try again.')
    }
  }

  async function handleDeleteWorkspace(id: string) {
  const confirmed = window.confirm(
    'Are you sure you want to delete this workspace?'
  )

  if (!confirmed) {
    return
  }

  try {
    await deleteWorkspace(id)

    const updatedWorkspaces = await getWorkspaces()
    setWorkspaces(updatedWorkspaces)

    setStatus('Workspace deleted successfully.')
  } catch (error) {
    console.error('Failed to delete workspace:', error)
    setStatus('Unable to delete workspace. Please try again.')
  }
}

const filteredWorkspaces = workspaces.filter((workspace) =>
  workspace.name
    .toLowerCase()
    .includes(searchQuery.trim().toLowerCase())
)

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

        {!isNaming ? (
          <button
            className="save-button"
            onClick={() => {
              setIsNaming(true)
              setStatus('')
            }}
          >
            + Save Current Tabs
          </button>
        ) : (
          <div>
            <input
              type="text"
              placeholder="Enter workspace name..."
              value={workspaceName}
              onChange={(event) => setWorkspaceName(event.target.value)}
              maxLength={50}
            />

            <button
              className="save-button"
              onClick={handleSaveWorkspace}
            >
              Save Workspace
            </button>

            <button
              onClick={() => {
                setIsNaming(false)
                setWorkspaceName('')
                setStatus('')
              }}
            >
              Cancel
            </button>
          </div>
        )}

        {status && <p>{status}</p>}
      </section>

      {/* Search */}
      <section className="search-section">
        <input
          type="text"
          placeholder="Search workspace..."
          aria-label="Search Workspace"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
        />
      </section>

      {/* Workspace List */}
      <section className="workspace-section">
        <div className="section-heading">
          <h2>Your Workspaces</h2>
          <span>{workspaces.length} Workspaces</span>
        </div>

        {workspaces.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">▤</div>
            <h3>No workspaces yet</h3>
            <p>
              Save your current tabs to create your first workspace.
            </p>
          </div>
        ) : filteredWorkspaces.length === 0 ? (
          <div className="empty-state">
            <h3>No matching workspaces</h3>
            <p>Try another workspace name.</p>
          </div>
        ) : (
          <div className="workspace-list">
            {filteredWorkspaces.map((workspace) => (
              <div className="workspace-card" key={workspace.id}>
                <div>
                  <h3>{workspace.name}</h3>
                  <p>{workspace.tabs.length} tabs</p>
                </div>

              <button
                className="delete-button"
                onClick={() => handleDeleteWorkspace(workspace.id)}
                aria-label={`Delete ${workspace.name}`}
              >
              Delete
              </button>
            </div>
          ))}
        </div>
        )}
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
