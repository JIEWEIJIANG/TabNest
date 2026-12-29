
import type { Workspace } from '../types/workspace'

const STORAGE_KEY = 'workspaces'

export async function getWorkspaces(): Promise<Workspace[]> {
  const result = await chrome.storage.local.get(STORAGE_KEY)

  const workspaces = result[STORAGE_KEY]

  return Array.isArray(workspaces)
    ? (workspaces as Workspace[])
    : []
}

export async function saveWorkspace(
  workspace: Workspace
): Promise<void> {
  const workspaces = await getWorkspaces()

  const updatedWorkspaces = [...workspaces, workspace]

  await chrome.storage.local.set({
    [STORAGE_KEY]: updatedWorkspaces,
  })
}

export async function deleteWorkspace(id: string): Promise<void> {
  const workspaces = await getWorkspaces()

  const updatedWorkspaces = workspaces.filter(
    (workspace) => workspace.id !== id
  )

  await chrome.storage.local.set({
    [STORAGE_KEY]: updatedWorkspaces,
  })
}

