"use client";

import { useStore, Note } from "@/store/useStore";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";
import { Plus, Sparkles, Trash2, PenLine, LogOut, Archive, ArchiveRestore, LayoutGrid, Tag, X, Loader2, Search, SlidersHorizontal, ChevronDown, Share2, Check, LineChart } from "lucide-react";
import { useState, useMemo, useEffect, useCallback, useRef } from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { signOut } from "next-auth/react";
import Editor from "@/components/editor/Editor";
import AIPanel from "@/components/ai/AIPanel";
import InsightsDashboard from "@/components/dashboard/InsightsDashboard";

// Debounce utility
function useDebounce<T extends (...args: any[]) => any>(fn: T, delay: number) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  return useCallback((...args: Parameters<T>) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => fn(...args), delay);
  }, [fn, delay]);
}

export default function WorkspacePage() {
  const { 
    notes, activeNoteId, activeView, selectedTag, isLoading, searchQuery,
    loadNotes, setActiveNote, setActiveView, setSelectedTag, setSearchQuery,
    addNote, updateNote, persistNote, deleteNote, archiveNote, shareNote 
  } = useStore();
  
  const [aiPanelOpen, setAiPanelOpen] = useState(false);
  const [newTagInput, setNewTagInput] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  
  const activeNote = notes.find(n => n.id === activeNoteId) || null;

  // Load notes from backend on mount
  useEffect(() => {
    loadNotes();
  }, []);

  // Debounced auto-save (1.2s after last change)
  const debouncedPersist = useDebounce(persistNote, 1200);

  const handleUpdateNote = useCallback((id: string, updates: Partial<Note>) => {
    updateNote(id, updates);
    debouncedPersist(id);
  }, [updateNote, debouncedPersist]);

  const handleAddNote = async () => {
    setIsCreating(true);
    await addNote();
    setIsCreating(false);
  };

  const handleShare = async () => {
    if (!activeNote) return;
    setIsSharing(true);
    let idToShare = activeNote.shareId;
    if (!idToShare) {
      idToShare = await shareNote(activeNote.id);
    }
    
    if (idToShare) {
      const url = `${window.location.origin}/shared/${idToShare}`;
      await navigator.clipboard.writeText(url);
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 2000);
    }
    setIsSharing(false);
  };

  const [sortOrder, setSortOrder] = useState<"recent" | "oldest" | "title">("recent");
  const [showSortDropdown, setShowSortDropdown] = useState(false);

  const filteredNotes = useMemo(() => {
    let result = notes.filter(note => {
      // 1. View Filter
      if (activeView === "archived" && !note.archived) return false;
      if (activeView === "all" && note.archived) return false;
      if (activeView === "tags" && (!selectedTag || !note.tags.includes(selectedTag) || note.archived)) return false;

      // 2. Search Filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const inTitle = note.title.toLowerCase().includes(query);
        const inContent = (note.content || "").toLowerCase().includes(query);
        const inTags = note.tags.some(t => t.toLowerCase().includes(query));
        if (!inTitle && !inContent && !inTags) return false;
      }
      return true;
    });

    // 3. Sort
    result.sort((a, b) => {
      if (sortOrder === "recent") return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      if (sortOrder === "oldest") return new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime();
      if (sortOrder === "title") return a.title.localeCompare(b.title);
      return 0;
    });

    return result;
  }, [notes, activeView, selectedTag, searchQuery, sortOrder]);

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    notes.forEach(note => note.tags.forEach(t => tags.add(t)));
    return Array.from(tags).sort();
  }, [notes]);

  const handleAddTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && newTagInput.trim() && activeNote) {
      e.preventDefault();
      const currentTags = activeNote.tags || [];
      if (!currentTags.includes(newTagInput.trim())) {
        handleUpdateNote(activeNote.id, { tags: [...currentTags, newTagInput.trim()] });
      }
      setNewTagInput("");
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    if (!activeNote) return;
    handleUpdateNote(activeNote.id, { tags: activeNote.tags.filter(t => t !== tagToRemove) });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.08 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden selection:bg-foreground/10 text-foreground font-sans">
      
      {/* Editorial Sidebar */}
      <aside className="w-72 flex-shrink-0 flex flex-col border-r border-foreground/10 bg-background z-10 relative">
        <div className="p-8 pb-4">
          <Link href="/" className="flex items-center gap-2 mb-10">
            <div className="w-8 h-8 bg-foreground rounded-full flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-background" />
            </div>
            <span className="font-medium text-xl tracking-tight">Peblo</span>
          </Link>

          <button 
            onClick={handleAddNote}
            disabled={isCreating}
            className="w-full flex items-center justify-between px-5 py-3 rounded-full border border-foreground/15 hover:border-foreground hover:bg-foreground/5 transition-all group mb-8 disabled:opacity-50"
          >
            <span className="font-medium text-sm">New Entry</span>
            {isCreating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" />}
          </button>

          <div className="space-y-6">
            <div>
              <h4 className="text-xs font-semibold tracking-widest text-foreground/40 uppercase mb-3 px-2">Library</h4>
              <ul className="space-y-1">
                <li>
                  <button 
                    onClick={() => setActiveView("all")}
                    className={cn("w-full flex items-center gap-3 px-4 py-2 rounded-xl text-sm transition-colors", activeView === "all" ? "bg-foreground/5 font-medium" : "text-foreground/70 hover:bg-foreground/5")}
                  >
                    <LayoutGrid className="w-4 h-4" /> All Notes
                    <span className="ml-auto text-xs text-foreground/30">{notes.filter(n => !n.archived).length}</span>
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setActiveView("archived")}
                    className={cn("w-full flex items-center gap-3 px-4 py-2 rounded-xl text-sm transition-colors", activeView === "archived" ? "bg-foreground/5 font-medium" : "text-foreground/70 hover:bg-foreground/5")}
                  >
                    <Archive className="w-4 h-4" /> Archive
                    <span className="ml-auto text-xs text-foreground/30">{notes.filter(n => n.archived).length}</span>
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setActiveView("insights")}
                    className={cn("w-full flex items-center gap-3 px-4 py-2 rounded-xl text-sm transition-colors", activeView === "insights" ? "bg-foreground/5 font-medium" : "text-foreground/70 hover:bg-foreground/5")}
                  >
                    <LineChart className="w-4 h-4" /> Insights
                  </button>
                </li>
              </ul>
            </div>

            {allTags.length > 0 && (
              <div>
                <h4 className="text-xs font-semibold tracking-widest text-foreground/40 uppercase mb-3 px-2">Collections</h4>
                <ul className="space-y-1">
                  {allTags.map(tag => (
                    <li key={tag}>
                      <button 
                        onClick={() => setSelectedTag(tag)}
                        className={cn("w-full flex items-center justify-between px-4 py-2 rounded-xl text-sm transition-colors", activeView === "tags" && selectedTag === tag ? "bg-foreground/5 font-medium" : "text-foreground/70 hover:bg-foreground/5")}
                      >
                        <div className="flex items-center gap-3">
                          <Tag className="w-4 h-4" /> {tag}
                        </div>
                        <span className="text-xs text-foreground/40">{notes.filter(n => n.tags.includes(tag) && !n.archived).length}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="mt-auto p-8 border-t border-foreground/5">
          <button 
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="flex items-center gap-3 text-sm font-medium text-foreground/60 hover:text-foreground transition-colors w-full group"
          >
            <div className="w-8 h-8 rounded-full border border-foreground/15 flex items-center justify-center group-hover:bg-foreground group-hover:text-background transition-colors">
              <LogOut className="w-4 h-4" />
            </div>
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Area */}
      <main className="flex-1 flex flex-col relative overflow-hidden bg-[hsl(40_15%_92%)]">
        
        {activeNote ? (
          /* Editor View */
          <motion.div 
            key={activeNote.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex-1 flex flex-col h-full bg-background rounded-tl-[40px] shadow-sm border-l border-t border-foreground/10 overflow-hidden"
          >
            {/* Topbar */}
            <div className="h-20 flex items-center justify-between px-10 border-b border-foreground/5 shrink-0">
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setActiveNote(null)}
                  className="text-sm font-medium text-foreground/50 hover:text-foreground transition-colors"
                >
                  ← Library
                </button>
                <div className="w-px h-4 bg-foreground/15"></div>
                <div className="text-xs font-medium text-foreground/40 tracking-widest uppercase">
                  {format(new Date(activeNote.updatedAt), "MMM d, yyyy · h:mm a")}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button 
                  onClick={handleShare}
                  disabled={isSharing}
                  className="flex items-center gap-2 text-sm border border-foreground/15 hover:border-foreground/40 hover:bg-foreground/5 h-9 px-4 rounded-full text-foreground/70 transition-all disabled:opacity-50"
                >
                  {isSharing ? <Loader2 className="w-4 h-4 animate-spin"/> : shareCopied ? <Check className="w-4 h-4 text-green-600"/> : <Share2 className="w-4 h-4"/>} 
                  {shareCopied ? "Copied Link" : "Share"}
                </button>
                <button 
                  onClick={() => archiveNote(activeNote.id)}
                  className="flex items-center gap-2 text-sm border border-foreground/15 hover:border-foreground/40 hover:bg-foreground/5 h-9 px-4 rounded-full text-foreground/70 transition-all"
                >
                  {activeNote.archived ? <><ArchiveRestore className="w-4 h-4"/> Unarchive</> : <><Archive className="w-4 h-4"/> Archive</>}
                </button>
                <button 
                  onClick={() => setAiPanelOpen(!aiPanelOpen)}
                  className={cn(
                    "flex items-center gap-2 text-sm font-medium h-9 px-5 rounded-full transition-all border",
                    aiPanelOpen 
                      ? "bg-foreground text-background border-foreground" 
                      : "bg-foreground text-background border-foreground hover:bg-foreground/90"
                  )}
                >
                  <Sparkles className="w-4 h-4" /> {aiPanelOpen ? "Close AI" : "Ask AI"}
                </button>
              </div>
            </div>

            {/* Editor Canvas */}
            <div className="flex-1 overflow-y-auto custom-scrollbar px-10 py-14 md:px-20 lg:px-32 relative">
              <div className="max-w-3xl mx-auto">
                
                {/* Tags Bar */}
                <div className="flex flex-wrap items-center gap-2 mb-8">
                  {activeNote.tags.map(tag => (
                    <span key={tag} className="inline-flex items-center gap-1.5 px-3 py-1 bg-foreground/5 rounded-full text-sm font-medium text-foreground/70">
                      {tag}
                      <button onClick={() => handleRemoveTag(tag)} className="hover:text-foreground">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                  <input 
                    type="text" 
                    value={newTagInput}
                    onChange={(e) => setNewTagInput(e.target.value)}
                    onKeyDown={handleAddTag}
                    placeholder="+ Tag"
                    className="bg-transparent border border-foreground/15 rounded-full px-3 py-1 text-sm outline-none focus:border-foreground/40 w-20 text-foreground/70 placeholder:text-foreground/30"
                  />
                </div>

                <input
                  type="text"
                  value={activeNote.title}
                  onChange={(e) => handleUpdateNote(activeNote.id, { title: e.target.value })}
                  placeholder="Note Title"
                  className="w-full text-5xl md:text-6xl font-light tracking-tight bg-transparent border-none outline-none mb-10 placeholder:text-foreground/20 leading-tight"
                />
                
                <Editor 
                  key={activeNote.id}
                  initialContent={activeNote.content || ""} 
                  onChange={(content) => handleUpdateNote(activeNote.id, { content })} 
                />
              </div>
            </div>
            
            {/* AI Panel Slide-in */}
            <AnimatePresence>
              {aiPanelOpen && (
                <motion.div
                  initial={{ x: "100%", opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: "100%", opacity: 0 }}
                  transition={{ type: "spring", damping: 26, stiffness: 220 }}
                  className="absolute top-0 right-0 bottom-0 w-80 md:w-[400px] bg-[hsl(40_15%_95%)] border-l border-foreground/10 shadow-2xl flex flex-col z-20"
                >
                  <div className="absolute top-5 right-5 z-10">
                    <button onClick={() => setAiPanelOpen(false)} className="w-8 h-8 rounded-full border border-foreground/15 flex items-center justify-center text-foreground/50 hover:text-foreground hover:border-foreground/40 transition-all">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <AIPanel
                    noteId={activeNote.id}
                    noteTitle={activeNote.title}
                    onApplySuggestedTitle={(title) => handleUpdateNote(activeNote.id, { title })}
                    onApplyImprovedContent={(content) => handleUpdateNote(activeNote.id, { content })}
                  />
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>
        ) : activeView === "insights" ? (
          <InsightsDashboard />
        ) : (
          /* Gallery View */
          <div className="flex-1 overflow-y-auto custom-scrollbar p-8 md:p-12 lg:p-16 h-full">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-7xl mx-auto"
            >
              <header className="mb-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                  <div>
                    <h1 className="text-5xl md:text-6xl font-light tracking-tight capitalize mb-4">
                      {activeView === "all" ? "Library" : activeView === "tags" ? selectedTag : "Archive"}
                    </h1>
                    <p className="text-foreground/50 text-xl font-light">
                      {isLoading ? "Loading..." : `${filteredNotes.length} ${filteredNotes.length === 1 ? 'entry' : 'entries'}`}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    {/* Search Bar */}
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Search className="h-4 w-4 text-foreground/40 group-focus-within:text-foreground/70 transition-colors" />
                      </div>
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search notes, tags..."
                        className="pl-11 pr-4 py-2.5 bg-background border border-foreground/10 rounded-full w-full md:w-64 outline-none focus:border-foreground/30 focus:ring-4 focus:ring-foreground/5 transition-all text-sm"
                      />
                      {searchQuery && (
                        <button 
                          onClick={() => setSearchQuery("")}
                          className="absolute inset-y-0 right-0 pr-4 flex items-center text-foreground/40 hover:text-foreground"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>

                    {/* Sort Dropdown */}
                    <div className="relative">
                      <button 
                        onClick={() => setShowSortDropdown(!showSortDropdown)}
                        className="flex items-center gap-2 px-4 py-2.5 bg-background border border-foreground/10 rounded-full text-sm font-medium hover:bg-foreground/5 transition-colors"
                      >
                        <SlidersHorizontal className="w-4 h-4 text-foreground/60" />
                        <span className="hidden sm:inline">Sort</span>
                        <ChevronDown className="w-3.5 h-3.5 text-foreground/40" />
                      </button>

                      <AnimatePresence>
                        {showSortDropdown && (
                          <motion.div 
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                            transition={{ duration: 0.15 }}
                            className="absolute right-0 mt-2 w-48 bg-background border border-foreground/10 rounded-2xl shadow-xl z-20 py-2 overflow-hidden"
                          >
                            <div className="px-3 pb-2 mb-2 border-b border-foreground/5 text-xs font-semibold tracking-widest text-foreground/40 uppercase">
                              Sort By
                            </div>
                            <button onClick={() => { setSortOrder("recent"); setShowSortDropdown(false); }} className={cn("w-full text-left px-4 py-2 text-sm hover:bg-foreground/5 transition-colors", sortOrder === "recent" && "bg-foreground/5 font-medium")}>Recently Updated</button>
                            <button onClick={() => { setSortOrder("oldest"); setShowSortDropdown(false); }} className={cn("w-full text-left px-4 py-2 text-sm hover:bg-foreground/5 transition-colors", sortOrder === "oldest" && "bg-foreground/5 font-medium")}>Oldest First</button>
                            <button onClick={() => { setSortOrder("title"); setShowSortDropdown(false); }} className={cn("w-full text-left px-4 py-2 text-sm hover:bg-foreground/5 transition-colors", sortOrder === "title" && "bg-foreground/5 font-medium")}>Alphabetical (A-Z)</button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>

                {/* Active Filters Display */}
                <AnimatePresence>
                  {(activeView !== "all" || searchQuery) && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex flex-wrap gap-2 pt-2"
                    >
                      {activeView === "archived" && (
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-foreground text-background rounded-full text-xs font-medium">
                          <Archive className="w-3 h-3" /> Archived
                          <button onClick={() => setActiveView("all")} className="hover:opacity-70"><X className="w-3 h-3" /></button>
                        </div>
                      )}
                      {activeView === "tags" && selectedTag && (
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-foreground text-background rounded-full text-xs font-medium">
                          <Tag className="w-3 h-3" /> {selectedTag}
                          <button onClick={() => setActiveView("all")} className="hover:opacity-70"><X className="w-3 h-3" /></button>
                        </div>
                      )}
                      {searchQuery && (
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-foreground text-background rounded-full text-xs font-medium">
                          <Search className="w-3 h-3" /> "{searchQuery}"
                          <button onClick={() => setSearchQuery("")} className="hover:opacity-70"><X className="w-3 h-3" /></button>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </header>

              {isLoading ? (
                <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="break-inside-avoid bg-card rounded-[32px] border border-foreground/8 p-8 md:p-10 min-h-[220px] flex flex-col gap-4">
                      <div className="flex gap-2">
                        <div className="peblo-skeleton h-5 w-16 rounded-md" />
                        <div className="peblo-skeleton h-5 w-12 rounded-md" />
                      </div>
                      <div className="peblo-skeleton h-7 w-4/5 rounded-lg" />
                      <div className="space-y-2 flex-1">
                        <div className="peblo-skeleton h-4 w-full rounded-md" />
                        <div className="peblo-skeleton h-4 w-5/6 rounded-md" />
                        <div className="peblo-skeleton h-4 w-3/4 rounded-md" />
                      </div>
                      <div className="pt-4 border-t border-foreground/5">
                        <div className="peblo-skeleton h-3 w-24 rounded-md" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : filteredNotes.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center justify-center py-28 text-center"
                >
                  <div className="w-24 h-24 bg-foreground/5 rounded-full flex items-center justify-center mb-8 ring-1 ring-foreground/8">
                    <PenLine className="w-10 h-10 text-foreground/30" />
                  </div>
                  <h3 className="text-3xl font-light tracking-tight mb-3">
                    {searchQuery ? "No results" : activeView === 'archived' ? "Archive is empty" : "Your library awaits"}
                  </h3>
                  <p className="text-foreground/45 mb-10 max-w-xs font-light text-sm leading-relaxed">
                    {searchQuery
                      ? `No notes match "${searchQuery}". Try a different keyword.`
                      : activeView === 'archived'
                        ? 'Archived notes will appear here.'
                        : 'Create your first note and let your ideas take shape.'}
                  </p>
                  {!searchQuery && (
                    <button onClick={handleAddNote} disabled={isCreating} className="peblo-button h-12 px-8 gap-2">
                      {isCreating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                      {activeView === 'archived' ? "Go to Library" : "Write First Note"}
                    </button>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="show"
                  className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8"
                >
                  {filteredNotes.map((note) => (
                    <motion.div
                      variants={itemVariants}
                      key={note.id}
                      onClick={() => setActiveNote(note.id)}
                      className="break-inside-avoid cursor-pointer group"
                    >
                      <div className="overflow-hidden bg-card border border-foreground/8 hover:border-foreground/20 hover:-translate-y-2 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-sm hover:shadow-2xl hover:shadow-foreground/8 rounded-[32px]">
                        <div className="p-8 md:p-10 flex flex-col min-h-[200px]">
                          <div className="mb-5 flex-1">
                            <div className="flex flex-wrap items-center gap-2 mb-4">
                              {note.tags.slice(0, 2).map(tag => (
                                <span key={tag} className="text-xs font-semibold uppercase tracking-wider text-foreground/45 bg-foreground/6 px-2.5 py-1 rounded-lg">
                                  {tag}
                                </span>
                              ))}
                              {note.tags.length > 2 && (
                                <span className="text-xs font-medium text-foreground/35">+{note.tags.length - 2}</span>
                              )}
                              {note.aiSummary && (
                                <span className="ml-auto text-xs font-semibold text-foreground/35 flex items-center gap-1">
                                  <Sparkles className="w-3 h-3" />
                                </span>
                              )}
                            </div>
                            <h3 className="text-xl md:text-2xl font-light tracking-tight mb-3 leading-snug group-hover:text-foreground transition-colors">
                              {note.title || "Untitled"}
                            </h3>
                            <p className="text-foreground/50 font-light leading-relaxed line-clamp-3 text-sm">
                              {(note.content || "").replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim() || "Empty canvas..."}
                            </p>
                          </div>

                          <div className="mt-auto pt-5 border-t border-foreground/5 flex items-center justify-between">
                            <span className="text-xs font-medium text-foreground/35 uppercase tracking-widest">
                              {format(new Date(note.updatedAt), "MMM d, yyyy")}
                            </span>
                            <button
                              onClick={(e) => { e.stopPropagation(); deleteNote(note.id); }}
                              className="w-7 h-7 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 text-foreground/40 hover:text-red-500 hover:bg-red-50 transition-all duration-200"
                              title="Delete note"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </motion.div>
          </div>
        )}

      </main>
    </div>
  );
}
