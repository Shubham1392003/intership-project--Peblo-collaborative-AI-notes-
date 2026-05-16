"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ChevronDown, ChevronUp, Loader2, CheckSquare, Lightbulb, AlignLeft, RefreshCw, PenTool } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface AIResult {
  summary: string;
  action_items: string[];
  suggested_title: string;
  improved_content: string;
}

interface AIPanelProps {
  noteId: string;
  noteTitle: string;
  storedSummary?: string | null;
  storedActionItems?: string | null;
  storedSuggestedTitle?: string | null;
  storedImprovedContent?: string | null;
  onApplySuggestedTitle?: (title: string) => void;
  onApplyImprovedContent?: (content: string) => void;
}

function TypewriterText({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);

  // Simple typewriter using CSS animation via key trick
  return (
    <motion.p
      key={text}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="leading-relaxed font-light text-foreground/80"
    >
      {text}
    </motion.p>
  );
}

export default function AIPanel({
  noteId,
  noteTitle,
  storedSummary,
  storedActionItems,
  storedSuggestedTitle,
  storedImprovedContent,
  onApplySuggestedTitle,
  onApplyImprovedContent,
}: AIPanelProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AIResult | null>(() => {
    if (storedSummary) {
      return {
        summary: storedSummary,
        action_items: storedActionItems ? JSON.parse(storedActionItems) : [],
        suggested_title: storedSuggestedTitle || "",
        improved_content: storedImprovedContent || "",
      };
    }
    return null;
  });
  const [expandedSection, setExpandedSection] = useState<string | null>("summary");

  const handleAnalyze = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/notes/${noteId}/generate-summary`, {
        method: "POST",
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Failed to generate summary");
      }

      const data: AIResult = await res.json();
      setResult(data);
      setExpandedSection("summary");
      toast.success("AI analysis complete");
    } catch (error: any) {
      toast.error("AI analysis failed", { description: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  const toggleSection = (section: string) => {
    setExpandedSection(prev => prev === section ? null : section);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-6 border-b border-foreground/5">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-foreground flex items-center justify-center">
              <Sparkles className="w-3 h-3 text-background" />
            </div>
            <span className="font-medium text-sm">AI Co-pilot</span>
          </div>
          {result && !isLoading && (
            <button
              onClick={handleAnalyze}
              className="text-foreground/40 hover:text-foreground transition-colors"
              title="Re-analyze"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          )}
        </div>
        <p className="text-xs text-foreground/50 font-light pl-8">Powered by Gemini 2.5 Flash</p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-3 custom-scrollbar">
        {!result && !isLoading && (
          <div className="flex flex-col items-center justify-center py-16 text-center px-4">
            <div className="w-14 h-14 rounded-full border border-foreground/10 flex items-center justify-center mb-4 bg-foreground/3">
              <Sparkles className="w-6 h-6 text-foreground/40" />
            </div>
            <p className="font-light text-foreground/60 mb-2 text-sm leading-relaxed">
              Let AI analyze your note to generate a summary, extract action items, and suggest a title.
            </p>
            <p className="text-xs text-foreground/30">Write something first, then click below.</p>
          </div>
        )}

        {isLoading && (
          <div className="flex flex-col items-center justify-center py-16 gap-4">
            <div className="relative w-12 h-12">
              <div className="absolute inset-0 rounded-full border-2 border-foreground/10 animate-ping" />
              <div className="w-12 h-12 rounded-full bg-foreground/5 flex items-center justify-center">
                <Loader2 className="w-5 h-5 animate-spin text-foreground/70" />
              </div>
            </div>
            <p className="text-sm font-light text-foreground/50 animate-pulse">
              Analyzing your note...
            </p>
          </div>
        )}

        <AnimatePresence>
          {result && !isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-3"
            >
              {/* Summary Section */}
              <div className="bg-background rounded-[20px] border border-foreground/8 overflow-hidden shadow-sm">
                <button
                  onClick={() => toggleSection("summary")}
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-foreground/2 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-foreground/5 flex items-center justify-center">
                      <AlignLeft className="w-3.5 h-3.5 text-foreground/70" />
                    </div>
                    <span className="text-sm font-medium">Summary</span>
                  </div>
                  {expandedSection === "summary" ? (
                    <ChevronUp className="w-4 h-4 text-foreground/40" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-foreground/40" />
                  )}
                </button>
                <AnimatePresence>
                  {expandedSection === "summary" && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 pt-1">
                        <TypewriterText text={result.summary} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Action Items Section */}
              {result.action_items.length > 0 && (
                <div className="bg-background rounded-[20px] border border-foreground/8 overflow-hidden shadow-sm">
                  <button
                    onClick={() => toggleSection("actions")}
                    className="w-full flex items-center justify-between p-4 text-left hover:bg-foreground/2 transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-foreground/5 flex items-center justify-center">
                        <CheckSquare className="w-3.5 h-3.5 text-foreground/70" />
                      </div>
                      <span className="text-sm font-medium">Action Items</span>
                      <span className="text-xs text-foreground/40 bg-foreground/5 rounded-full px-2 py-0.5">
                        {result.action_items.length}
                      </span>
                    </div>
                    {expandedSection === "actions" ? (
                      <ChevronUp className="w-4 h-4 text-foreground/40" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-foreground/40" />
                    )}
                  </button>
                  <AnimatePresence>
                    {expandedSection === "actions" && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 pt-1 space-y-2">
                          {result.action_items.map((item, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.08 }}
                              className="flex items-start gap-3 text-sm font-light text-foreground/80"
                            >
                              <div className="w-5 h-5 rounded-full border border-foreground/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <div className="w-1.5 h-1.5 rounded-full bg-foreground/30" />
                              </div>
                              {item}
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* Suggested Title Section */}
              {result.suggested_title && (
                <div className="bg-background rounded-[20px] border border-foreground/8 overflow-hidden shadow-sm">
                  <button
                    onClick={() => toggleSection("title")}
                    className="w-full flex items-center justify-between p-4 text-left hover:bg-foreground/2 transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-foreground/5 flex items-center justify-center">
                        <Lightbulb className="w-3.5 h-3.5 text-foreground/70" />
                      </div>
                      <span className="text-sm font-medium">Suggested Title</span>
                    </div>
                    {expandedSection === "title" ? (
                      <ChevronUp className="w-4 h-4 text-foreground/40" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-foreground/40" />
                    )}
                  </button>
                  <AnimatePresence>
                    {expandedSection === "title" && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 pt-1 space-y-3">
                          <p className="text-lg font-light tracking-tight text-foreground/80 leading-snug">
                            "{result.suggested_title}"
                          </p>
                          {onApplySuggestedTitle && (
                            <button
                              onClick={() => {
                                onApplySuggestedTitle(result.suggested_title);
                                toast.success("Title applied");
                              }}
                              className="text-xs font-medium px-4 py-2 rounded-full border border-foreground/15 hover:border-foreground/40 hover:bg-foreground/5 transition-all"
                            >
                              Apply Title
                            </button>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* Improved Content Section */}
              {result.improved_content && (
                <div className="bg-background rounded-[20px] border border-foreground/8 overflow-hidden shadow-sm">
                  <button
                    onClick={() => toggleSection("improve")}
                    className="w-full flex items-center justify-between p-4 text-left hover:bg-foreground/2 transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-foreground/5 flex items-center justify-center">
                        <PenTool className="w-3.5 h-3.5 text-foreground/70" />
                      </div>
                      <span className="text-sm font-medium">Improved Writing</span>
                    </div>
                    {expandedSection === "improve" ? (
                      <ChevronUp className="w-4 h-4 text-foreground/40" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-foreground/40" />
                    )}
                  </button>
                  <AnimatePresence>
                    {expandedSection === "improve" && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 pt-1 space-y-4">
                          <div 
                            className="text-sm font-light leading-relaxed text-foreground/80 prose prose-sm max-w-none max-h-60 overflow-y-auto custom-scrollbar"
                            dangerouslySetInnerHTML={{ __html: result.improved_content }}
                          />
                          {onApplyImprovedContent && (
                            <button
                              onClick={() => {
                                onApplyImprovedContent(result.improved_content);
                                toast.success("Writing improved!");
                              }}
                              className="w-full text-xs font-medium px-4 py-2 rounded-full border border-foreground/15 hover:border-foreground/40 hover:bg-foreground/5 transition-all flex items-center justify-center gap-2"
                            >
                              <Sparkles className="w-3.5 h-3.5" /> Replace Note with Improved Version
                            </button>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* CTA */}
      <div className="p-5 border-t border-foreground/5">
        <button
          onClick={handleAnalyze}
          disabled={isLoading}
          className={cn(
            "w-full flex items-center justify-center gap-2.5 font-medium text-sm py-3 rounded-full transition-all duration-300",
            isLoading
              ? "bg-foreground/5 text-foreground/40 cursor-not-allowed"
              : "bg-foreground text-background hover:bg-foreground/90 shadow-md hover:shadow-lg active:scale-[0.98]"
          )}
        >
          {isLoading ? (
            <><Loader2 className="w-4 h-4 animate-spin" /> Analyzing...</>
          ) : result ? (
            <><RefreshCw className="w-4 h-4" /> Re-analyze Note</>
          ) : (
            <><Sparkles className="w-4 h-4" /> Analyze with AI</>
          )}
        </button>
      </div>
    </div>
  );
}
