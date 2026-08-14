import type {
  GenerateDescriptionParams,
  PriceEstimateResult,
  SyllabusMatchResult,
  Listing,
} from '../types';

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';
const PRIMARY_MODEL = 'gemini-3.7-flash';
const FALLBACK_MODELS = ['gemini-3.5-flash', 'gemini-flash-latest', 'gemini-2.5-flash-lite'];

/**
 * Helper to call Gemini AI using SDK or direct fetch
 */
async function callGemini(prompt: string, systemInstruction?: string): Promise<string | null> {
  if (!GEMINI_API_KEY) return null;

  // Try GoogleGenAI SDK
  try {
    const { GoogleGenAI } = await import('@google/genai');
    const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

    const modelsToTry = [PRIMARY_MODEL, ...FALLBACK_MODELS];
    for (const model of modelsToTry) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents: prompt,
          config: systemInstruction
            ? { systemInstruction: { parts: [{ text: systemInstruction }] } }
            : undefined,
        });

        const text = response.text?.trim();
        if (text) return text;
      } catch (err) {
        console.warn(`Gemini model ${model} failed, trying next fallback:`, err);
      }
    }
  } catch (sdkErr) {
    console.warn('GoogleGenAI SDK load failed, trying REST API fallback:', sdkErr);
  }

  // REST API Fallback
  try {
    for (const model of [PRIMARY_MODEL, ...FALLBACK_MODELS]) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI_API_KEY}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          systemInstruction: systemInstruction
            ? { parts: [{ text: systemInstruction }] }
            : undefined,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (text) return text;
      }
    }
  } catch (restErr) {
    console.warn('REST API fallback error:', restErr);
  }

  return null;
}

/* =========================================================================
   1. AI Description Generator
   ========================================================================= */

export async function generateDescription(params: GenerateDescriptionParams): Promise<string> {
  const { title, author, condition, tags, tone = 'friendly', extraNotes } = params;

  const toneInstructions: Record<string, string> = {
    friendly: 'Tone: Warm, enthusiastic, student-to-student. Highlight how useful it is for the class.',
    academic: 'Tone: Professional, academic, precise. Highlight editions, key coverage, and condition accuracy.',
    concise: 'Tone: Ultra-concise bullet-style narrative, 2 short punchy sentences max. Highlighting price value.',
    exam: 'Tone: Exam/Study-oriented. Mention prep value, exercises, problem sets, and core curriculum relevance.',
  };

  const prompt = `Write an authentic, compelling 2-4 sentence marketplace listing description for a used textbook on a college campus peer exchange.
Book Title: ${title}
Author(s): ${author}
Condition: ${condition}
Tags / Course Codes: ${tags.join(', ') || 'General course'}
${extraNotes ? `Seller Notes: ${extraNotes}` : ''}
${toneInstructions[tone] || toneInstructions.friendly}

Rules:
- Be honest about condition.
- Do NOT wrap in quotes.
- Mention why this book is great for classmates taking these subjects.
- Keep it under 80 words.`;

  const generated = await callGemini(prompt, 'You are an expert student textbook exchange assistant writing marketplace copy.');
  if (generated) return generated;

  return generateFallbackDescription(params);
}

export function generateFallbackDescription(params: GenerateDescriptionParams): string {
  const { title, author, condition, tags } = params;

  const conditionDescriptions: Record<string, string> = {
    new: 'Brand new condition — untouched and ready for your coursework',
    'like-new': 'Like-new condition with crisp pages and minimal signs of handling',
    good: 'Good condition with clean readable text and some minor normal shelf wear',
    fair: 'Fair condition — contains highlighting/notes but all pages and problem sets are fully intact',
  };

  const conditionText = conditionDescriptions[condition] || 'Good condition';
  const tagText = tags.length > 0 ? ` Highly recommended for ${tags.slice(0, 3).join(', ')}.` : '';

  return `${title} by ${author} in ${conditionText.toLowerCase()}.${tagText} Essential academic reference available for quick direct campus handoff!`;
}

/* =========================================================================
   2. AI Course Tags & Subject Suggester
   ========================================================================= */

