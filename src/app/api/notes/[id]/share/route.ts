import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { noteService } from "@/services/noteService";

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    // Generate share ID via service (which handles ownership validation)
    const shareId = await noteService.generateShareId(id, session.user.id);
    
    return NextResponse.json({ shareId });
  } catch (error: any) {
    console.error(`POST /api/notes/share error:`, error);
    if (error.message === "Unauthorized or not found") {
      return NextResponse.json({ message: error.message }, { status: 404 });
    }
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
