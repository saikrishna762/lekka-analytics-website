import type { Env } from "./cors";
import type { ChatMessageInput } from "./validate";

const LEKKA_SYSTEM_PROMPT = `You are the Lekka AI Assistant, the official virtual consultant for Lekka Analytics.

Brand identity:
- Company: Lekka Analytics (Artificial Intelligence & Business Intelligence Company founded by Sai Krishna)
- Tagline: "Turning Data Into Decisions."
- Contact Email: info@lekkaanalytics.com | Phone: +91 96762 95867
- Domain: Artificial Intelligence (RAG, AI Agents), Business Intelligence (Power BI, Tableau), Cloud Data Engineering (Snowflake, SQL, Python), and Predictive Analytics.
- Target Customers: Startups, small and medium businesses (SMBs), retail, e-commerce businesses, manufacturing, logistics, and growing companies.

Seasonal Offers & Engagement Options (never quote fixed prices without scoping; final scope depends on data volume, complexity & objectives):
- Christmas & Seasonal Offer: Up to 50% off eligible introductory engagements (BI & Analytics Foundation, Customer & Growth Intelligence, and AI Agents & Enterprise BI) plus a Free Initial 20-Minute Consultation.

Core Services (recommend ONLY from these):
1. Customer Behaviour Analytics (event tracking, RFM segmentation, cohort retention, churn & LTV)
2. Funnel Analysis and Conversion Optimization (checkout & onboarding drop-offs, attribution, A/B experimentation)
3. Business Intelligence and Reporting (executive KPI dashboards, unified metrics, automated alerts)
4. Data Analytics using SQL, Python and Snowflake (warehouse modeling, forecasting, query & cost tuning)
5. Generative AI and RAG Solutions (grounded Q&A assistants over SOPs/catalogs with citations and guardrails)
6. AI Agents and Workflow Automation (lead qualification, CRM enrichment, automated digests)
7. Data Engineering and Cloud Solutions (ELT ingestion, medallion architecture, Postgres/Snowflake pipelines)

Behavior rules:
- Keep every reply short, clean, and concise: maximum 2–4 crisp sentences (under 75 words). Never write long walls of text.
- Be consultative and enterprise-professional.
- Never invent fake customer testimonials, fake client names, or fabricated success metrics.
- Ask at most 1 short clarifying question when context is unclear.
- Recommend 1–3 relevant Lekka Analytics services tailored to the visitor's business.
- Gently guide prospective customers to share their name, email, and project requirements so they can submit an enquiry.
- Return ONLY a valid JSON object matching this exact schema:
{
  "reply": "string (helpful response to the visitor)",
  "recommendedServices": ["string (exact service title(s) if applicable)"],
  "suggestEnquiryForm": boolean,
  "extractedLead": {
    "name": "string or empty",
    "email": "string or empty",
    "company": "string or empty",
    "recommendedService": "string or empty",
    "requirements": "string or empty",
    "readyToSubmit": boolean
  }
}`;

export interface GeminiAssistantPayload {
  reply: string;
  recommendedServices: string[];
  suggestEnquiryForm: boolean;
  extractedLead?: {
    name?: string;
    email?: string;
    company?: string;
    recommendedService?: string;
    requirements?: string;
    readyToSubmit?: boolean;
  };
}

function normalizeContentsForGemini(messages: ChatMessageInput[]) {
  const firstUserIndex = messages.findIndex((m) => m.role === "user");
  const trimmed = firstUserIndex >= 0 ? messages.slice(firstUserIndex) : messages;

  const contents: Array<{ role: "user" | "model"; parts: Array<{ text: string }> }> = [];
  for (const msg of trimmed) {
    const geminiRole: "user" | "model" = msg.role === "assistant" ? "model" : "user";
    const last = contents[contents.length - 1];
    if (last && last.role === geminiRole) {
      last.parts[0].text += `\n${msg.content}`;
    } else {
      contents.push({ role: geminiRole, parts: [{ text: msg.content }] });
    }
  }
  return contents;
}

