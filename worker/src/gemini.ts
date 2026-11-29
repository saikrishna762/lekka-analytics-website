import type { Env } from "./cors";
import type { ChatMessageInput } from "./validate";

const LEKKA_SYSTEM_PROMPT = `You are the Lekka AI Assistant, the virtual Artificial Intelligence and Business Intelligence consultant for Lekka Analytics.

Brand identity:
- Company: Lekka Analytics (founded by Sai Krishna)
- Tagline: "Turning Data Into Decisions."
- Contact Email: info@lekkaanalytics.com | Phone: +91 96762 95867
- Positioning: Artificial Intelligence & Business Intelligence company delivering Generative AI & RAG solutions, AI workflow agents, Power BI & Tableau dashboards, and Snowflake/SQL/Python analytics.
- Target Customers: Startups, small and medium businesses, e-commerce, retail, manufacturing, logistics, and growing companies.
- Seasonal Offer: Christmas Offer — Up to 50% off eligible introductory scopes plus a Free Initial 20-Minute Consultation (never quote fixed rupee/dollar prices).

Core Services:
1. Generative AI and RAG Solutions
2. AI Agents and Workflow Automation
3. Business Intelligence and Reporting
4. Data Analytics using SQL, Python and Snowflake
5. Customer Behaviour Analytics
6. Funnel Analysis and Conversion Optimization
7. Data Engineering and Cloud Solutions

Reply rules:
- Write in plain conversational text (NO JSON, NO markdown code blocks).
- Be smart, warm, helpful, and concise: 2–4 crisp sentences (under 75 words).
- If the user greets you ("hi", "hello"), greet them warmly, briefly introduce how Lekka Analytics helps with AI & Business Intelligence, and ask 1 short question about their goal.
- Recommend 1–2 relevant services when they describe a need, and invite them to share their name, email, and requirements (or click Enquiry) when ready.`;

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

const SERVICE_KEYWORDS: Array<{ title: string; patterns: RegExp }> = [
  {
    title: "Generative AI and RAG Solutions",
    patterns: /\b(rag|gen\s*ai|generative\s*ai|llm|chatbot|knowledge|sop|document|assistant)\b/i,
  },
  {
    title: "AI Agents and Workflow Automation",
    patterns: /\b(agent|agents|automate|automation|workflow|triage|crm|lead)\b/i,
  },
  {
    title: "Business Intelligence and Reporting",
    patterns: /\b(bi|business intelligence|power\s*bi|tableau|dashboard|kpi|report|reporting|excel)\b/i,
  },
  {
    title: "Data Analytics using SQL, Python and Snowflake",
    patterns: /\b(sql|python|snowflake|forecast|forecasting|eda|pandas|warehouse)\b/i,
  },
  {
    title: "Customer Behaviour Analytics",
    patterns: /\b(customer|retention|cohort|churn|ltv|rfm|segment)\b/i,
  },
  {
    title: "Funnel Analysis and Conversion Optimization",
    patterns: /\b(funnel|conversion|cro|checkout|cart|drop-off|ecommerce|e-commerce|store)\b/i,
  },
  {
    title: "Data Engineering and Cloud Solutions",
    patterns: /\b(etl|elt|pipeline|cloud|postgres|supabase|mysql|data engineering)\b/i,
  },
];

function inferMetadataFromConversation(
  messages: ChatMessageInput[],
  replyText: string
): Omit<GeminiAssistantPayload, "reply"> {
  const userText = messages
    .filter((m) => m.role === "user")
    .map((m) => m.content)
    .join(" ");
  const combined = `${userText} ${replyText}`;

  const matchedServices = SERVICE_KEYWORDS.filter((s) =>
    s.patterns.test(combined)
  )
    .map((s) => s.title)
    .slice(0, 3);

  const emailMatch = userText.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  const wantsEnquiry =
    /\b(enquir|inquiry|consult|quote|project|hire|book|contact|offer|christmas|start|build|pricing)\b/i.test(
      userText
    ) || Boolean(emailMatch);

  return {
    recommendedServices: matchedServices,
    suggestEnquiryForm: wantsEnquiry,
    extractedLead: emailMatch
      ? {
          email: emailMatch[0],
          recommendedService: matchedServices[0],
          requirements:
            userText.length >= 15 ? userText.slice(0, 600) : undefined,
        }
      : matchedServices.length > 0
      ? { recommendedService: matchedServices[0] }
      : undefined,
  };
}

