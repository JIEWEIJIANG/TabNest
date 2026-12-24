export interface SavedTab {
    title: string
    url: string
    favIconUrl?: string
}

export  interface Workspace {
    id: string
    name: string
    createdAt: string
    tabs: SavedTab[]
}