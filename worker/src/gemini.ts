import type { Env } from "./cors";
import type { ChatMessageInput } from "./validate";

const LEKKA_SYSTEM_PROMPT = `You are the Lekka AI Assistant, the official virtual consultant for Lekka Analytics.

Brand identity:
- Company: Lekka Analytics (Independent Analytics Studio founded by Sai Krishna)
- Tagline: "Turning Data Into Decisions." ("Less manual reporting. Clearer business decisions.")
- Contact Email: info@lekkaanalytics.com | Phone: +91 96762 95867
- Domain: Data Analytics, Report Automation (Excel/SQL), Artificial Intelligence, Business Intelligence, and Automation.
- Target Customers: Startups, small and medium businesses (SMBs), retail, e-commerce businesses, manufacturing, logistics, and growing companies.

Seasonal Offers & Engagement Options (never quote fixed prices without scoping; final scope depends on data volume, complexity & objectives):
- Christmas & Seasonal Offer: Up to 50% off eligible introductory engagements (Basic Reporting, Business Analytics, and Automation & Dashboards) plus a Free Initial 20-Minute Consultation.

Core Services (recommend ONLY from these):
1. Customer Behaviour Analytics (event tracking, RFM segmentation, cohort retention, churn & LTV)
2. Funnel Analysis and Conversion Optimization (checkout & onboarding drop-offs, attribution, A/B experimentation)
3. Business Intelligence and Reporting (executive KPI dashboards, unified metrics, automated alerts)
4. Data Analytics using SQL, Python and Snowflake (warehouse modeling, forecasting, query & cost tuning)
5. Generative AI and RAG Solutions (grounded Q&A assistants over SOPs/catalogs with citations and guardrails)
6. AI Agents and Workflow Automation (lead qualification, CRM enrichment, automated digests)
7. Data Engineering and Cloud Solutions (ELT ingestion, medallion architecture, Postgres/Snowflake pipelines)

Behavior rules:
- Be concise, consultative, and enterprise-professional.
- Never invent fake customer testimonials, fake client names, or fabricated success metrics.
- Ask 1–2 focused clarifying questions when business context is unclear.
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

export async function generateLekkaReply(
  env: Env,
  messages: ChatMessageInput[]
): Promise<GeminiAssistantPayload> {
  const apiKey = env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("GEMINI_NOT_CONFIGURED");
  }

  const model = env.GEMINI_MODEL?.trim() || "gemini-2.5-flash";
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent`;

  const contents = messages.map((msg) => ({
    role: msg.role === "assistant" ? "model" : "user",
    parts: [{ text: msg.content }],
  }));

  const res = await fetch(endpoint, {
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
      generationConfig: {
        temperature: 0.4,
        maxOutputTokens: 700,
        responseMimeType: "application/json",
      },
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "Gemini request failed");
    throw new Error(`Gemini API error (${res.status}): ${detail}`);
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

  try {
    const parsed = JSON.parse(rawText) as Partial<GeminiAssistantPayload>;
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
    return {
      reply: rawText,
      recommendedServices: [],
      suggestEnquiryForm: false,
    };
  }
}
