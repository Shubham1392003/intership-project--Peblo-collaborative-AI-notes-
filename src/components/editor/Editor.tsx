"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import Typography from "@tiptap/extension-typography";
import { useEffect } from "react";
import { Bold, Italic, Strikethrough, Heading1, Heading2, List, ListOrdered, Quote } from "lucide-react";
import { cn } from "@/lib/utils";

interface EditorProps {
  initialContent: string;
  onChange: (content: string) => void;
}

export default function Editor({ initialContent, onChange }: EditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
      }),
      Typography,
      Placeholder.configure({
        placeholder: "Start writing… select text to format, or press Enter for a new line",
        emptyEditorClass: "is-editor-empty",
      }),
    ],
    content: initialContent || "",
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: [
          "focus:outline-none",
          "min-h-[50vh] pb-32 w-full",
          "text-[1.15rem] leading-[1.8] font-light",
          "text-[hsl(240_10%_12%)]",  // explicit dark color — no CSS var ambiguity
          "[&_h1]:text-4xl [&_h1]:font-light [&_h1]:tracking-tight [&_h1]:mb-4 [&_h1]:mt-8",
          "[&_h2]:text-3xl [&_h2]:font-light [&_h2]:tracking-tight [&_h2]:mb-3 [&_h2]:mt-6",
          "[&_h3]:text-2xl [&_h3]:font-medium [&_h3]:mb-2 [&_h3]:mt-5",
          "[&_p]:mb-4 [&_p]:leading-[1.85]",
          "[&_blockquote]:border-l-4 [&_blockquote]:border-foreground/20 [&_blockquote]:pl-6 [&_blockquote]:italic [&_blockquote]:text-foreground/70",
          "[&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-4",
          "[&_li]:mb-1.5 [&_strong]:font-semibold [&_em]:italic [&_s]:line-through",
          "[&_.is-editor-empty:first-child::before]:content-[attr(data-placeholder)]",
          "[&_.is-editor-empty:first-child::before]:text-foreground/25",
          "[&_.is-editor-empty:first-child::before]:float-left",
          "[&_.is-editor-empty:first-child::before]:pointer-events-none",
          "[&_.is-editor-empty:first-child::before]:h-0",
        ].join(" "),
      },
    },
  });

  // Sync editor when switching between notes
  useEffect(() => {
    if (!editor) return;
    const current = editor.getHTML();
    if (initialContent !== current) {
      editor.commands.setContent(initialContent || "", { emitUpdate: false });
    }
  }, [initialContent]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!editor) {
    return null;
  }

  return (
    <div className="relative">
      <div className="flex flex-wrap items-center gap-1 mb-8 pb-4 border-b border-foreground/5 sticky top-0 bg-background/80 backdrop-blur-md z-10">
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={cn("p-2 rounded-xl transition-colors", editor.isActive('bold') ? 'text-primary bg-foreground/5' : 'text-foreground/50 hover:text-foreground/80 hover:bg-foreground/5')}
          title="Bold (Cmd+B)"
        >
          <Bold className="w-4 h-4" />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={cn("p-2 rounded-xl transition-colors", editor.isActive('italic') ? 'text-primary bg-foreground/5' : 'text-foreground/50 hover:text-foreground/80 hover:bg-foreground/5')}
          title="Italic (Cmd+I)"
        >
          <Italic className="w-4 h-4" />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleStrike().run()}
          className={cn("p-2 rounded-xl transition-colors", editor.isActive('strike') ? 'text-primary bg-foreground/5' : 'text-foreground/50 hover:text-foreground/80 hover:bg-foreground/5')}
          title="Strikethrough (Cmd+Shift+X)"
        >
          <Strikethrough className="w-4 h-4" />
        </button>
        
        <div className="w-px h-4 bg-foreground/10 mx-2" />
        
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          className={cn("p-2 rounded-xl transition-colors", editor.isActive('heading', { level: 1 }) ? 'text-primary bg-foreground/5' : 'text-foreground/50 hover:text-foreground/80 hover:bg-foreground/5')}
          title="Heading 1"
        >
          <Heading1 className="w-4 h-4" />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={cn("p-2 rounded-xl transition-colors", editor.isActive('heading', { level: 2 }) ? 'text-primary bg-foreground/5' : 'text-foreground/50 hover:text-foreground/80 hover:bg-foreground/5')}
          title="Heading 2"
        >
          <Heading2 className="w-4 h-4" />
        </button>
        
        <div className="w-px h-4 bg-foreground/10 mx-2" />
        
        <button
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={cn("p-2 rounded-xl transition-colors", editor.isActive('bulletList') ? 'text-primary bg-foreground/5' : 'text-foreground/50 hover:text-foreground/80 hover:bg-foreground/5')}
          title="Bullet List"
        >
          <List className="w-4 h-4" />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={cn("p-2 rounded-xl transition-colors", editor.isActive('orderedList') ? 'text-primary bg-foreground/5' : 'text-foreground/50 hover:text-foreground/80 hover:bg-foreground/5')}
          title="Numbered List"
        >
          <ListOrdered className="w-4 h-4" />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={cn("p-2 rounded-xl transition-colors", editor.isActive('blockquote') ? 'text-primary bg-foreground/5' : 'text-foreground/50 hover:text-foreground/80 hover:bg-foreground/5')}
          title="Quote"
        >
          <Quote className="w-4 h-4" />
        </button>
      </div>

      <EditorContent editor={editor} className="w-full" />
    </div>
  );
}
