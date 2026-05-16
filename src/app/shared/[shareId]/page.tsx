import { noteService } from "@/services/noteService";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import { Sparkles, Share2, Check, ExternalLink } from "lucide-react";
import Link from "next/link";
import { Metadata, ResolvingMetadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ shareId: string }> }): Promise<Metadata> {
  const { shareId } = await params;
  const note = await noteService.getSharedNote(shareId);
  
  if (!note) {
    return { title: "Note Not Found | Peblo" };
  }

  const plainContent = (note.content || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  const summary = note.aiSummary || plainContent.substring(0, 150) + "...";

  return {
    title: `${note.title || "Untitled"} | Peblo Shared Note`,
    description: summary,
    openGraph: {
      title: note.title || "Untitled",
      description: summary,
      type: "article",
      authors: [note.author.name || "Anonymous"],
      siteName: "Peblo AI Notes",
    },
    twitter: {
      card: "summary_large_image",
      title: note.title || "Untitled",
      description: summary,
    }
  };
}

export default async function SharedNotePage({ params }: { params: Promise<{ shareId: string }> }) {
  const { shareId } = await params;
  const note = await noteService.getSharedNote(shareId);

  if (!note) {
    notFound();
  }

  const actionItems = note.aiActionItems ? JSON.parse(note.aiActionItems) : [];

  return (
    <div className="min-h-screen bg-[hsl(40_15%_95%)] text-foreground font-sans selection:bg-foreground/10">
      {/* Read-Only Topbar */}
      <header className="fixed top-0 inset-x-0 h-16 bg-background/80 backdrop-blur-md border-b border-foreground/5 z-50 flex items-center justify-between px-6 md:px-12">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-foreground rounded-full flex items-center justify-center group-hover:scale-105 transition-transform">
            <Sparkles className="w-4 h-4 text-background" />
          </div>
          <span className="font-medium text-lg tracking-tight">Peblo</span>
        </Link>
        <div className="flex items-center gap-4 text-sm font-medium">
          <span className="text-foreground/40 hidden sm:inline-block">Read-Only View</span>
          <a 
            href="/signup" 
            className="px-4 py-2 bg-foreground text-background rounded-full hover:bg-foreground/90 transition-colors"
          >
            Get Peblo
          </a>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="pt-32 pb-32 px-6 md:px-12 lg:px-24 max-w-5xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">
        
        {/* Document Column */}
        <article className="flex-1">
          <div className="mb-12">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="px-3 py-1 bg-foreground/5 rounded-full text-xs font-semibold tracking-widest uppercase text-foreground/50">
                Shared Note
              </span>
              <span className="text-sm font-medium text-foreground/40">
                By {note.author.name || "Anonymous"}
              </span>
              <span className="text-foreground/20">•</span>
              <span className="text-sm font-medium text-foreground/40">
                {format(new Date(note.updatedAt), "MMMM d, yyyy")}
              </span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-light tracking-tight leading-[1.1] mb-8">
              {note.title || "Untitled Note"}
            </h1>

            {note.tags && note.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-10">
                {note.tags.map((tag: string) => (
                  <span key={tag} className="text-xs font-medium text-foreground/50 bg-foreground/5 px-2.5 py-1 rounded-md">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div 
            className="prose prose-lg prose-p:leading-[1.85] prose-headings:font-light prose-h1:text-4xl prose-h2:text-3xl prose-a:text-foreground hover:prose-a:text-foreground/70 prose-blockquote:border-foreground/20 prose-blockquote:text-foreground/70 prose-strong:font-semibold text-[hsl(240_10%_12%)] font-light max-w-none"
            dangerouslySetInnerHTML={{ __html: note.content || "<p>Empty note.</p>" }}
          />
        </article>

        {/* AI Sidebar Column */}
        {(note.aiSummary || actionItems.length > 0) && (
          <aside className="w-full lg:w-80 shrink-0">
            <div className="sticky top-32 space-y-6">
              
              {/* Summary Card */}
              {note.aiSummary && (
                <div className="bg-background rounded-3xl p-6 border border-foreground/10 shadow-sm">
                  <div className="flex items-center gap-2 mb-4 text-sm font-semibold tracking-widest uppercase text-foreground/40">
                    <Sparkles className="w-4 h-4" /> Summary
                  </div>
                  <p className="text-sm leading-relaxed text-foreground/80 font-medium">
                    {note.aiSummary}
                  </p>
                </div>
              )}

              {/* Action Items Card */}
              {actionItems.length > 0 && (
                <div className="bg-background rounded-3xl p-6 border border-foreground/10 shadow-sm">
                  <div className="flex items-center gap-2 mb-4 text-sm font-semibold tracking-widest uppercase text-foreground/40">
                    <Check className="w-4 h-4" /> Action Items
                  </div>
                  <ul className="space-y-3">
                    {actionItems.map((item: string, idx: number) => (
                      <li key={idx} className="flex gap-3 text-sm">
                        <div className="w-5 h-5 rounded-full bg-foreground/5 flex items-center justify-center shrink-0 mt-0.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-foreground/40" />
                        </div>
                        <span className="text-foreground/80 leading-relaxed font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            </div>
          </aside>
        )}
      </main>
    </div>
  );
}
