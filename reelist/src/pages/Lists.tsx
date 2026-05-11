import { useEffect, useMemo, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { motion, AnimatePresence } from "framer-motion"
import {
  DndContext,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core"
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable"
import { Plus, Trash2 } from "lucide-react"
import { useListsStore } from "@/store/lists"
import { getMoviesByIds } from "@/api/movies"
import { DraggableListItem } from "@/components/list/DraggableListItem"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { cn } from "@/lib/utils"

export function Lists() {
  const { lists, ensureDefaults, reorderList, removeFromList, createList, deleteList } =
    useListsStore()
  const [activeId, setActiveId] = useState<string | null>(null)
  const [newListName, setNewListName] = useState("")
  const [showCreate, setShowCreate] = useState(false)

  useEffect(() => {
    ensureDefaults()
  }, [ensureDefaults])

  useEffect(() => {
    if (!activeId && lists.length > 0) {
      setActiveId(lists[0].id)
    }
  }, [activeId, lists])

  const active = lists.find((l) => l.id === activeId)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  const { data: movies } = useQuery({
    queryKey: ["list-movies", activeId, active?.movieIds.join(",")],
    queryFn: () => getMoviesByIds(active?.movieIds ?? []),
    enabled: !!active,
  })

  // Keep order in sync with the list
  const orderedMovies = useMemo(() => {
    if (!movies || !active) return []
    const map = new Map(movies.map((m) => [m.id, m]))
    return active.movieIds.map((id) => map.get(id)).filter((m): m is NonNullable<typeof m> => !!m)
  }, [movies, active])

  const handleDragEnd = (event: DragEndEvent) => {
    const { active: dragActive, over } = event
    if (!over || dragActive.id === over.id || !activeId) return
    const oldIdx = orderedMovies.findIndex((m) => m.id === dragActive.id)
    const newIdx = orderedMovies.findIndex((m) => m.id === over.id)
    if (oldIdx < 0 || newIdx < 0) return
    const next = arrayMove(orderedMovies, oldIdx, newIdx).map((m) => m.id)
    reorderList(activeId, next)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <header className="space-y-3">
        <p className="text-xs uppercase tracking-[0.28em] text-[var(--color-ember-300)] font-mono">
          Your collection
        </p>
        <h1 className="font-display text-5xl md:text-6xl text-[var(--color-ink-50)] leading-[0.95] tracking-tight">
          The lists you keep.
        </h1>
        <p className="text-[var(--color-ink-200)] max-w-xl">
          Drag to reorder. Pin your top ten. Save the ones you'll get to
          eventually. Everything saves to your browser.
        </p>
      </header>

      {/* Tabs */}
      <div className="flex items-center gap-2 flex-wrap border-b border-[var(--color-border)] pb-1">
        {lists.map((l) => (
          <button
            key={l.id}
            onClick={() => setActiveId(l.id)}
            className={cn(
              "px-4 py-2 text-sm rounded-t-lg transition-all relative",
              activeId === l.id
                ? "text-[var(--color-ink-50)]"
                : "text-[var(--color-ink-300)] hover:text-[var(--color-ink-100)]"
            )}
          >
            {l.name}
            <span className="ml-2 text-xs text-[var(--color-ink-400)] font-mono">
              {l.movieIds.length}
            </span>
            {activeId === l.id && (
              <motion.div
                layoutId="active-tab"
                className="absolute bottom-[-5px] left-0 right-0 h-[2px] bg-[var(--color-ember-400)]"
                transition={{ type: "spring", duration: 0.4 }}
              />
            )}
          </button>
        ))}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowCreate((s) => !s)}
        >
          <Plus className="w-3.5 h-3.5" /> New list
        </Button>
      </div>

      <AnimatePresence>
        {showCreate && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="flex gap-2 items-center">
              <Input
                placeholder="My Top 10 of 2025"
                value={newListName}
                onChange={(e) => setNewListName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && newListName.trim()) {
                    const id = createList(newListName.trim())
                    setNewListName("")
                    setShowCreate(false)
                    setActiveId(id)
                  }
                }}
                autoFocus
              />
              <Button
                onClick={() => {
                  if (!newListName.trim()) return
                  const id = createList(newListName.trim())
                  setNewListName("")
                  setShowCreate(false)
                  setActiveId(id)
                }}
              >
                Create
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* List content */}
      {active && (
        <div className="space-y-3">
          {orderedMovies.length === 0 ? (
            <EmptyList listName={active.name} />
          ) : (
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={orderedMovies.map((m) => m.id)}
                strategy={verticalListSortingStrategy}
              >
                <AnimatePresence>
                  {orderedMovies.map((m, i) => (
                    <motion.div
                      key={m.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.25 }}
                    >
                      <DraggableListItem
                        movie={m}
                        position={i + 1}
                        onRemove={() => removeFromList(active.id, m.id)}
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </SortableContext>
            </DndContext>
          )}

          {!active.isDefault && (
            <div className="pt-6">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  deleteList(active.id)
                  setActiveId(lists[0]?.id ?? null)
                }}
                className="text-[var(--color-ink-400)] hover:text-[var(--color-ember-400)]"
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete this list
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function EmptyList({ listName }: { listName: string }) {
  return (
    <div className="text-center py-20 space-y-3 rounded-2xl border border-dashed border-[var(--color-border-strong)]">
      <p className="font-display text-2xl text-[var(--color-ink-200)]">
        "{listName}" is empty.
      </p>
      <p className="text-sm text-[var(--color-ink-400)]">
        Browse films and add them from any movie's page.
      </p>
    </div>
  )
}
