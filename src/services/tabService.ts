import type { SavedTab } from '../types/workspace'

export async function getCurrentTabs(): Promise<SavedTab[]> {
  const tabs = await chrome.tabs.query({
    currentWindow: true,
  })

  return tabs
    .filter((tab) => tab.url)
    .map((tab) => ({
      title: tab.title || 'Untitled',
      url: tab.url!,
      ...(tab.favIconUrl ? { favIconUrl: tab.favIconUrl } : {}),
    }))
}