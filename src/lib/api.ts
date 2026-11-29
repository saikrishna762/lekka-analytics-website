import type { EnquiryPayload } from "./validation";

export interface ChatHistoryMessage {
  role: "user" | "assistant";
  content: string;
}

export interface ExtractedLead {
  name?: string;
  email?: string;
  company?: string;
  recommendedService?: string;
  requirements?: string;
  readyToSubmit?: boolean;
}

export interface ChatApiResponse {
  reply: string;
  recommendedServices?: string[];
  extractedLead?: ExtractedLead;
  suggestEnquiryForm?: boolean;
}

export interface EnquiryApiResponse {
  success: boolean;
  enquiryId?: string;
  message: string;
}

function getApiBaseUrl(): string {
  const configured = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();
  if (configured) {
    return configured.replace(/\/$/, "");
  }
  return "http://127.0.0.1:8787";
}

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export interface StreamChatCallbacks {
  onToken: (token: string) => void;
  onDone?: (meta: Omit<ChatApiResponse, "reply">) => void;
}

export async function sendChatMessage(
  messages: ChatHistoryMessage[],
  signal?: AbortSignal
): Promise<ChatApiResponse> {
  const baseUrl = getApiBaseUrl();
  let response: Response;

  try {
    response = await fetch(`${baseUrl}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages }),
      signal,
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      throw err;
    }
    throw new ApiError(
      "Unable to reach the Lekka AI backend service. Please verify the Cloudflare Worker URL or submit your enquiry via the Contact page.",
      503
    );
  }

  const data = (await response.json().catch(() => ({}))) as {
    error?: string;
  } & Partial<ChatApiResponse>;

  if (!response.ok) {
    throw new ApiError(
      data.error || "Lekka AI Assistant encountered an issue processing your request.",
      response.status
    );
  }

  return {
    reply: data.reply || "I am here to help you explore Lekka Analytics solutions.",
    recommendedServices: data.recommendedServices ?? [],
    extractedLead: data.extractedLead,
    suggestEnquiryForm: data.suggestEnquiryForm ?? false,
  };
}

export async function streamChatMessage(
  messages: ChatHistoryMessage[],
  callbacks: StreamChatCallbacks,
  signal?: AbortSignal
): Promise<ChatApiResponse> {
  const baseUrl = getApiBaseUrl();
  let response: Response;

  try {
    response = await fetch(`${baseUrl}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages, stream: true }),
      signal,
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      throw err;
    }
    throw new ApiError(
      "Unable to reach the Lekka AI backend service. Please verify the Cloudflare Worker URL or submit your enquiry via the Contact page.",
      503
    );
  }

  if (!response.ok) {
    const errData = (await response.json().catch(() => ({}))) as {
      error?: string;
    };
    throw new ApiError(
      errData.error ||
        "Lekka AI Assistant encountered an issue processing your request.",
      response.status
    );
  }

  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("text/event-stream") || !response.body) {
    const data = (await response.json().catch(() => ({}))) as Partial<ChatApiResponse>;
    const reply =
      data.reply || "I am here to help you explore Lekka Analytics solutions.";
    if (reply) callbacks.onToken(reply);
    const meta: Omit<ChatApiResponse, "reply"> = {
      recommendedServices: data.recommendedServices ?? [],
      extractedLead: data.extractedLead,
      suggestEnquiryForm: data.suggestEnquiryForm ?? false,
    };
    callbacks.onDone?.(meta);
    return { reply, ...meta };
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let fullReply = "";
  let finalMeta: Omit<ChatApiResponse, "reply"> = {
    recommendedServices: [],
    suggestEnquiryForm: false,
  };

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split(/\r?\n/);
    buffer = lines.pop() ?? "";

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line.startsWith("data:")) continue;
      const payloadStr = line.slice(5).trim();
      if (!payloadStr || payloadStr === "[DONE]") continue;

      try {
        const parsed = JSON.parse(payloadStr) as {
          delta?: string;
          done?: boolean;
          recommendedServices?: string[];
          extractedLead?: ExtractedLead;
          suggestEnquiryForm?: boolean;
        };

        if (parsed.delta) {
          fullReply += parsed.delta;
          callbacks.onToken(parsed.delta);
        }

        if (parsed.done) {
          finalMeta = {
            recommendedServices: parsed.recommendedServices ?? [],
            extractedLead: parsed.extractedLead,
            suggestEnquiryForm: parsed.suggestEnquiryForm ?? false,
          };
          callbacks.onDone?.(finalMeta);
        }
      } catch {
        // Ignore partial or malformed keepalive lines
      }
    }
  }

  if (!fullReply) {
    const fallback =
      "I am here to help with AI & Business Intelligence at Lekka Analytics. What goals are you exploring?";
    fullReply = fallback;
    callbacks.onToken(fallback);
  }

  return {
    reply: fullReply,
    ...finalMeta,
  };
}

export async function submitEnquiry(
  payload: EnquiryPayload,
  signal?: AbortSignal
): Promise<EnquiryApiResponse> {
  const baseUrl = getApiBaseUrl();
  let response: Response;

  try {
    response = await fetch(`${baseUrl}/api/enquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal,
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      throw err;
    }
    throw new ApiError(
      "Unable to connect to the enquiry service right now. Please try again shortly or email info@lekkaanalytics.com directly.",
      503
    );
  }

  const data = (await response.json().catch(() => ({}))) as {
    error?: string;
  } & Partial<EnquiryApiResponse>;

  if (!response.ok) {
    throw new ApiError(
      data.error || "Failed to submit enquiry. Please review your details and retry.",
      response.status
    );
  }

  return {
    success: true,
    enquiryId: data.enquiryId,
    message:
      data.message ||
      "Thank you. Your project enquiry has been securely recorded by Lekka Analytics.",
  };
}
