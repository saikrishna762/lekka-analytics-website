"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  Bot,
  CheckCircle2,
  ClipboardList,
  Loader2,
  MessageSquare,
  Send,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { SERVICES } from "@/data/services";
import {
  ApiError,
  streamChatMessage,
  submitEnquiry,
  type ChatHistoryMessage,
} from "@/lib/api";
import { validateEnquiryPayload } from "@/lib/validation";

interface DisplayMessage extends ChatHistoryMessage {
  id: string;
  recommendedServices?: string[];
  error?: boolean;
}

const INITIAL_MESSAGE: DisplayMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Welcome to Lekka Analytics. I am the Lekka AI Assistant. Tell me a bit about your business and reporting or AI goals—I can explain our services, share our Christmas offer (up to 50% off), or help submit your enquiry.",
};

const QUICK_PROMPTS = [
  "Recommend analytics for an e-commerce store",
  "How do you automate manual Excel reports?",
  "Tell me about Generative AI & RAG solutions",
  "I want to submit a project enquiry",
];

let messageSeq = 0;
function createMessageId(prefix: string): string {
  messageSeq += 1;
  return `${prefix}-${messageSeq}`;
}

export function LekkaAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<DisplayMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [showLeadForm, setShowLeadForm] = useState(false);
  const [leadName, setLeadName] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadService, setLeadService] = useState(SERVICES[0].title);
  const [leadRequirements, setLeadRequirements] = useState("");
  const [leadSubmitting, setLeadSubmitting] = useState(false);
  const [leadError, setLeadError] = useState<string | null>(null);
  const [leadSuccess, setLeadSuccess] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, showLeadForm, isOpen]);

  async function handleSend(textOverride?: string) {
    const text = (textOverride ?? input).trim();
    if (!text || isLoading) return;

    const userMsg: DisplayMessage = {
      id: createMessageId("user"),
      role: "user",
      content: text,
    };

    const assistantMsgId = createMessageId("assistant");
    const placeholderAssistant: DisplayMessage = {
      id: assistantMsgId,
      role: "assistant",
      content: "",
    };

    const historyPayload: ChatHistoryMessage[] = [...messages, userMsg]
      .filter((m) => !m.error)
      .slice(-12)
      .map((m) => ({ role: m.role, content: m.content }));

    setMessages((prev) => [...prev, userMsg, placeholderAssistant]);
    if (!textOverride) setInput("");
    setIsLoading(true);

    try {
      const response = await streamChatMessage(historyPayload, {
        onToken: (token) => {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMsgId ? { ...m, content: m.content + token } : m
            )
          );
        },
        onDone: (meta) => {
          if (meta.recommendedServices && meta.recommendedServices.length > 0) {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantMsgId
                  ? { ...m, recommendedServices: meta.recommendedServices }
                  : m
              )
            );
          }
        },
      });

      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantMsgId
            ? {
                ...m,
                content: m.content || response.reply,
                recommendedServices: response.recommendedServices,
              }
            : m
        )
      );

      if (response.extractedLead) {
        const lead = response.extractedLead;
        if (lead.name && !leadName) setLeadName(lead.name);
        if (lead.email && !leadEmail) setLeadEmail(lead.email);
        if (lead.requirements) {
          setLeadRequirements((prev) => prev || lead.requirements || "");
        }
        if (lead.recommendedService) {
          const matched = SERVICES.find((s) =>
            s.title
              .toLowerCase()
              .includes(lead.recommendedService!.toLowerCase())
          );
          if (matched) setLeadService(matched.title);
        }
      }

      if (response.suggestEnquiryForm || response.extractedLead?.readyToSubmit) {
        setShowLeadForm(true);
      }
    } catch (err) {
      const message =
        err instanceof ApiError
          ? err.message
          : "Unable to reach Lekka AI Assistant right now. You can still submit your enquiry directly below or on our Contact page.";

      setMessages((prev) => [
        ...prev.filter((m) => m.id !== assistantMsgId || m.content.length > 0),
        {
          id: createMessageId("err"),
          role: "assistant",
          content: message,
          error: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleLeadSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLeadError(null);
    setLeadSuccess(null);

    const payload = {
      name: leadName.trim(),
      email: leadEmail.trim(),
      phone: leadPhone.trim() || undefined,
      serviceInterest: leadService,
      requirements: leadRequirements.trim(),
      source: "ai_assistant" as const,
    };

    const errors = validateEnquiryPayload(payload);
    const firstError =
      errors.name || errors.email || errors.phone || errors.requirements;
    if (firstError) {
      setLeadError(firstError);
      return;
    }

    setLeadSubmitting(true);
    try {
      const res = await submitEnquiry(payload);
      setLeadSuccess(
        `Success!${res.enquiryId ? ` Reference ID: ${res.enquiryId}.` : ""} We will let you know within 24 hours.`
      );
      setShowLeadForm(false);
      setMessages((prev) => [
        ...prev,
        {
          id: createMessageId("lead-ok"),
          role: "assistant",
          content: `Success! Your enquiry has been submitted${
            res.enquiryId ? ` (Reference ID: ${res.enquiryId})` : ""
          }. We will review your request and let you know within 24 hours.`,
        },
      ]);
      setLeadName("");
      setLeadEmail("");
      setLeadPhone("");
      setLeadRequirements("");
    } catch (err) {
      setLeadError(
        err instanceof ApiError
          ? err.message
          : "Failed to submit enquiry. Please try the Contact page."
      );
    } finally {
      setLeadSubmitting(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            aria-label="Lekka AI Assistant"
            className="mb-3 flex h-[min(600px,82vh)] w-[min(410px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/20"
          >
            {/* Assistant header */}
            <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-4 py-3.5 text-white">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/40 bg-emerald-950/70 text-emerald-400">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-white">
                    Lekka AI Assistant
                  </p>
                  <p className="text-[11px] text-emerald-400">
                    Analytics &amp; Automation Consultant
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowLeadForm((v) => !v)}
                  title="Toggle Enquiry Capture Form"
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                    showLeadForm
                      ? "bg-emerald-600 text-white"
                      : "border border-slate-700 bg-slate-800 text-slate-200 hover:text-white"
                  }`}
                >
                  <ClipboardList className="h-3.5 w-3.5" />
                  Enquiry
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close Lekka AI Assistant"
                  className="rounded-md p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Chat message history */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto bg-slate-50 px-4 py-4"
            >
              {messages.map((msg) => {
                const isUser = msg.role === "user";
                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-2.5 ${
                      isUser ? "flex-row-reverse" : ""
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${
                        isUser
                          ? "border-emerald-700 bg-emerald-700 text-white"
                          : msg.error
                          ? "border-amber-300 bg-amber-50 text-amber-700"
                          : "border-slate-200 bg-white text-emerald-700"
                      }`}
                    >
                      {isUser ? (
                        <User className="h-3.5 w-3.5" />
                      ) : msg.error ? (
                        <AlertCircle className="h-3.5 w-3.5" />
                      ) : (
                        <Bot className="h-3.5 w-3.5" />
                      )}
                    </span>

                    <div
                      className={`max-w-[82%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${
                        isUser
                          ? "bg-slate-900 text-white"
                          : msg.error
                          ? "border border-amber-200 bg-amber-50 text-amber-950"
                          : "border border-slate-200 bg-white text-slate-800 shadow-2xs"
                      }`}
                    >
                      {msg.content ? (
                        <p className="whitespace-pre-wrap">{msg.content}</p>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-slate-500">
                          <Loader2 className="h-3.5 w-3.5 animate-spin text-emerald-700" />
                          <span>Thinking...</span>
                        </span>
                      )}

                      {msg.recommendedServices &&
                        msg.recommendedServices.length > 0 && (
                          <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-slate-200 pt-2">
                            {msg.recommendedServices.map((srv) => (
                              <Link
                                key={srv}
                                href="/services"
                                onClick={() => setIsOpen(false)}
                                className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-800 hover:bg-emerald-100"
                              >
                                {srv}
                              </Link>
                            ))}
                          </div>
                        )}
                    </div>
                  </div>
                );
              })}

              {/* Quick suggestion chips */}
              {messages.length <= 2 && !showLeadForm && (
                <div className="pt-1">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Suggested questions
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => handleSend(prompt)}
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-left text-[11px] text-slate-700 transition-colors hover:border-emerald-600/50 hover:text-slate-950 cursor-pointer"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Inline enquiry capture card */}
              {showLeadForm && (
                <form
                  onSubmit={handleLeadSubmit}
                  className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-slate-900">
                      Submit Enquiry to Lekka Analytics
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowLeadForm(false)}
                      className="text-[11px] text-slate-500 hover:text-slate-900 cursor-pointer"
                    >
                      Hide
                    </button>
                  </div>

                  {leadError && (
                    <p className="rounded-md border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-[11px] text-rose-800">
                      {leadError}
                    </p>
                  )}

                  {leadSuccess && (
                    <p className="flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-[11px] text-emerald-900">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                      {leadSuccess}
                    </p>
                  )}

                  <input
                    type="text"
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    placeholder="Your name *"
                    required
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:border-emerald-600 focus:outline-none"
                  />
                  <input
                    type="email"
                    value={leadEmail}
                    onChange={(e) => setLeadEmail(e.target.value)}
                    placeholder="Work email *"
                    required
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:border-emerald-600 focus:outline-none"
                  />
                  <input
                    type="tel"
                    value={leadPhone}
                    onChange={(e) => setLeadPhone(e.target.value)}
                    placeholder="Contact number (optional)"
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:border-emerald-600 focus:outline-none"
                  />
                  <select
                    value={leadService}
                    onChange={(e) => setLeadService(e.target.value)}
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-emerald-600 focus:outline-none"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                  <textarea
                    rows={2}
                    value={leadRequirements}
                    onChange={(e) => setLeadRequirements(e.target.value)}
                    placeholder="Project requirements *"
                    required
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:border-emerald-600 focus:outline-none"
                  />

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <Link
                      href="/contact"
                      onClick={() => setIsOpen(false)}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-blue-700 hover:underline"
                    >
                      Full form
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                    <button
                      type="submit"
                      disabled={leadSubmitting}
                      className="inline-flex items-center gap-1.5 rounded-md bg-gradient-to-r from-emerald-700 to-blue-700 px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-50 cursor-pointer"
                    >
                      {leadSubmitting ? (
                        <Loader2 className="h-3 w-3 animate-spin" />
                      ) : (
                        <Send className="h-3 w-3" />
                      )}
                      Submit
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Chat composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleSend();
              }}
              className="border-t border-slate-200 bg-white p-3"
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about services, offers, or your project..."
                  aria-label="Message Lekka AI Assistant"
                  className="flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:border-emerald-600 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  aria-label="Send message"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white transition-opacity hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Floating launcher button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={
          isOpen ? "Minimize Lekka AI Assistant" : "Open Lekka AI Assistant"
        }
        className="group flex items-center gap-2.5 rounded-full border border-emerald-800/30 bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-slate-900/25 transition-transform hover:scale-[1.03] hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 cursor-pointer"
      >
        {isOpen ? (
          <>
            <X className="h-4 w-4" />
            <span className="hidden sm:inline">Close Assistant</span>
          </>
        ) : (
          <>
            <MessageSquare className="h-4 w-4 text-emerald-400" />
            <span>Lekka AI Assistant</span>
          </>
        )}
      </button>
    </div>
  );
}
