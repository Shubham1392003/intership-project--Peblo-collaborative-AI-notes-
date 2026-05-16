export interface AIAnalysisResult {
  summary: string;
  action_items: string[];
  suggested_title: string;
  improved_content: string;
}

const buildPrompt = (title: string, content: string) => `You are a professional AI assistant for a premium notes workspace called Peblo.

Analyze the following note and return a JSON object with exactly these fields:
- "summary": A concise 2-3 sentence professional summary. Do not invent details not present.
- "action_items": An array of 1-4 concrete tasks starting with action verbs (e.g. "Review...", "Schedule...", "Research..."). Return [] if none apply.
- "suggested_title": A short editorial title (3-7 words max).
- "improved_content": An improved, expanded version of the original note content. Fix all grammar/spelling mistakes, improve the tone, make it more professional, and return it formatted in basic HTML tags (e.g., <p>, <strong>, <ul>). Maintain the original meaning.

Note Title: ${title || "Untitled"}
Note Content:
${content || "(This note is empty — provide helpful defaults)"}

Respond with ONLY the JSON object. No markdown. No code fences. No extra text.`;

export async function analyzeNoteWithGemini(
  title: string,
  content: string,
  retries = 2
): Promise<AIAnalysisResult> {
  const apiKey = process.env.OPENROUTER_API_KEY;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "http://localhost:3000",
          "X-Title": "Peblo AI Notes",
        },
        body: JSON.stringify({
          model: "google/gemini-2.5-flash", 
          max_tokens: 500, // Important: fixes OpenRouter 402 credit limit errors
          messages: [
            { role: "user", content: buildPrompt(title, content) }
          ]
        })
      });

      if (!response.ok) {
        const errText = await response.text();
        throw new Error(`OpenRouter API error (${response.status}): ${errText}`);
      }

      const data = await response.json();
      const rawText = data.choices?.[0]?.message?.content;
      
      if (!rawText) throw new Error("Empty response from OpenRouter");

      // Strip any accidental markdown fences just in case
      const cleanedText = rawText.replace(/```json|```/g, "").trim();
      const parsed: AIAnalysisResult = JSON.parse(cleanedText);

      // Validate structure
      if (
        typeof parsed.summary !== "string" ||
        !Array.isArray(parsed.action_items) ||
        typeof parsed.suggested_title !== "string" ||
        typeof parsed.improved_content !== "string"
      ) {
        throw new Error("Invalid response structure from AI");
      }

      return parsed;
    } catch (error: any) {
      console.error(`AI attempt ${attempt + 1} failed:`, error.message);
      if (attempt < retries) {
        await new Promise((r) => setTimeout(r, Math.pow(2, attempt) * 600));
        continue;
      }
      // All retries exhausted — graceful fallback
      return {
        summary:
          "Could not generate a summary at this time. Please check your OpenRouter connection or try again shortly.",
        action_items: [],
        suggested_title: title || "Untitled Note",
        improved_content: content || "Could not generate improved content.",
      };
    }
  }

  return {
    summary: "Analysis failed. Please try again.",
    action_items: [],
    suggested_title: title || "Untitled Note",
    improved_content: content || "Analysis failed.",
  };
}