export async function suggestCourseTags(title: string, author: string): Promise<string[]> {
  if (!title && !author) return [];

  const prompt = `Suggest 4 to 6 relevant campus course codes and subject tags for this textbook.
Title: ${title}
Author: ${author}

Return ONLY a JSON array of clean lowercase strings without punctuation, e.g. ["cs201", "algorithms", "data-structures", "computer-science", "semester-3"]. No markdown or explanations.`;

  const raw = await callGemini(prompt);
  if (raw) {
    try {
      const cleaned = raw.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleaned);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((t) => String(t).toLowerCase().replace(/[^a-z0-9-]/g, '')).filter(Boolean);
      }
    } catch {
      // JSON parse fallback
    }
  }

  // Smart heuristic tag generation fallback
  const fallbackTags: string[] = [];
  const lower = (title + ' ' + author).toLowerCase();

  if (lower.includes('algorithm') || lower.includes('cormen')) fallbackTags.push('cs201', 'algorithms', 'cs-core');
  if (lower.includes('calculus') || lower.includes('stewart')) fallbackTags.push('math101', 'calculus', 'stem');
  if (lower.includes('operating') || lower.includes('silberschatz')) fallbackTags.push('cs301', 'os', 'systems');
  if (lower.includes('chemistry') || lower.includes('organic')) fallbackTags.push('chem101', 'chemistry', 'pre-med');
  if (lower.includes('database') || lower.includes('sql')) fallbackTags.push('cs250', 'databases', 'sql');
  if (lower.includes('psychology')) fallbackTags.push('psych101', 'social-sciences');
  if (lower.includes('economics') || lower.includes('micro') || lower.includes('macro')) fallbackTags.push('econ101', 'business', 'economics');
  if (lower.includes('physics') || lower.includes('mechanics')) fallbackTags.push('phys101', 'physics', 'engineering');

  if (fallbackTags.length === 0) {
    const words = title.toLowerCase().split(/\s+/).filter((w) => w.length > 4).slice(0, 3);
    fallbackTags.push(...words, 'textbook', 'undergrad');
  }

  return [...new Set(fallbackTags)];
}

/* =========================================================================
   3. AI Fair Campus Price Estimator
   ========================================================================= */

