"use client";

import { useEffect, useRef, useState } from "react";
import { Sparkles, Send, ShieldCheck, Trash2, Plus, User, Bot, FileText } from "lucide-react";
import {
  deleteConversation,
  getConversations,
  getMessages,
  sendAiMessage,
  type AiConversation,
  type AiMessage,
} from "@/lib/api";
import { PageHeader } from "@/components/page-header";
import {
  cn,
  Alert,
  AlertDescription,
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  ScrollArea,
  Separator,
  Skeleton,
} from "@/components/ui";

const SUGGESTIONS = [
  "Summarize my medications",
  "Explain my recent lab reports",
  "What should I bring to my appointment?",
  "Show my allergies and emergency info",
  "Summarize my prescriptions",
  "What documents do I have on file?",
];

export default function AiAssistantPage() {
  const [conversations, setConversations] = useState<AiConversation[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [messages, setMessages] = useState<AiMessage[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);

  async function loadConvs() {
    try {
      const convs = await getConversations();
      setConversations(convs);
      if (convs.length > 0 && !activeId) setActiveId(convs[0].id);
    } catch {
      /* ignore */
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadConvs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!activeId) {
      setMessages([]);
      return;
    }
    getMessages(activeId)
      .then(setMessages)
      .catch(() => {});
  }, [activeId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, sending]);

  async function send(text: string) {
    const message = text.trim();
    if (!message || sending) return;
    setInput("");
    setSending(true);
    const optimistic: AiMessage = {
      id: `tmp-${Date.now()}`,
      role: "user",
      content: message,
      sources: [],
      createdAt: new Date().toISOString(),
    };
    setMessages((m) => [...m, optimistic]);
    try {
      const d = await sendAiMessage(message, activeId);
      setActiveId(d.conversationId);
      setMessages(d.history);
      loadConvs();
    } catch {
      setMessages((m) => [
        ...m,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          content: "Sorry, something went wrong. Please try again.",
          sources: [],
          createdAt: new Date().toISOString(),
        },
      ]);
    } finally {
      setSending(false);
    }
  }

  function newChat() {
    setActiveId(null);
    setMessages([]);
  }

  async function removeConv(id: string) {
    await deleteConversation(id);
    if (id === activeId) {
      setActiveId(null);
      setMessages([]);
    }
    loadConvs();
  }

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="AI Assistant"
        description="Conversational help grounded in your records — with sources and safety boundaries."
        actions={
          <Button variant="outline" onClick={newChat}>
            <Plus data-icon="inline-start" /> New chat
          </Button>
        }
      />

      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <Card className="hidden h-fit lg:block">
          <CardHeader className="pb-2">
            <CardTitle className="text-[11px] font-bold tracking-wide text-muted-foreground uppercase">
              Chat history
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {loading ? (
              <Skeleton className="h-20" />
            ) : conversations.length === 0 ? (
              <p className="py-2 text-sm text-muted-foreground">No conversations yet.</p>
            ) : (
              <ul className="flex flex-col gap-1">
                {conversations.map((c) => (
                  <li key={c.id} className="group flex items-center gap-1">
                    <Button
                      variant="ghost"
                      onClick={() => setActiveId(c.id)}
                      className={cn(
                        "flex-1 justify-start truncate font-normal",
                        activeId === c.id && "bg-accent font-semibold text-accent-foreground",
                      )}
                    >
                      <span className="truncate">{c.title}</span>
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label="Delete conversation"
                      onClick={() => removeConv(c.id)}
                      className="text-destructive opacity-0 group-hover:opacity-100 hover:text-destructive"
                    >
                      <Trash2 />
                    </Button>
                  </li>
                ))}
              </ul>
            )}
            <Alert className="border-primary/25 bg-primary/5">
              <ShieldCheck />
              <AlertDescription className="text-xs">
                <strong>Safety first:</strong> AI answers are for information only. Always confirm
                with your doctor.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>

        <div>
          <div className="mb-3 flex gap-2 overflow-x-auto pb-1 lg:hidden">
            <Button size="sm" onClick={newChat} className="shrink-0">
              <Plus data-icon="inline-start" /> New
            </Button>
            {conversations.map((c) => (
              <Button
                key={c.id}
                size="sm"
                variant="outline"
                onClick={() => setActiveId(c.id)}
                className={cn("shrink-0", activeId === c.id && "border-primary text-primary")}
              >
                {c.title.slice(0, 24)}
              </Button>
            ))}
          </div>

          <Card className="flex h-[calc(100vh-240px)] min-h-[480px] flex-col overflow-hidden py-0">
            <div className="flex items-center gap-3 border-b px-5 py-4">
              <Avatar className="size-9 rounded-xl">
                <AvatarFallback className="rounded-xl bg-primary text-primary-foreground">
                  <Sparkles className="size-4" />
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-semibold">AI Assistant</p>
                <p className="text-xs text-muted-foreground">
                  Understands your records · Cites sources · Never diagnoses
                </p>
              </div>
              <span className="ml-auto flex items-center gap-1.5 text-xs font-semibold text-success">
                <span className="size-2 animate-pulse-dot rounded-full bg-success" /> Online
              </span>
            </div>

            <ScrollArea className="flex-1">
              <div className="px-4 py-5 sm:px-5">
                {messages.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                    <span className="flex size-14 items-center justify-center rounded-2xl bg-accent text-primary">
                      <Sparkles className="size-7" />
                    </span>
                    <h2 className="mt-4 text-lg font-bold">How can I help you today?</h2>
                    <p className="mt-1 max-w-md text-sm text-muted-foreground">
                      Ask about your medications, lab reports, prescriptions, documents, or
                      emergency information. I&apos;ll cite your records as sources.
                    </p>
                    <div className="mt-6 grid w-full max-w-lg gap-2 sm:grid-cols-2">
                      {SUGGESTIONS.map((s) => (
                        <Button key={s} variant="outline" onClick={() => send(s)} className="h-auto justify-start py-3 text-left font-normal whitespace-normal">
                          {s}
                        </Button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-5">
                    {messages.map((m) => (
                      <div key={m.id} className={cn("flex gap-3", m.role === "user" && "flex-row-reverse")}>
                        <Avatar className="size-8 shrink-0">
                          <AvatarFallback className={cn(m.role === "user" ? "bg-foreground text-background" : "bg-primary text-primary-foreground")}>
                            {m.role === "user" ? <User className="size-4" /> : <Bot className="size-4" />}
                          </AvatarFallback>
                        </Avatar>
                        <div className={cn("max-w-[85%] sm:max-w-[75%]", m.role === "user" && "text-right")}>
                          <div
                            className={cn(
                              "inline-block rounded-2xl px-4 py-3 text-left text-sm leading-relaxed whitespace-pre-wrap",
                              m.role === "user"
                                ? "rounded-tr-sm bg-primary text-primary-foreground"
                                : "rounded-tl-sm border bg-muted/60",
                            )}
                          >
                            {m.content}
                          </div>
                          {m.role === "assistant" && m.sources && m.sources.length > 0 && (
                            <div className="mt-1.5 flex flex-wrap gap-1.5">
                              {m.sources.map((s) => (
                                <Badge key={s} variant="secondary" className="border-primary/20 bg-primary/10 text-primary">
                                  <FileText /> {s}
                                </Badge>
                              ))}
                            </div>
                          )}
                          {m.role === "assistant" && (
                            <p className="mt-1.5 flex items-center gap-1 text-[11px] text-muted-foreground">
                              <ShieldCheck className="size-3" /> General information only — not a diagnosis or medical advice.
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                    {sending && (
                      <div className="flex gap-3">
                        <Avatar className="size-8">
                          <AvatarFallback className="bg-primary text-primary-foreground">
                            <Bot className="size-4" />
                          </AvatarFallback>
                        </Avatar>
                        <div className="rounded-2xl rounded-tl-sm border bg-muted/60 px-4 py-3.5">
                          <span className="flex gap-1">
                            <span className="size-2 animate-pulse rounded-full bg-muted-foreground" />
                            <span className="size-2 animate-pulse rounded-full bg-muted-foreground" style={{ animationDelay: "150ms" }} />
                            <span className="size-2 animate-pulse rounded-full bg-muted-foreground" style={{ animationDelay: "300ms" }} />
                          </span>
                        </div>
                      </div>
                    )}
                    <div ref={bottomRef} />
                  </div>
                )}
              </div>
            </ScrollArea>

            <div className="border-t p-4">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  send(input);
                }}
                className="flex gap-2"
              >
                <InputGroup className="flex-1">
                  <InputGroupInput
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about your health records…"
                    aria-label="Message"
                  />
                  <InputGroupAddon align="inline-end">
                    <InputGroupButton type="submit" size="icon-sm" disabled={sending || !input.trim()} aria-label="Send message" className="ripple-unbounded">
                      <Send />
                    </InputGroupButton>
                  </InputGroupAddon>
                </InputGroup>
              </form>
              <Separator className="my-2.5" />
              <p className="flex items-start gap-1.5 text-[11px] leading-relaxed text-muted-foreground">
                <ShieldCheck className="mt-0.5 size-3.5 shrink-0" />
                AI provides general information and organization support. It does not diagnose or
                replace professional medical advice. For urgent symptoms, seek care promptly.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
