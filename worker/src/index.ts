import { buildCorsHeaders, jsonResponse, type Env } from "./cors";
import { sendEnquiryNotificationEmail } from "./email";
import { createStreamingChatResponse, generateLekkaReply } from "./gemini";
import { insertEnquiryToSupabase } from "./supabase";
import { validateChatPayload, validateEnquiryInput } from "./validate";

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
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
            supabase: Boolean(env.SUPABASE_URL && env.SUPABASE_SERVICE_ROLE_KEY),
          },
        },
        200,
        corsHeaders
      );
    }

    if (request.method === "POST" && path === "/api/chat") {
      let body: unknown;
      try {
        body = await request.json();
      } catch {
        return jsonResponse({ error: "Invalid JSON body." }, 400, corsHeaders);
      }

      const validation = validateChatPayload(body);
      if (!validation.ok) {
        return jsonResponse({ error: validation.error }, 400, corsHeaders);
      }

      const wantsStream =
        typeof body === "object" &&
        body !== null &&
        (body as { stream?: unknown }).stream === true;

      if (wantsStream) {
        return createStreamingChatResponse(env, validation.messages, corsHeaders);
      }

      try {
        const reply = await generateLekkaReply(env, validation.messages);
        return jsonResponse(reply, 200, corsHeaders);
      } catch (err) {
        const message = err instanceof Error ? err.message : "Unknown error";
        console.error("Chat endpoint error:", message);
        if (message === "GEMINI_NOT_CONFIGURED") {
          return jsonResponse(
            {
              error:
                "GEMINI_API_KEY is not configured on the Cloudflare Worker yet. Add it to worker/.dev.vars (local) or Wrangler secrets (production).",
            },
            503,
            corsHeaders
          );
        }
        if (message.startsWith("GEMINI_INVALID_KEY")) {
          return jsonResponse(
            {
              error:
                "Gemini API key appears invalid or restricted. Please re-check GEMINI_API_KEY in Wrangler secrets.",
              detail: message,
            },
            502,
            corsHeaders
          );
        }
        if (message === "GEMINI_RATE_LIMIT") {
          return jsonResponse(
            {
              error:
                "Lekka AI Assistant is receiving high traffic right now. Please try again in a few seconds or use the Enquiry form.",
            },
            429,
            corsHeaders
          );
        }
        return jsonResponse(
          {
            error: "Unable to process chat request right now.",
            detail: message.slice(0, 300),
          },
          502,
          corsHeaders
        );
      }
    }

    if (request.method === "POST" && path === "/api/enquiries") {
      let body: unknown;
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
        const emailResult = await sendEnquiryNotificationEmail(
          env,
          validation.data,
          saved.id
        );
        return jsonResponse(
          {
            success: true,
            enquiryId: saved.id,
            emailSent: emailResult.sent,
            message:
              "Success! Your enquiry has been submitted. We will get back to you within 24 hours.",
          },
          201,
          corsHeaders
        );
      } catch (err) {
        const message = err instanceof Error ? err.message : "Unknown error";
        if (message === "SUPABASE_NOT_CONFIGURED") {
          return jsonResponse(
            {
              error:
                "Supabase credentials are not configured on the Cloudflare Worker yet. Add SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.",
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
  },
};

export default worker;