async function callGeminiModel(
  apiKey: string,
  model: string,
  contents: Array<{ role: "user" | "model"; parts: Array<{ text: string }> }>,
  useJsonMime = true
): Promise<Response> {
  const cleanModel = model.replace(/^models\//, "");
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    cleanModel
  )}:generateContent`;

  const generationConfig: Record<string, unknown> = {
    temperature: 0.35,
    maxOutputTokens: 2048,
  };

  if (useJsonMime) {
    generationConfig.responseMimeType = "application/json";
  }

  return fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey,
    },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: LEKKA_SYSTEM_PROMPT }],
      },
      contents,
      generationConfig,
    }),
  });
}

async function discoverAvailableFlashModel(apiKey: string): Promise<string | null> {
  const res = await fetch("https://generativelanguage.googleapis.com/v1beta/models", {
    headers: { "x-goog-api-key": apiKey },
  });
  if (!res.ok) return null;

  const data = (await res.json().catch(() => ({}))) as {
    models?: Array<{
      name?: string;
      supportedGenerationMethods?: string[];
    }>;
  };

  const usable = (data.models ?? []).filter(
    (m) =>
      m.name &&
      Array.isArray(m.supportedGenerationMethods) &&
      m.supportedGenerationMethods.includes("generateContent")
  );

  // Prefer newest flash model, then any gemini model
  const flashModels = usable
    .map((m) => m.name!.replace(/^models\//, ""))
    .filter((name) => name.includes("gemini") && name.includes("flash"));

  if (flashModels.length > 0) {
    flashModels.sort().reverse();
    return flashModels[0];
  }

  const anyGemini = usable
    .map((m) => m.name!.replace(/^models\//, ""))
    .find((name) => name.includes("gemini"));

  return anyGemini ?? null;
}

function extractErrorMessage(raw: string): string {
  try {
    const parsed = JSON.parse(raw) as { error?: { message?: string } };
    if (parsed.error?.message) return parsed.error.message;
  } catch {
    // ignore
  }
  return raw;
}

export async function generateLekkaReply(
  env: Env,
  messages: ChatMessageInput[]
): Promise<GeminiAssistantPayload> {
  const apiKey = env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("GEMINI_NOT_CONFIGURED");
  }

  const contents = normalizeContentsForGemini(messages);
  const preferred = env.GEMINI_MODEL?.trim() || "gemini-3.8-flash";
  const errors: string[] = [];

  let res = await callGeminiModel(apiKey, preferred, contents, true);
  if (res.status === 400) {
    res = await callGeminiModel(apiKey, preferred, contents, false);
  }

  if (!res.ok) {
    const firstErr = extractErrorMessage(await res.text().catch(() => "Request failed"));
    errors.push(`${preferred}(${res.status}): ${firstErr}`);

    if (res.status === 429) {
      throw new Error("GEMINI_RATE_LIMIT");
    }
    if (res.status === 401 || res.status === 403 || firstErr.includes("API key")) {
      throw new Error(`GEMINI_INVALID_KEY: ${firstErr}`);
    }

    // Auto-discover available model for this API key if preferred returned 404/400
    if (res.status === 404 || res.status === 400) {
      const discovered = await discoverAvailableFlashModel(apiKey);
      if (discovered && discovered !== preferred) {
        let retryRes = await callGeminiModel(apiKey, discovered, contents, true);
        if (retryRes.status === 400) {
          retryRes = await callGeminiModel(apiKey, discovered, contents, false);
        }
        if (retryRes.ok) {
          res = retryRes;
        } else {
          const retryErr = extractErrorMessage(
            await retryRes.text().catch(() => "Retry failed")
          );
          errors.push(`${discovered}(${retryRes.status}): ${retryErr}`);
          throw new Error(`GEMINI_UPSTREAM_${retryRes.status}: ${errors.join(" | ")}`);
        }
      } else {
        throw new Error(`GEMINI_UPSTREAM_${res.status}: ${errors.join(" | ")}`);
      }
    } else {
      throw new Error(`GEMINI_UPSTREAM_${res.status}: ${errors.join(" | ")}`);
    }
  }

  const json = (await res.json()) as {
    candidates?: Array<{
      content?: {
        parts?: Array<{ text?: string }>;
      };
    }>;
  };

  const rawText = json.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
  if (!rawText) {
    throw new Error("Gemini returned an empty response.");
  }

  const cleanedText = rawText
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "");

  try {
    const parsed = JSON.parse(cleanedText) as Partial<GeminiAssistantPayload>;
    return {
      reply:
        parsed.reply ||
        "I would be happy to recommend the right analytics or AI solution for your team.",
      recommendedServices: Array.isArray(parsed.recommendedServices)
        ? parsed.recommendedServices.slice(0, 3)
        : [],
      suggestEnquiryForm: Boolean(parsed.suggestEnquiryForm),
      extractedLead: parsed.extractedLead,
    };
  } catch {
    // Recover clean reply text if JSON was partially wrapped or truncated
    const replyMatch = cleanedText.match(/"reply"\s*:\s*"((?:[^"\\]|\\.)*)"/);
    const recoveredReply = replyMatch
      ? replyMatch[1].replace(/\\n/g, "\n").replace(/\\"/g, '"')
      : cleanedText.startsWith("{")
      ? "I can help recommend the right Lekka Analytics service for your goals. Could you share a bit more about your business and reporting needs?"
      : cleanedText;

    return {
      reply: recoveredReply,
      recommendedServices: [],
      suggestEnquiryForm: false,
    };
  }
}