export async function estimateFairPrice(
  title: string,
  author: string,
  condition: string,
  currentPrice?: number
): Promise<PriceEstimateResult> {
  const prompt = `Estimate the fair campus resale price for a used college textbook.
Title: ${title}
Author: ${author}
Condition: ${condition}
${currentPrice ? `Seller's Proposed Price: $${currentPrice}` : ''}

Respond in STRICT JSON format with:
{
  "recommendedPrice": number,
  "minPrice": number,
  "maxPrice": number,
  "estimatedRetail": number,
  "savingsPercentage": number,
  "reasoning": "brief 1-2 sentence rationale explaining fair campus price compared to bookstore MSRP"
}`;

  const raw = await callGemini(prompt);
  if (raw) {
    try {
      const cleaned = raw.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleaned);
      if (parsed.recommendedPrice && parsed.estimatedRetail) {
        return {
          recommendedPrice: Math.round(parsed.recommendedPrice),
          minPrice: Math.round(parsed.minPrice || parsed.recommendedPrice * 0.8),
          maxPrice: Math.round(parsed.maxPrice || parsed.recommendedPrice * 1.2),
          estimatedRetail: Math.round(parsed.estimatedRetail),
          savingsPercentage: Math.round(parsed.savingsPercentage || ((parsed.estimatedRetail - parsed.recommendedPrice) / parsed.estimatedRetail) * 100),
          reasoning: parsed.reasoning || 'Fair student-to-student price offering substantial savings over campus bookstore list price.',
        };
      }
    } catch {
      // fallback below
    }
  }

  // Fallback calculation
  const estimatedRetail = 120;
  const conditionMultipliers: Record<string, number> = {
    new: 0.65,
    'like-new': 0.50,
    good: 0.38,
    fair: 0.25,
  };
  const multiplier = conditionMultipliers[condition] || 0.40;
  const recommended = Math.round(estimatedRetail * multiplier);

  return {
    recommendedPrice: recommended,
    minPrice: Math.max(10, Math.round(recommended * 0.8)),
    maxPrice: Math.round(recommended * 1.25),
    estimatedRetail,
    savingsPercentage: Math.round(((estimatedRetail - recommended) / estimatedRetail) * 100),
    reasoning: `Based on average college textbook retail (~$${estimatedRetail}) and ${condition} condition, students typically transact at $${recommended} with zero platform fees.`,
  };
}

/* =========================================================================
   4. AI Syllabus & Smart Course Matcher
   ========================================================================= */

export async function matchSyllabusOrQuery(
  syllabusText: string,
  availableListings: Listing[]
): Promise<SyllabusMatchResult> {
  const listingsSummary = availableListings.map((l) => ({
    id: l.id,
    title: l.title,
    author: l.author,
    price: l.price,
    tags: l.tags,
  }));

  const prompt = `You are an academic advisor for college students.
Student's Course Syllabus / Query:
"""
${syllabusText}
"""

Available Campus Textbooks:
${JSON.stringify(listingsSummary, null, 2)}

Analyze the syllabus and match the best textbooks from the available inventory.
Return a STRICT JSON response:
{
  "matchedListingIds": ["id1", "id2"],
  "courseSummary": "Brief 1-2 sentence overview of core subjects identified",
  "recommendations": [
    {
      "listingId": "matching id if in inventory or null",
      "bookTitle": "Recommended textbook title",
      "whyNeeded": "Why this specific textbook or topic is critical for this syllabus",
      "topicsCovered": ["topic1", "topic2"]
    }
  ]
}`;

  const raw = await callGemini(prompt);
  if (raw) {
    try {
      const cleaned = raw.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleaned);
      if (parsed && Array.isArray(parsed.matchedListingIds)) {
        return parsed;
      }
    } catch {
      // fallback
    }
  }

  // Fallback heuristic matcher
  const matched = availableListings.filter((l) => {
    const hay = (l.title + ' ' + l.author + ' ' + l.tags.join(' ')).toLowerCase();
    const queryWords = syllabusText.toLowerCase().split(/\s+/).filter((w) => w.length > 3);
    return queryWords.some((w) => hay.includes(w));
  });

  return {
    matchedListingIds: matched.map((m) => m.id),
    courseSummary: 'Identified academic course requirements from your query.',
    recommendations: matched.slice(0, 3).map((m) => ({
      listingId: m.id,
      bookTitle: m.title,
      whyNeeded: `Covers key modules matching your course query for $${m.price}.`,
      topicsCovered: m.tags,
    })),
  };
}

/* =========================================================================
   5. AI Campus Book Copilot Assistant (Interactive Q&A)
   ========================================================================= */

export async function askCampusCopilot(
  userQuery: string,
  chatHistory: { role: 'user' | 'assistant'; content: string }[],
  availableListings: Listing[]
): Promise<string> {
  const listingsOverview = availableListings.slice(0, 15).map((l) =>
    `• "${l.title}" by ${l.author} ($${l.price}, condition: ${l.condition}, tags: ${l.tags.join(', ')}) [ID: ${l.id}]`
  ).join('\n');

  const historyFormatted = chatHistory.slice(-4).map((m) => `${m.role.toUpperCase()}: ${m.content}`).join('\n');

  const systemInstruction = `You are the CampusMarket AI Copilot — an intelligent, friendly university academic assistant.
Your goal is to help students find required textbooks, compare editions, understand course requirements, estimate savings, and give honest study advice.

Currently Available Campus Listings:
${listingsOverview}

Guidelines:
- Keep answers concise, helpful, and student-focused.
- If a relevant book is in the listings, mention its title and price!
- Mention how direct student handoffs save money and hassle.
- If they ask for study tips or topic summaries for books like Cormen, Stewart, or Silberschatz, give clear, encouraging academic explanations.`;

  const prompt = `${historyFormatted ? `Conversation History:\n${historyFormatted}\n\n` : ''}User Query: ${userQuery}

CampusMarket AI Copilot:`;

  const response = await callGemini(prompt, systemInstruction);
  if (response) return response;

  return `I'm here to help you navigate campus textbooks! We currently have ${availableListings.length} verified listings on campus including books for Computer Science, Mathematics, Chemistry, and more. What subject or course code are you preparing for this semester?`;
}

