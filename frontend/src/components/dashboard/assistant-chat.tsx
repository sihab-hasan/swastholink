"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";

type Message = { role: "assistant" | "you"; text: string; time: string };

const suggestions = [
  "Help me prepare for my next appointment",
  "Where can I find my lab results?",
  "What should I ask my care team?",
];

const initialMessage: Message = {
  role: "assistant",
  text: "Hi Amara, I can help you navigate your health portal, review upcoming appointments, or organize questions for your care team. How can I assist you today?",
  time: "Just now",
};

function responseFor(question: string) {
  const normalized = question.toLowerCase();
  if (normalized.includes("appointment") || normalized.includes("visit")) {
    return "Preparing a short list of questions ahead of time makes appointments much smoother. Your upcoming annual wellness visit with Dr. Priya Shah is scheduled for Thursday, May 22 at 10:30 AM at Greenway Medical.";
  }
  if (normalized.includes("lab") || normalized.includes("result")) {
    return "Your recent results are in the Lab reports section. Your CBC and lipid panel from May 15 are both within standard ranges, and there is a Vitamin D result (26 ng/mL) flagged to review with Dr. Shah.";
  }
  if (normalized.includes("medication") || normalized.includes("prescription")) {
    return "Your active schedule is listed in Medications. Fluticasone nasal spray is marked for renewal in 5 days—please consult your prescriber before making any dosage changes.";
  }
  return "I can help you locate records, summarize upcoming visits, or prepare questions for your care team. I do not diagnose conditions or recommend treatment, so please check with a qualified clinician for medical advice.";
}

export function AssistantChat() {
  const [messages, setMessages] = useState<Message[]>([initialMessage]);
  const [message, setMessage] = useState("");
  const [typing, setTyping] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, typing]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  function sendMessage(text = message) {
    const trimmed = text.trim();
    if (!trimmed || typing) return;
    const time = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" }).format(new Date());
    setMessages((current) => [...current, { role: "you", text: trimmed, time }]);
    setMessage("");
    setTyping(true);
    window.setTimeout(() => {
      const replyTime = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" }).format(new Date());
      setMessages((current) => [...current, { role: "assistant", text: responseFor(trimmed), time: replyTime }]);
      setTyping(false);
    }, 550);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sendMessage();
  }

  function resetConversation() {
    setMessages([initialMessage]);
    setTyping(false);
    setMenuOpen(false);
  }

  return (
    <div className="assistant-page">
      <div className="page-heading-row module-heading">
        <div>
          <span className="page-eyebrow">Care navigation</span>
          <h1>Health assistant</h1>
          <p>Organize visit questions, locate records, and prepare for conversations with your care team.</p>
        </div>
        <span className="assistant-availability">
          <i /> Assistant ready
        </span>
      </div>

      <div className="assistant-intro-banner">
        <div className="assistant-intro-icon">
          <Icon name="sparkles" size={23} />
        </div>
        <div>
          <span className="wellness-label">
            <span /> CARE COMPANION
          </span>
          <h2>Ask a question. Find your next step.</h2>
          <p>Quickly locate records in your portal and organize topics for your next appointment.</p>
        </div>
        <div className="assistant-intro-decoration">
          <span />
          <i />
          <i />
        </div>
      </div>

      <div className="assistant-columns">
        <section className="chat-card">
          <div className="chat-card__header" ref={menuRef}>
            <div className="assistant-avatar">
              <Icon name="sparkles" size={18} />
            </div>
            <div>
              <strong>SwasthoLink Assistant</strong>
              <small>
                <i /> Online · Care navigation support
              </small>
            </div>
            <button
              type="button"
              className={`record-more${menuOpen ? " is-open" : ""}`}
              aria-label="Assistant options"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <Icon name="more" size={18} />
            </button>
            {menuOpen && (
              <div className="chat-menu" role="menu">
                <button type="button" role="menuitem" onClick={resetConversation}>
                  <Icon name="refresh" size={15} /> Reset conversation
                </button>
                <Link href="/appointments" role="menuitem" onClick={() => setMenuOpen(false)}>
                  <Icon name="calendar" size={15} /> View appointments
                </Link>
              </div>
            )}
          </div>

          <div className="chat-messages" aria-live="polite">
            {messages.map((item, index) => (
              <div className={`chat-message chat-message--${item.role}`} key={`${item.time}-${index}`}>
                <span className="chat-message__avatar">
                  {item.role === "assistant" ? <Icon name="sparkles" size={15} /> : "AM"}
                </span>
                <div className="chat-message__body">
                  <p>{item.text}</p>
                  <small>{item.time}</small>
                </div>
              </div>
            ))}
            {typing && (
              <div className="chat-message chat-message--assistant">
                <span className="chat-message__avatar">
                  <Icon name="sparkles" size={15} />
                </span>
                <div className="typing-indicator" aria-label="Assistant is typing">
                  <i />
                  <i />
                  <i />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-suggestions">
            <span>SUGGESTED</span>
            {suggestions.map((suggestion) => (
              <button type="button" key={suggestion} onClick={() => sendMessage(suggestion)}>
                {suggestion}
                <Icon name="arrow-up-right" size={14} />
              </button>
            ))}
          </div>

          <form className="chat-input-row" onSubmit={handleSubmit}>
            <input
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Ask about your records, labs, or upcoming visits..."
              aria-label="Message your health assistant"
            />
            <button type="submit" disabled={!message.trim() || typing} aria-label="Send message">
              <Icon name="send" size={18} />
            </button>
          </form>

          <p className="chat-footnote">
            <Icon name="lock" size={13} /> Messages stay in this browser session and are not saved externally.
          </p>
        </section>

        <aside className="assistant-side">
          <section className="assistant-side-card">
            <span className="feature-card__icon feature-card__icon--1">
              <Icon name="calendar" size={19} />
            </span>
            <span className="page-eyebrow">Coming up</span>
            <h3>Annual wellness visit</h3>
            <p>Dr. Priya Shah · Thursday, May 22 at 10:30 AM</p>
            <Link className="text-link" href="/appointments">
              Prepare for visit <Icon name="arrow-right" size={14} />
            </Link>
          </section>

          <section className="assistant-side-card assistant-side-card--care">
            <span className="feature-card__icon feature-card__icon--2">
              <Icon name="heart" size={19} />
            </span>
            <span className="page-eyebrow">Clinical guidance</span>
            <h3>Your care team knows you best</h3>
            <p>For diagnosis, treatment changes, or medical advice, consult a licensed health professional.</p>
            <Link className="text-link" href="/health-profile">
              View care team <Icon name="arrow-right" size={14} />
            </Link>
          </section>

          <div className="assistant-safety-note">
            <Icon name="shield" size={17} />
            <p>
              <strong>Supportive navigation only.</strong>
              <br />
              If you are experiencing an urgent medical emergency, call your local emergency number.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
