import { create } from "zustand";

export interface Note {
  id: string;
  title: string;
  content: string;
  tags: string[];
  category?: string | null;
  archived: boolean;
  createdAt: Date;
  updatedAt: Date;
  coverImage?: string;
  shareId?: string | null;
  aiSummary?: string | null;
  aiActionItems?: string | null;
}

export type ViewType = "all" | "archived" | "tags" | "insights";

interface WorkspaceState {
  notes: Note[];
  activeNoteId: string | null;
  activeView: ViewType;
  selectedTag: string | null;
  searchQuery: string;
  isLoading: boolean;
  // Actions
  loadNotes: () => Promise<void>;
  setActiveNote: (id: string | null) => void;
  setActiveView: (view: ViewType) => void;
  setSelectedTag: (tag: string | null) => void;
  setSearchQuery: (query: string) => void;
  addNote: () => Promise<void>;
  updateNote: (id: string, updates: Partial<Note>) => void;
  persistNote: (id: string) => Promise<void>;
  deleteNote: (id: string) => Promise<void>;
  archiveNote: (id: string) => Promise<void>;
  shareNote: (id: string) => Promise<string | null>;
}

export const useStore = create<WorkspaceState>((set, get) => ({
  notes: [],
  activeNoteId: null,
  activeView: "all",
  selectedTag: null,
  searchQuery: "",
  isLoading: false,

  loadNotes: async () => {
    set({ isLoading: true });
    try {
      const res = await fetch("/api/notes");
      if (res.ok) {
        const data = await res.json();
        const notes: Note[] = data.map((n: any) => ({
          ...n,
          createdAt: new Date(n.createdAt),
          updatedAt: new Date(n.updatedAt),
        }));
        set({ notes });
      }
    } catch (e) {
      console.error("Failed to load notes:", e);
    } finally {
      set({ isLoading: false });
    }
  },

  setActiveNote: (id) => set({ activeNoteId: id }),
  setActiveView: (view) => set({ activeView: view, activeNoteId: null, selectedTag: null }),
  setSelectedTag: (tag) => set({ selectedTag: tag, activeView: "tags", activeNoteId: null }),
  setSearchQuery: (query) => set({ searchQuery: query }),

  addNote: async () => {
    const { selectedTag } = get();
    const res = await fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Untitled",
        content: "",
        tags: selectedTag ? [selectedTag] : [],
      }),
    });
    if (res.ok) {
      const data = await res.json();
      const newNote: Note = {
        ...data,
        createdAt: new Date(data.createdAt),
        updatedAt: new Date(data.updatedAt),
      };
      set((state) => ({
        notes: [newNote, ...state.notes],
        activeNoteId: newNote.id,
        activeView: "all",
      }));
    }
  },

  // Optimistic local update — call persistNote to debounce-save to DB
  updateNote: (id, updates) => {
    set((state) => ({
      notes: state.notes.map((note) =>
        note.id === id ? { ...note, ...updates, updatedAt: new Date() } : note
      ),
    }));
  },

  persistNote: async (id) => {
    const note = get().notes.find((n) => n.id === id);
    if (!note) return;
    await fetch(`/api/notes/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: note.title,
        content: note.content,
        tags: note.tags,
        category: note.category,
        archived: note.archived,
      }),
    });
  },

  deleteNote: async (id) => {
    const { activeNoteId } = get();
    // Optimistic remove
    set((state) => ({
      notes: state.notes.filter((n) => n.id !== id),
      activeNoteId: activeNoteId === id ? null : activeNoteId,
    }));
    await fetch(`/api/notes/${id}`, { method: "DELETE" });
  },

  archiveNote: async (id) => {
    const note = get().notes.find((n) => n.id === id);
    if (!note) return;
    const archived = !note.archived;
    // Optimistic update
    set((state) => ({
      notes: state.notes.map((n) => n.id === id ? { ...n, archived } : n),
      activeNoteId: get().activeNoteId === id ? null : get().activeNoteId,
    }));
    await fetch(`/api/notes/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ archived }),
    });
  },

  shareNote: async (id) => {
    try {
      const res = await fetch(`/api/notes/${id}/share`, { method: "POST" });
      if (res.ok) {
        const { shareId } = await res.json();
        set((state) => ({
          notes: state.notes.map((n) => n.id === id ? { ...n, shareId } : n)
        }));
        return shareId;
      }
      return null;
    } catch (e) {
      console.error("Failed to share note:", e);
      return null;
    }
  },
}));
