export interface ChatMessageInput {
  role: "user" | "assistant";
  content: string;
}

export interface EnquiryInput {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  businessType?: string;
  serviceInterest?: string;
  requirements: string;
  source: "contact_form" | "ai_assistant";
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s().-]{7,25}$/;

export function validateChatPayload(
  raw: unknown
): { ok: true; messages: ChatMessageInput[] } | { ok: false; error: string } {
  if (!raw || typeof raw !== "object") {
    return { ok: false, error: "Invalid request body." };
  }

  const candidate = (raw as { messages?: unknown }).messages;
  if (!Array.isArray(candidate) || candidate.length === 0) {
    return { ok: false, error: "At least one chat message is required." };
  }

  if (candidate.length > 20) {
    return { ok: false, error: "Conversation history limit exceeded." };
  }

  const cleaned: ChatMessageInput[] = [];
  for (const item of candidate) {
    if (!item || typeof item !== "object") {
      return { ok: false, error: "Invalid message item." };
    }
    const role = (item as { role?: unknown }).role;
    const content = (item as { content?: unknown }).content;
    if (role !== "user" && role !== "assistant") {
      return { ok: false, error: "Unsupported message role." };
    }
    if (typeof content !== "string" || content.trim().length === 0) {
      return { ok: false, error: "Message content cannot be empty." };
    }
    if (content.length > 2000) {
      return { ok: false, error: "Individual message exceeds 2,000 characters." };
    }
    cleaned.push({ role, content: content.trim() });
  }

  return { ok: true, messages: cleaned };
}

export function validateEnquiryInput(
  raw: unknown
): { ok: true; data: EnquiryInput } | { ok: false; error: string } {
  if (!raw || typeof raw !== "object") {
    return { ok: false, error: "Invalid enquiry payload." };
  }

  const body = raw as Record<string, unknown>;
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : undefined;
  const company = typeof body.company === "string" ? body.company.trim() : undefined;
  const businessType =
    typeof body.businessType === "string" ? body.businessType.trim() : undefined;
  const serviceInterest =
    typeof body.serviceInterest === "string"
      ? body.serviceInterest.trim()
      : undefined;
  const requirements =
    typeof body.requirements === "string" ? body.requirements.trim() : "";
  const source =
    body.source === "ai_assistant" ? "ai_assistant" : "contact_form";

  if (name.length < 2 || name.length > 120) {
    return {
      ok: false,
      error: "Full name must be between 2 and 120 characters.",
    };
  }

  if (!EMAIL_REGEX.test(email) || email.length > 254) {
    return { ok: false, error: "Please provide a valid email address." };
  }

  if (phone && !PHONE_REGEX.test(phone)) {
    return {
      ok: false,
      error: "Please enter a valid contact number (or leave it blank).",
    };
  }

  if (requirements.length < 15 || requirements.length > 4000) {
    return {
      ok: false,
      error: "Project requirements must be between 15 and 4,000 characters.",
    };
  }

  return {
    ok: true,
    data: {
      name,
      email,
      phone: phone ? phone.slice(0, 25) : undefined,
      company: company?.slice(0, 140),
      businessType: businessType?.slice(0, 80),
      serviceInterest: serviceInterest?.slice(0, 140),
      requirements,
      source,
    },
  };
}
