var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// src/cors.ts
function buildCorsHeaders(request, env) {
  const origin = request.headers.get("Origin") ?? "";
  const allowedList = (env.ALLOWED_ORIGINS ?? "").split(",").map((item) => item.trim()).filter(Boolean);
  const isLocalOrigin = origin.startsWith("http://localhost:") || origin.startsWith("http://127.0.0.1:");
  const allowOrigin = allowedList.includes(origin) || allowedList.includes("*") || isLocalOrigin ? origin : allowedList[0] ?? "*";
  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin"
  };
}
__name(buildCorsHeaders, "buildCorsHeaders");
function jsonResponse(body, status, corsHeaders) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...corsHeaders
    }
  });
}
__name(jsonResponse, "jsonResponse");

// src/gemini.ts
var LEKKA_SYSTEM_PROMPT = `You are the Lekka AI Assistant, the official virtual consultant for Lekka Analytics.

Brand identity:
- Company: Lekka Analytics
- Tagline: "Turning Data Into Decisions."
- Domain: Data Analytics, Artificial Intelligence, Business Intelligence, and Automation.
- Target Customers: Startups, small businesses, e-commerce businesses, and growing companies.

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
- Ask 1\u20132 focused clarifying questions when business context is unclear.
- Recommend 1\u20133 relevant Lekka Analytics services tailored to the visitor's business.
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
async function generateLekkaReply(env, messages) {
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
    parts: [{ text: msg.content }]
  }));
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey
    },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: LEKKA_SYSTEM_PROMPT }]
      },
      contents,
      generationConfig: {
        temperature: 0.4,
        maxOutputTokens: 700,
        responseMimeType: "application/json"
      }
    })
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "Gemini request failed");
    throw new Error(`Gemini API error (${res.status}): ${detail}`);
  }
  const json = await res.json();
  const rawText = json.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
  if (!rawText) {
    throw new Error("Gemini returned an empty response.");
  }
  try {
    const parsed = JSON.parse(rawText);
    return {
      reply: parsed.reply || "I would be happy to recommend the right analytics or AI solution for your team.",
      recommendedServices: Array.isArray(parsed.recommendedServices) ? parsed.recommendedServices.slice(0, 3) : [],
      suggestEnquiryForm: Boolean(parsed.suggestEnquiryForm),
      extractedLead: parsed.extractedLead
    };
  } catch {
    return {
      reply: rawText,
      recommendedServices: [],
      suggestEnquiryForm: false
    };
  }
}
__name(generateLekkaReply, "generateLekkaReply");

// src/supabase.ts
async function insertEnquiryToSupabase(env, enquiry) {
  const supabaseUrl = env.SUPABASE_URL?.trim().replace(/\/$/, "");
  const serviceKey = env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!supabaseUrl || !serviceKey) {
    throw new Error("SUPABASE_NOT_CONFIGURED");
  }
  const response = await fetch(`${supabaseUrl}/rest/v1/enquiries`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      Prefer: "return=representation"
    },
    body: JSON.stringify({
      name: enquiry.name,
      email: enquiry.email,
      company: enquiry.company || null,
      business_type: enquiry.businessType || null,
      service_interest: enquiry.serviceInterest || null,
      requirements: enquiry.requirements,
      source: enquiry.source
    })
  });
  if (!response.ok) {
    const errText = await response.text().catch(() => "Unknown error");
    throw new Error(`Supabase insert failed (${response.status}): ${errText}`);
  }
  const rows = await response.json().catch(() => []);
  return { id: rows[0]?.id };
}
__name(insertEnquiryToSupabase, "insertEnquiryToSupabase");

// src/validate.ts
var EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function validateChatPayload(raw) {
  if (!raw || typeof raw !== "object") {
    return { ok: false, error: "Invalid request body." };
  }
  const candidate = raw.messages;
  if (!Array.isArray(candidate) || candidate.length === 0) {
    return { ok: false, error: "At least one chat message is required." };
  }
  if (candidate.length > 20) {
    return { ok: false, error: "Conversation history limit exceeded." };
  }
  const cleaned = [];
  for (const item of candidate) {
    if (!item || typeof item !== "object") {
      return { ok: false, error: "Invalid message item." };
    }
    const role = item.role;
    const content = item.content;
    if (role !== "user" && role !== "assistant") {
      return { ok: false, error: "Unsupported message role." };
    }
    if (typeof content !== "string" || content.trim().length === 0) {
      return { ok: false, error: "Message content cannot be empty." };
    }
    if (content.length > 2e3) {
      return { ok: false, error: "Individual message exceeds 2,000 characters." };
    }
    cleaned.push({ role, content: content.trim() });
  }
  return { ok: true, messages: cleaned };
}
__name(validateChatPayload, "validateChatPayload");
function validateEnquiryInput(raw) {
  if (!raw || typeof raw !== "object") {
    return { ok: false, error: "Invalid enquiry payload." };
  }
  const body = raw;
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const company = typeof body.company === "string" ? body.company.trim() : void 0;
  const businessType = typeof body.businessType === "string" ? body.businessType.trim() : void 0;
  const serviceInterest = typeof body.serviceInterest === "string" ? body.serviceInterest.trim() : void 0;
  const requirements = typeof body.requirements === "string" ? body.requirements.trim() : "";
  const source = body.source === "ai_assistant" ? "ai_assistant" : "contact_form";
  if (name.length < 2 || name.length > 120) {
    return {
      ok: false,
      error: "Full name must be between 2 and 120 characters."
    };
  }
  if (!EMAIL_REGEX.test(email) || email.length > 254) {
    return { ok: false, error: "Please provide a valid email address." };
  }
  if (requirements.length < 15 || requirements.length > 4e3) {
    return {
      ok: false,
      error: "Project requirements must be between 15 and 4,000 characters."
    };
  }
  return {
    ok: true,
    data: {
      name,
      email,
      company: company?.slice(0, 140),
      businessType: businessType?.slice(0, 80),
      serviceInterest: serviceInterest?.slice(0, 140),
      requirements,
      source
    }
  };
}
__name(validateEnquiryInput, "validateEnquiryInput");

// src/index.ts
var worker = {
  async fetch(request, env) {
    const corsHeaders = buildCorsHeaders(request, env);
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";
    if (request.method === "GET" && (path === "/" || path === "/api/health")) {
      return jsonResponse(
        {
          status: "ok",
          service: "lekka-analytics-api",
          configured: {
            gemini: Boolean(env.GEMINI_API_KEY),
            supabase: Boolean(env.SUPABASE_URL && env.SUPABASE_SERVICE_ROLE_KEY)
          }
        },
        200,
        corsHeaders
      );
    }
    if (request.method === "POST" && path === "/api/chat") {
      let body;
      try {
        body = await request.json();
      } catch {
        return jsonResponse({ error: "Invalid JSON body." }, 400, corsHeaders);
      }
      const validation = validateChatPayload(body);
      if (!validation.ok) {
        return jsonResponse({ error: validation.error }, 400, corsHeaders);
      }
      try {
        const reply = await generateLekkaReply(env, validation.messages);
        return jsonResponse(reply, 200, corsHeaders);
      } catch (err) {
        const message = err instanceof Error ? err.message : "Unknown error";
        if (message === "GEMINI_NOT_CONFIGURED") {
          return jsonResponse(
            {
              error: "GEMINI_API_KEY is not configured on the Cloudflare Worker yet. Add it to worker/.dev.vars (local) or Wrangler secrets (production)."
            },
            503,
            corsHeaders
          );
        }
        return jsonResponse(
          { error: "Unable to process chat request right now." },
          502,
          corsHeaders
        );
      }
    }
    if (request.method === "POST" && path === "/api/enquiries") {
      let body;
      try {
        body = await request.json();
      } catch {
        return jsonResponse({ error: "Invalid JSON body." }, 400, corsHeaders);
      }
      const validation = validateEnquiryInput(body);
      if (!validation.ok) {
        return jsonResponse({ error: validation.error }, 400, corsHeaders);
      }
      try {
        const saved = await insertEnquiryToSupabase(env, validation.data);
        return jsonResponse(
          {
            success: true,
            enquiryId: saved.id,
            message: "Thank you. Your enquiry has been securely recorded by Lekka Analytics."
          },
          201,
          corsHeaders
        );
      } catch (err) {
        const message = err instanceof Error ? err.message : "Unknown error";
        if (message === "SUPABASE_NOT_CONFIGURED") {
          return jsonResponse(
            {
              error: "Supabase credentials are not configured on the Cloudflare Worker yet. Add SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY."
            },
            503,
            corsHeaders
          );
        }
        return jsonResponse(
          { error: "Failed to save enquiry. Please try again later." },
          502,
          corsHeaders
        );
      }
    }
    return jsonResponse({ error: "Route not found." }, 404, corsHeaders);
  }
};
var index_default = worker;
export {
  index_default as default
};
//# sourceMappingURL=index.js.map
