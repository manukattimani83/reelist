import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { MovieList } from "@/types/user"

type ListsState = {
  lists: MovieList[]
  ensureDefaults: () => void
  addToList: (listId: string, movieId: string) => void
  removeFromList: (listId: string, movieId: string) => void
  reorderList: (listId: string, movieIds: string[]) => void
  createList: (name: string, description?: string) => string
  deleteList: (listId: string) => void
  isInList: (listId: string, movieId: string) => boolean
}

const DEFAULTS: Omit<MovieList, "id" | "userId" | "createdAt">[] = [
  { name: "Watching", isDefault: true, kind: "watching", movieIds: [] },
  { name: "Watched", isDefault: true, kind: "watched", movieIds: [] },
  { name: "Wishlist", isDefault: true, kind: "wishlist", movieIds: [] },
]

export const useListsStore = create<ListsState>()(
  persist(
    (set, get) => ({
      lists: [],

      ensureDefaults: () => {
        const existing = get().lists
        const hasDefaults = DEFAULTS.every((d) =>
          existing.some((l) => l.kind === d.kind)
        )
        if (hasDefaults) return
        const missing = DEFAULTS.filter(
          (d) => !existing.some((l) => l.kind === d.kind)
        )
        const newLists: MovieList[] = missing.map((d) => ({
          ...d,
          id: crypto.randomUUID(),
          userId: "local",
          createdAt: new Date().toISOString(),
        }))
        set({ lists: [...existing, ...newLists] })
      },

      addToList: (listId, movieId) =>
        set((s) => ({
          lists: s.lists.map((l) =>
            l.id === listId && !l.movieIds.includes(movieId)
              ? { ...l, movieIds: [...l.movieIds, movieId] }
              : l
          ),
        })),

      removeFromList: (listId, movieId) =>
        set((s) => ({
          lists: s.lists.map((l) =>
            l.id === listId
              ? { ...l, movieIds: l.movieIds.filter((id) => id !== movieId) }
              : l
          ),
        })),

      reorderList: (listId, movieIds) =>
        set((s) => ({
          lists: s.lists.map((l) =>
            l.id === listId ? { ...l, movieIds } : l
          ),
        })),

      createList: (name, description) => {
        const id = crypto.randomUUID()
        const list: MovieList = {
          id,
          userId: "local",
          name,
          description,
          isDefault: false,
          kind: "custom",
          movieIds: [],
          createdAt: new Date().toISOString(),
        }
        set((s) => ({ lists: [...s.lists, list] }))
        return id
      },

      deleteList: (listId) =>
        set((s) => ({
          lists: s.lists.filter((l) => l.id !== listId || l.isDefault),
        })),

      isInList: (listId, movieId) => {
        const list = get().lists.find((l) => l.id === listId)
        return list ? list.movieIds.includes(movieId) : false
      },
    }),
    { name: "reelist-lists-v1" }
  )
)
