import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { noteService } from "@/services/noteService";
import { z } from "zod";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const note = await noteService.updateNote(id, session.user.id, body);
    
    return NextResponse.json(note);
  } catch (error: any) {
    console.error(`PATCH /api/notes error:`, error);
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: error.issues[0].message }, { status: 400 });
    }
    if (error.message === "Unauthorized or not found") {
      return NextResponse.json({ message: error.message }, { status: 404 });
    }
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    await noteService.deleteNote(id, session.user.id);
    return new NextResponse(null, { status: 204 });
  } catch (error: any) {
    console.error(`DELETE /api/notes error:`, error);
    if (error.message === "Unauthorized or not found") {
      return NextResponse.json({ message: error.message }, { status: 404 });
    }
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