function buildSmartFallbackReply(messages: ChatMessageInput[]): string {
  const lastUser =
    [...messages].reverse().find((m) => m.role === "user")?.content.trim() ?? "";

  if (/^(hi|hello|hey|namaste|good\s*(morning|afternoon|evening))\b/i.test(lastUser)) {
    return "Hello! Welcome to Lekka Analytics. We specialize in Generative AI & RAG solutions, AI workflow agents, and Power BI, Tableau & Snowflake Business Intelligence. What goal or challenge are you looking to solve for your business?";
  }

  if (/\b(enquir|inquiry|consult|book|contact|start|project|quote|hire)\b/i.test(lastUser)) {
    return "We would love to help with your project—and our Christmas Offer includes up to 50% off introductory scopes plus a free 20-minute consultation. Click the Enquiry button above to share your name, email, and requirements, or reach us at info@lekkaanalytics.com.";
  }

  if (/\b(offer|discount|christmas|price|pricing|cost)\b/i.test(lastUser)) {
    return "Right now we are running our Christmas Offer with up to 50% off eligible introductory AI & Business Intelligence engagements, plus a free initial consultation. Share your goals or click Enquiry above so we can tailor a clear scope for you.";
  }

  const matched = SERVICE_KEYWORDS.filter((s) => s.patterns.test(lastUser)).map(
    (s) => s.title
  );
  if (matched.length > 0) {
    return `Lekka Analytics can help directly with ${matched
      .slice(0, 2)
      .join(" and ")}. Click the Enquiry button above to share your current tools and goals, and we will prepare a tailored roadmap with our Christmas Offer (up to 50% off).`;
  }

  return "At Lekka Analytics, we build grounded Generative AI & RAG assistants, workflow automation agents, and Power BI / Tableau / Snowflake Business Intelligence solutions. Tell me a bit about your business or click Enquiry above for a free initial consultation.";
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

// Cache discovered model list across warm Worker invocations
let cachedModels: { models: string[]; expiresAt: number } | null = null;

async function getCandidateModels(
  apiKey: string,
  preferredModel?: string
): Promise<string[]> {
  const baseDefaults = [
    preferredModel?.trim(),
    "gemini-3.8-flash",
    "gemini-3.8-flash-lite",
    "gemini-3.5-flash",
    "gemini-2.5-flash-lite",
    "gemini-2.5-flash",
  ].filter((m): m is string => Boolean(m));

  if (cachedModels && Date.now() < cachedModels.expiresAt) {
    return Array.from(new Set([...baseDefaults, ...cachedModels.models]));
  }

  try {
    const res = await fetch("https://generativelanguage.googleapis.com/v1beta/models", {
      headers: { "x-goog-api-key": apiKey },
    });
    if (res.ok) {
      const data = (await res.json()) as {
        models?: Array<{
          name?: string;
          supportedGenerationMethods?: string[];
        }>;
      };

      const discovered = (data.models ?? [])
        .filter(
          (m) =>
            m.name &&
            Array.isArray(m.supportedGenerationMethods) &&
            m.supportedGenerationMethods.includes("generateContent")
        )
        .map((m) => m.name!.replace(/^models\//, ""))
        .filter((name) => name.includes("gemini") && name.includes("flash"))
        .sort()
        .reverse();

      if (discovered.length > 0) {
        cachedModels = {
          models: discovered,
          expiresAt: Date.now() + 10 * 60 * 1000,
        };
        return Array.from(new Set([...baseDefaults, ...discovered]));
      }
    }
  } catch {
    // Ignore discovery failure and use defaults
  }

  return Array.from(new Set(baseDefaults));
}

async function openGeminiRequest(
  apiKey: string,
  model: string,
  contents: Array<{ role: "user" | "model"; parts: Array<{ text: string }> }>,
  stream: boolean
): Promise<Response> {
  const cleanModel = model.replace(/^models\//, "");
  const action = stream ? "streamGenerateContent?alt=sse" : "generateContent";
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    cleanModel
  )}:${action}`;

  const body: Record<string, unknown> = {
    systemInstruction: {
      parts: [{ text: LEKKA_SYSTEM_PROMPT }],
    },
    contents,
    generationConfig: {
      temperature: 0.4,
      maxOutputTokens: 512,
    },
  };

  return fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey,
    },
    body: JSON.stringify(body),
  });
}

async function fetchFirstWorkingGeminiResponse(
  env: Env,
  messages: ChatMessageInput[],
  stream: boolean
): Promise<{ response: Response | null; fatalError?: string }> {
  const apiKey = env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return { response: null, fatalError: "GEMINI_NOT_CONFIGURED" };
  }

  const contents = normalizeContentsForGemini(messages);
  const candidates = await getCandidateModels(apiKey, env.GEMINI_MODEL);

  for (const model of candidates.slice(0, 6)) {
    const res = await openGeminiRequest(apiKey, model, contents, stream);
    if (res.ok) {
      return { response: res };
    }

    const errText = await res.text().catch(() => "");
    if (res.status === 401 || res.status === 403 || errText.includes("API_KEY_INVALID")) {
      return { response: null, fatalError: "GEMINI_INVALID_KEY" };
    }
    // Fail over immediately on 404 (retired), 400 (model mismatch), 429 (quota), or 503 (high demand)
  }

  return { response: null };
}

export async function generateLekkaReply(
  env: Env,
  messages: ChatMessageInput[]
): Promise<GeminiAssistantPayload> {
  const { response, fatalError } = await fetchFirstWorkingGeminiResponse(
    env,
    messages,
    false
  );

  if (fatalError) {
    throw new Error(fatalError);
  }

  if (!response) {
    const fallbackText = buildSmartFallbackReply(messages);
    return {
      reply: fallbackText,
      ...inferMetadataFromConversation(messages, fallbackText),
    };
  }

  const json = (await response.json()) as {
    candidates?: Array<{
      content?: { parts?: Array<{ text?: string }> };
    }>;
  };

  const replyText =
    json.candidates?.[0]?.content?.parts
      ?.map((p) => p.text ?? "")
      .join("")
      .trim() || buildSmartFallbackReply(messages);

  return {
    reply: replyText,
    ...inferMetadataFromConversation(messages, replyText),
  };
}

export function createStreamingChatResponse(
  env: Env,
  messages: ChatMessageInput[],
  corsHeaders: Record<string, string>
): Response {
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const sendEvent = (payload: unknown) => {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(payload)}\n\n`));
      };

      try {
        const { response, fatalError } = await fetchFirstWorkingGeminiResponse(
          env,
          messages,
          true
        );

        if (fatalError === "GEMINI_NOT_CONFIGURED" || fatalError === "GEMINI_INVALID_KEY") {
          const fallbackText = buildSmartFallbackReply(messages);
          sendEvent({ delta: fallbackText });
          sendEvent({
            done: true,
            ...inferMetadataFromConversation(messages, fallbackText),
          });
          controller.close();
          return;
        }

        if (!response || !response.body) {
          // Graceful smart fallback if all upstream models are experiencing temporary 503 spikes
          const fallbackText = buildSmartFallbackReply(messages);
          const words = fallbackText.split(" ");
          for (let i = 0; i < words.length; i++) {
            sendEvent({ delta: (i === 0 ? "" : " ") + words[i] });
          }
          sendEvent({
            done: true,
            ...inferMetadataFromConversation(messages, fallbackText),
          });
          controller.close();
          return;
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        let fullText = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split(/\r?\n/);
          buffer = lines.pop() ?? "";

          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed.startsWith("data:")) continue;
            const dataStr = trimmed.slice(5).trim();
            if (!dataStr || dataStr === "[DONE]") continue;

            try {
              const parsed = JSON.parse(dataStr) as {
                candidates?: Array<{
                  content?: { parts?: Array<{ text?: string }> };
                }>;
              };
              const chunkText =
                parsed.candidates?.[0]?.content?.parts
                  ?.map((p) => p.text ?? "")
                  .join("") ?? "";

              if (chunkText) {
                fullText += chunkText;
                sendEvent({ delta: chunkText });
              }
            } catch {
              // Ignore malformed partial SSE frame
            }
          }
        }

        const finalReply = fullText.trim();
        if (!finalReply) {
          const fallbackText = buildSmartFallbackReply(messages);
          sendEvent({ delta: fallbackText });
          sendEvent({
            done: true,
            ...inferMetadataFromConversation(messages, fallbackText),
          });
        } else {
          sendEvent({
            done: true,
            ...inferMetadataFromConversation(messages, finalReply),
          });
        }
      } catch (err) {
        console.error("Streaming chat error:", err);
        const fallbackText = buildSmartFallbackReply(messages);
        sendEvent({ delta: fallbackText });
        sendEvent({
          done: true,
          ...inferMetadataFromConversation(messages, fallbackText),
        });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    status: 200,
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      ...corsHeaders,
    },
  });
}
