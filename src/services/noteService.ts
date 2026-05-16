import { prisma } from "@/lib/auth";
import { z } from "zod";

const createNoteSchema = z.object({
  title: z.string().optional().default("Untitled"),
  content: z.string().optional().default(""),
  tags: z.array(z.string()).optional().default([]),
  category: z.string().optional(),
});

const updateNoteSchema = z.object({
  title: z.string().optional(),
  content: z.string().optional().nullable(),
  tags: z.array(z.string()).optional(),
  category: z.string().optional().nullable(),
  archived: z.boolean().optional(),
  aiSummary: z.string().optional().nullable(),
  aiActionItems: z.string().optional().nullable(),
  aiSuggestedTitle: z.string().optional().nullable(),
});

export const noteService = {
  async getNotesByUser(userId: string) {
    const notes = await prisma.note.findMany({
      where: { authorId: userId },
      orderBy: { updatedAt: 'desc' },
    });
    
    return notes.map(note => ({
      ...note,
      tags: note.tags ? JSON.parse(note.tags) : []
    }));
  },

  async getNoteById(id: string, userId: string) {
    const note = await prisma.note.findUnique({
      where: { id },
    });
    
    if (!note || note.authorId !== userId) {
      return null;
    }

    return {
      ...note,
      tags: note.tags ? JSON.parse(note.tags) : []
    };
  },

  async createNote(userId: string, data: any) {
    const parsedData = createNoteSchema.parse(data);
    
    const note = await prisma.note.create({
      data: {
        title: parsedData.title,
        content: parsedData.content,
        tags: JSON.stringify(parsedData.tags),
        category: parsedData.category,
        authorId: userId,
      },
    });

    return {
      ...note,
      tags: note.tags ? JSON.parse(note.tags) : []
    };
  },

  async updateNote(id: string, userId: string, data: any) {
    const parsedData = updateNoteSchema.parse(data);
    
    // Verify ownership
    const existing = await prisma.note.findUnique({ where: { id } });
    if (!existing || existing.authorId !== userId) {
      throw new Error("Unauthorized or not found");
    }

    const updateData: any = { ...parsedData };
    if (parsedData.tags) {
      updateData.tags = JSON.stringify(parsedData.tags);
    }

    const note = await prisma.note.update({
      where: { id },
      data: updateData,
    });

    return {
      ...note,
      tags: note.tags ? JSON.parse(note.tags) : []
    };
  },

  async deleteNote(id: string, userId: string) {
    const existing = await prisma.note.findUnique({ where: { id } });
    if (!existing || existing.authorId !== userId) {
      throw new Error("Unauthorized or not found");
    }

    return await prisma.note.delete({
      where: { id },
    });
  },

  async generateShareId(id: string, userId: string) {
    const existing = await prisma.note.findUnique({ where: { id } });
    if (!existing || existing.authorId !== userId) {
      throw new Error("Unauthorized or not found");
    }

    if (existing.shareId) return existing.shareId;

    const shareId = Math.random().toString(36).substring(2, 15);
    
    await prisma.note.update({
      where: { id },
      data: { shareId },
    });

    return shareId;
  },

  async getSharedNote(shareId: string) {
    const note = await prisma.note.findUnique({
      where: { shareId },
      include: {
        author: {
          select: { name: true }
        }
      }
    });

    if (!note) return null;

    return {
      ...note,
      tags: note.tags ? JSON.parse(note.tags) : []
    };
  },

  async incrementAIUsage(noteId: string) {
    return await prisma.aIUsage.create({
      data: {
        noteId,
        summaryCount: 1
      }
    });
  }
};
