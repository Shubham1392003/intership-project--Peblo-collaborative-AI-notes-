import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { noteService } from "@/services/noteService";
import { z } from "zod";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const notes = await noteService.getNotesByUser(session.user.id);
    return NextResponse.json(notes);
  } catch (error: any) {
    console.error("GET /api/notes error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const note = await noteService.createNote(session.user.id, body);
    
    return NextResponse.json(note, { status: 201 });
  } catch (error: any) {
    console.error("POST /api/notes error:", error);
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: error.issues[0].message }, { status: 400 });
    }
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
