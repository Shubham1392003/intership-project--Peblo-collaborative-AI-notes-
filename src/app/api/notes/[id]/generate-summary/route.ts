import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { noteService } from "@/services/noteService";
import { analyzeNoteWithGemini } from "@/lib/gemini";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    // Verify ownership
    const note = await noteService.getNoteById(id, session.user.id);
    if (!note) {
      return NextResponse.json({ message: "Note not found" }, { status: 404 });
    }

    // Strip HTML tags from content for Gemini (TipTap stores HTML)
    const plainContent = (note.content || "")
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    // Call Gemini
    const aiResult = await analyzeNoteWithGemini(note.title, plainContent);

    // Store result on the note in DB
    await noteService.updateNote(id, session.user.id, {
      aiSummary: aiResult.summary,
      aiActionItems: JSON.stringify(aiResult.action_items),
      aiSuggestedTitle: aiResult.suggested_title,
    });

    // Track usage
    await noteService.incrementAIUsage(id);

    return NextResponse.json(aiResult);
  } catch (error: any) {
    console.error(`POST /api/notes/${(await params).id}/generate-summary error:`, error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
